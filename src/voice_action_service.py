"""SAKHI — Voice Action Preview, Validation & Controlled Execution Service.

Prepares editable previews for consequential workflow actions (beneficiary
registration, visit recording, follow-up creation/completion/reschedule)
and executes database writes ONLY when `confirmed=True`.
"""

from datetime import date, datetime
import re
import sqlite3
from typing import Any, Dict, List, Optional


NON_NAME_WORDS = {
    "she", "he", "her", "his", "the", "ward", "sector", "village", "colony",
    "today", "tomorrow", "yesterday", "next", "this", "that", "all", "here", "there",
    "child", "mother", "baby", "patient", "beneficiary", "household", "family",
    "general", "checkup", "check", "visit", "visits", "follow", "followup", "routine",
    "urgent", "high", "risk", "moderate", "normal", "iron", "tablets", "tablet",
    "calcium", "vaccine", "vaccination", "immunization", "antenatal", "postnatal",
    "anc", "pnc", "we", "are", "is", "was", "were", "have", "has", "had",
    "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
    "january", "february", "march", "april", "may", "june", "july", "august",
    "september", "october", "november", "december", "please", "record", "schedule",
    "plan", "mark", "complete", "completed", "reschedule", "cancel", "register", "add",
    "weight", "blood", "pressure", "age", "phone", "number", "address", "note",
}


def extract_spoken_beneficiary_id(text: str) -> Optional[str]:
    """Extract an explicitly spoken beneficiary ID (e.g. 'B_002', 'B-012', 'beneficiary 012')."""
    if not text:
        return None
    # Pattern 1: explicit B_002 / B-002 / B 002 / B002
    m1 = re.search(r"\bB[_\-\s]?(\d{1,4})\b", text, re.IGNORECASE)
    if m1:
        num = int(m1.group(1))
        return f"B_{num:03d}" if num < 1000 else f"B_{num}"

    # Pattern 2: "beneficiary 012", "beneficiary id 2", "household 012", "id is 012"
    m2 = re.search(
        r"\b(?:beneficiary(?:\s+id|\s+number|\s+no\.?)?|household(?:\s+id)?|id(?:\s+is)?)\s*[:#\-]?\s*(\d{1,4})\b",
        text,
        re.IGNORECASE,
    )
    if m2:
        num = int(m2.group(1))
        return f"B_{num:03d}" if num < 1000 else f"B_{num}"

    # Pattern 3: M-01 / M_01 style IDs if present
    m3 = re.search(r"\b([MB])[_\-](\d{1,4})\b", text, re.IGNORECASE)
    if m3:
        prefix = m3.group(1).upper()
        num = int(m3.group(2))
        return f"{prefix}-{num:02d}" if prefix == "M" else f"{prefix}_{num:03d}"

    return None


def extract_spoken_person_name(text: str) -> Optional[str]:
    """Extract a person's name from natural ASHA worker speech without capturing non-name words."""
    if not text:
        return None

    def _clean_candidate(raw: str) -> Optional[str]:
        tokens = [t.strip(" ,.!?") for t in raw.strip().split() if t.strip(" ,.!?")]
        kept: List[str] = []
        for tok in tokens[:2]:
            low_tok = tok.lower()
            if low_tok in NON_NAME_WORDS or re.match(r"^(?:b[_\-\s]?\d+|\d+)$", low_tok):
                break
            if re.match(r"^[A-Za-z][A-Za-z.']*$", tok):
                kept.append(tok.rstrip(".") if len(tok) > 2 else tok)
            else:
                break
        if not kept:
            return None
        # Title-case only if lowercase was spoken before "is beneficiary"
        cand = " ".join(kept)
        if cand.lower() in NON_NAME_WORDS:
            return None
        return cand[0].upper() + cand[1:] if cand[0].islower() else cand

    # Pattern 1: "<Name> is beneficiary ..." or "<Name> is household ..."
    m_pre = re.search(
        r"\b([A-Za-z]{2,20}(?:\s+[A-Za-z]{1,15})?)\s+(?:is\s+)?(?:the\s+)?(?:beneficiary|household)\b",
        text,
        re.IGNORECASE,
    )
    if m_pre:
        c = _clean_candidate(m_pre.group(1))
        if c:
            return c

    # Pattern 2: explicit intro phrases
    patterns = [
        r"(?i:\b(?:her name is|his name is|mother(?:'s)? name is|child(?:'s)? name is|name is|child named|mother named|named|called|register(?: a child named| a mother named)?|beneficiary(?:\s+name)?(?:\s+is)?|visit to|follow[- ]?up for|for))\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)",
        r"^\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)\s*,",
    ]
    for pat in patterns:
        m = re.search(pat, text)
        if m:
            c = _clean_candidate(m.group(1))
            if c:
                return c

    return None


def _normalize_name_token(tok: str) -> str:
    """Normalize minor Indian Romanization variants (e.g. Kavita/Kavitha, Geeta/Geetha)."""
    s = re.sub(r"[^a-z]", "", (tok or "").lower())
    s = s.replace("ph", "f").replace("th", "t").replace("dh", "d").replace("bh", "b").replace("sh", "s")
    s = s.replace("ee", "i").replace("oo", "u").replace("aa", "a")
    s = re.sub(r"(.)\1+", r"\1", s)
    return s


def _edit_distance_le_1(a: str, b: str) -> bool:
    if a == b:
        return True
    if abs(len(a) - len(b)) > 1:
        return False
    if len(a) == len(b):
        return sum(1 for x, y in zip(a, b) if x != y) <= 1
    if len(a) > len(b):
        a, b = b, a
    i = j = diffs = 0
    while i < len(a) and j < len(b):
        if a[i] != b[j]:
            diffs += 1
            if diffs > 1:
                return False
            j += 1
        else:
            i += 1
            j += 1
    return True


def names_match_record(spoken_name: Optional[str], record: Dict[str, Any]) -> bool:
    """Check whether spoken_name is consistent with any person name on the resolved DB record."""
    if not spoken_name or not record:
        return True
    spoken_tokens = [t for t in re.split(r"\s+", spoken_name.strip()) if len(t) >= 2]
    if not spoken_tokens:
        return True

    candidate_strings = [
        record.get("mother_name"),
        record.get("child_name"),
        record.get("child_mother_name"),
        record.get("child_father_name"),
        record.get("display_name"),
    ]
    for cand in candidate_strings:
        if not cand:
            continue
        cand_clean = re.sub(r"\([^)]*\)", "", str(cand)).strip()
        cand_tokens = [t for t in re.split(r"[\s&]+", cand_clean) if len(t) >= 2]
        if not cand_tokens:
            continue
        # Match if every significant spoken token matches at least one token on the record
        all_matched = True
        for st in spoken_tokens:
            nst = _normalize_name_token(st)
            if not any(
                st.lower() == ct.lower()
                or nst == _normalize_name_token(ct)
                or (len(nst) >= 4 and len(_normalize_name_token(ct)) >= 4 and _edit_distance_le_1(nst, _normalize_name_token(ct)))
                for ct in cand_tokens
            ):
                all_matched = False
                break
        if all_matched:
            return True
    return False


def _fetch_full_beneficiaries(conn: sqlite3.Connection) -> List[Dict[str, Any]]:
    rows = conn.execute(
        """
        SELECT h.beneficiary_id, h.address, h.status AS home_status,
               p.mother_name, p.status AS preg_status, p.week AS preg_week,
               p.exp_dd, p.weight AS preg_weight, p.mobile AS preg_mobile, p.blood_grp AS preg_blood_grp,
               c.child_name, c.dob AS child_dob, c.age AS child_age, c.gender AS child_gender,
               c.vacs_due, c.next_visit, c.mother_name AS child_mother_name, c.father_name AS child_father_name,
               c.blood_grp AS child_blood_grp
        FROM home_records h
        LEFT JOIN pregnancies p ON h.beneficiary_id = p.beneficiary_id
        LEFT JOIN children c ON h.beneficiary_id = c.beneficiary_id
        ORDER BY h.beneficiary_id ASC
        """
    ).fetchall()
    out: List[Dict[str, Any]] = []
    for r in rows:
        d = dict(r)
        m_name = (d.get("mother_name") or "").strip()
        c_name = (d.get("child_name") or "").strip()
        if m_name and c_name:
            d["display_name"] = f"{m_name} & {c_name}"
        elif m_name:
            d["display_name"] = m_name
        elif c_name:
            d["display_name"] = c_name
        else:
            d["display_name"] = d["beneficiary_id"]
        d["status"] = d.get("home_status")
        out.append(d)
    return out


def resolve_beneficiary(
    conn: sqlite3.Connection,
    text: str,
    context_ben_id: Optional[str] = None,
    entity_filter: Optional[str] = None,
    spoken_id_override: Optional[str] = None,
    spoken_name_override: Optional[str] = None,
) -> Dict[str, Any]:
    """Authoritative Stage 3 Beneficiary Resolution & Consistency Check against SQLite."""
    spoken_id = spoken_id_override or extract_spoken_beneficiary_id(text)
    spoken_name = spoken_name_override or extract_spoken_person_name(text)

    all_records = _fetch_full_beneficiaries(conn)

    # 1. Explicit ID in transcript takes strict precedence — never fall back to context_ben_id
    if spoken_id:
        norm_spoken = spoken_id.upper()
        match = next((r for r in all_records if r["beneficiary_id"].upper() == norm_spoken), None)
        if not match:
            # Also try digits match (e.g., B012 vs B_012)
            digits = re.sub(r"\D", "", norm_spoken)
            if digits:
                alt = f"B_{int(digits):03d}"
                match = next((r for r in all_records if r["beneficiary_id"].upper() == alt), None)

        if not match:
            return {
                "status": "not_found",
                "beneficiary": None,
                "spoken_id": spoken_id,
                "spoken_name": spoken_name,
                "candidates": [],
                "mismatch": False,
                "error": f"Beneficiary ID '{spoken_id}' was not found in the database.",
            }

        # Verify spoken name consistency against the resolved database record
        if spoken_name and not names_match_record(spoken_name, match):
            name_candidates = [r for r in all_records if names_match_record(spoken_name, r)]
            return {
                "status": "mismatch",
                "beneficiary": match,
                "spoken_id": spoken_id,
                "spoken_name": spoken_name,
                "candidates": name_candidates,
                "mismatch": True,
                "error": (
                    f"Mismatch: Beneficiary ID {match['beneficiary_id']} belongs to {match['display_name']} "
                    f"in the database, not '{spoken_name}'. Please verify and confirm the correct beneficiary."
                ),
            }

        return {
            "status": "resolved",
            "beneficiary": match,
            "spoken_id": match["beneficiary_id"],
            "spoken_name": spoken_name,
            "candidates": [match],
            "mismatch": False,
            "error": None,
        }

    # 2. Spoken Name without explicit ID
    if spoken_name:
        pool = all_records
        if entity_filter == "mother":
            pool = [r for r in all_records if r.get("mother_name")]
        elif entity_filter == "child":
            pool = [r for r in all_records if r.get("child_name")]

        matches = [r for r in pool if names_match_record(spoken_name, r)]
        if not matches and entity_filter:
            matches = [r for r in all_records if names_match_record(spoken_name, r)]

        if len(matches) == 1:
            return {
                "status": "resolved",
                "beneficiary": matches[0],
                "spoken_id": None,
                "spoken_name": spoken_name,
                "candidates": matches,
                "mismatch": False,
                "error": None,
            }
        if len(matches) > 1:
            return {
                "status": "ambiguous",
                "beneficiary": None,
                "spoken_id": None,
                "spoken_name": spoken_name,
                "candidates": matches,
                "mismatch": False,
                "error": (
                    "Multiple beneficiaries matched "
                    + ", ".join(f"{m['display_name']} ({m['beneficiary_id']})" for m in matches)
                    + ". Please select one."
                ),
            }
        return {
            "status": "not_found",
            "beneficiary": None,
            "spoken_id": None,
            "spoken_name": spoken_name,
            "candidates": [],
            "mismatch": False,
            "error": f"No existing beneficiary record matched '{spoken_name}'. Please specify the beneficiary ID (e.g. B_002).",
        }

    # 3. Neither ID nor name spoken -> only use explicit detail/modal context if locked to a single record
    if context_ben_id:
        match = next((r for r in all_records if r["beneficiary_id"].upper() == context_ben_id.upper()), None)
        if match:
            return {
                "status": "resolved",
                "beneficiary": match,
                "spoken_id": None,
                "spoken_name": None,
                "candidates": [match],
                "mismatch": False,
                "error": None,
            }

    return {
        "status": "missing",
        "beneficiary": None,
        "spoken_id": None,
        "spoken_name": None,
        "candidates": [],
        "mismatch": False,
        "error": "Please identify the beneficiary by ID (e.g. B_002) or full name.",
    }


def extract_concise_action_note(text: str) -> str:
    """Extract only the concise clinical/workflow action, stripping beneficiary intro and conversational filler."""
    if not text:
        return ""
    s = text.strip()
    # Remove "<Name> is beneficiary <ID>." or "Beneficiary <ID>,"
    s = re.sub(
        r"\b[A-Za-z]{2,20}(?:\s+[A-Za-z]{1,15})?\s+(?:is\s+)?(?:the\s+)?(?:beneficiary|household)\s*(?:id|number|no\.?)?\s*[:#\-]?\s*(?:B[_\-\s]?)?\d{1,4}\b[.,;:\s]*",
        " ",
        s,
        flags=re.IGNORECASE,
    )
    s = re.sub(
        r"\b(?:beneficiary|household)(?:\s+id|\s+number|\s+no\.?)?\s*[:#\-]?\s*(?:B[_\-\s]?\d{1,4}|\d{1,4})\b[.,;:\s]*",
        " ",
        s,
        flags=re.IGNORECASE,
    )
    s = re.sub(r"\bB[_\-\s]?\d{1,4}\b[.,;:\s]*", " ", s, flags=re.IGNORECASE)

    # Remove leading conversational fillers
    s = re.sub(
        r"^(?:we\s+are\s+here\s+for|i\s+am\s+here\s+for|here\s+for|this\s+is\s+for|please\s+record(?:\s+a\s+visit)?(?:\s+for)?|record(?:\s+a\s+visit)?(?:\s+for)?|schedule(?:\s+a)?\s+follow[- ]?up(?:\s+for)?|plan(?:\s+a)?\s+visit(?:\s+for)?)\s+",
        "",
        s.strip(),
        flags=re.IGNORECASE,
    )
    # Remove trailing relative date phrases if present at end of short command
    s = re.sub(
        r"(?:,?\s*(?:scheduled\s+)?(?:on|for|due)\s+(?:today|tomorrow|next\s+week|\d{4}-\d{2}-\d{2}|\d{1,2}[/-]\d{1,2}[/-]\d{4}|(?:next\s+)?(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)))\s*[.!?]*$",
        "",
        s.strip(),
        flags=re.IGNORECASE,
    )
    s = re.sub(r"^(?:a|an|the)\s+", "", s.strip(), flags=re.IGNORECASE)
    s = re.sub(r"\s+", " ", s).strip(" ,.;:-")
    if not s:
        return ""
    return s[0].upper() + s[1:]


def _find_beneficiary(conn: sqlite3.Connection, name: Optional[str], ben_id: Optional[str]) -> List[Dict[str, Any]]:
    if ben_id:
        row = conn.execute(
            """
            SELECT h.beneficiary_id, h.address, h.status,
                   COALESCE(p.mother_name, c.child_name, h.beneficiary_id) AS display_name
            FROM home_records h
            LEFT JOIN pregnancies p ON h.beneficiary_id = p.beneficiary_id
            LEFT JOIN children c ON h.beneficiary_id = c.beneficiary_id
            WHERE h.beneficiary_id = ?
            """,
            (ben_id,),
        ).fetchone()
        if row:
            return [dict(row)]
        return []

    if not name:
        return []

    all_records = _fetch_full_beneficiaries(conn)
    return [r for r in all_records if names_match_record(name, r)]


def _check_duplicate_beneficiary(conn: sqlite3.Connection, name: Optional[str], phone: Optional[str], entity_type: str) -> List[Dict[str, Any]]:
    if not name and not phone:
        return []
    matches = []
    if entity_type == "child" and name:
        rows = conn.execute(
            "SELECT beneficiary_id, child_name AS name FROM children WHERE LOWER(child_name) = LOWER(?)",
            (name.strip(),),
        ).fetchall()
        matches.extend([dict(r) for r in rows])
    elif entity_type == "mother":
        if name:
            rows = conn.execute(
                "SELECT beneficiary_id, mother_name AS name, mobile FROM pregnancies WHERE LOWER(mother_name) = LOWER(?)",
                (name.strip(),),
            ).fetchall()
            matches.extend([dict(r) for r in rows])
        if phone:
            rows = conn.execute(
                "SELECT beneficiary_id, mother_name AS name, mobile FROM pregnancies WHERE mobile = ?",
                (phone.strip(),),
            ).fetchall()
            for r in rows:
                if not any(m["beneficiary_id"] == r["beneficiary_id"] for m in matches):
                    matches.append(dict(r))
    return matches


def prepare_action_preview(parsed: Dict[str, Any], conn: sqlite3.Connection) -> Dict[str, Any]:
    """Validate extracted entities, detect duplicates/missing fields, and build editable preview."""
    intent = parsed.get("intent")

    if intent in ("register_mother", "register_child"):
        fields = dict(parsed.get("fields") or {})
        entity_type = fields.get("entity_type", "mother")
        missing: List[str] = []
        if not fields.get("name"):
            missing.append("Full Name")
        if not fields.get("address"):
            missing.append("Address / Ward")
        if entity_type == "mother" and not fields.get("weeks") and not fields.get("dueDate"):
            missing.append("Pregnancy Weeks or Due Date")
        if entity_type == "child" and not fields.get("age"):
            missing.append("Child Age or DOB")

        duplicates = _check_duplicate_beneficiary(conn, fields.get("name"), fields.get("phone"), entity_type)
        return {
            "requires_confirmation": True,
            "action_type": intent,
            "preview_title": "Confirm New Mother Registration" if entity_type == "mother" else "Confirm New Child Registration",
            "fields": fields,
            "missing_fields": missing,
            "potential_duplicates": duplicates,
            "clarification": (
                f"Potential duplicate found for {fields.get('name')}: {', '.join(d['beneficiary_id'] for d in duplicates)}. Please verify before saving."
                if duplicates else (
                    f"Please review and fill missing field(s): {', '.join(missing)} before confirming."
                    if missing else None
                )
            ),
        }

    if intent == "correct_draft":
        draft = parsed.get("draft") or {}
        return {
            "requires_confirmation": True,
            "action_type": "register_child" if draft.get("entity_type") == "child" else "register_mother",
            "preview_title": "Updated Registration Preview",
            "fields": draft,
            "changes": parsed.get("changes") or [],
            "missing_fields": [],
            "potential_duplicates": [],
        }

    if intent in ("record_visit", "schedule_followup", "complete_followup", "reschedule_followup", "cancel_followup"):
        if parsed.get("date_ambiguous"):
            return {
                "requires_confirmation": False,
                "needs_clarification": True,
                "clarification": parsed.get("clarification"),
            }

        resolution = resolve_beneficiary(
            conn,
            parsed.get("original_transcript") or "",
            context_ben_id=parsed.get("beneficiary_id"),
            spoken_id_override=parsed.get("spoken_id"),
            spoken_name_override=parsed.get("target_name"),
        )
        if resolution["status"] != "resolved":
            return {
                "requires_confirmation": False,
                "needs_clarification": True,
                "mismatch": resolution.get("mismatch", False),
                "candidate_beneficiaries": resolution.get("candidates") or [],
                "resolved_beneficiary": resolution.get("beneficiary"),
                "clarification": resolution.get("error"),
            }

        ben = resolution["beneficiary"]
        ben_id = ben["beneficiary_id"]
        pending_visits = [
            dict(r) for r in conn.execute(
                "SELECT id, type, due_date, flag, note FROM visits WHERE beneficiary_id = ? AND (visit_ts IS NULL OR visit_ts = '') ORDER BY due_date ASC",
                (ben_id,),
            ).fetchall()
        ]

        if intent == "cancel_followup" and not pending_visits:
            return {
                "requires_confirmation": False,
                "needs_clarification": True,
                "clarification": f"No pending follow-up found for {ben['display_name']} ({ben_id}).",
            }

        if intent == "schedule_followup" and not parsed.get("due_date"):
            return {
                "requires_confirmation": False,
                "needs_clarification": True,
                "resolved_beneficiary": ben,
                "clarification": f"Beneficiary {ben['display_name']} ({ben_id}) resolved. Please specify the follow-up due date.",
            }

        raw_note = parsed.get("note") or ""
        concise_note = extract_concise_action_note(raw_note) if raw_note else ""
        fields = {
            "beneficiary_id": ben_id,
            "beneficiary_name": ben["display_name"],
            "address": ben["address"],
            "visit_id": pending_visits[0]["id"] if pending_visits else None,
            "visit_type": parsed.get("visit_type") or (pending_visits[0]["type"] if pending_visits else "GENERAL"),
            "due_date": parsed.get("due_date") or (pending_visits[0]["due_date"] if (intent != "record_visit" and pending_visits) else None),
            "followup_requested": parsed.get("followup_requested", False),
            "followup_date": parsed.get("followup_date"),
            "flag": parsed.get("flag") or "N",
            "note": concise_note,
        }
        title_map = {
            "record_visit": f"Confirm Visit Record · {ben['display_name']} ({ben_id})",
            "schedule_followup": f"Confirm Follow-up Schedule · {ben['display_name']} ({ben_id})",
            "complete_followup": f"Confirm Completion · {ben['display_name']} ({ben_id})",
            "reschedule_followup": f"Confirm Reschedule · {ben['display_name']} ({ben_id})",
            "cancel_followup": f"Confirm Cancellation · {ben['display_name']} ({ben_id})",
        }
        return {
            "requires_confirmation": True,
            "action_type": intent,
            "preview_title": title_map.get(intent, "Confirm Action"),
            "fields": fields,
            "pending_visits": pending_visits,
        }

    return {"requires_confirmation": False, "action_type": intent}


def execute_confirmed_action(
    action_type: str,
    payload: Dict[str, Any],
    conn: sqlite3.Connection,
    confirmed: bool = False,
) -> Dict[str, Any]:
    """Execute a validated workflow action ONLY when confirmed=True."""
    if not confirmed:
        return {
            "success": False,
            "error": "Explicit user confirmation is required before saving or modifying records.",
        }

    if action_type == "register_mother":
        name = (payload.get("name") or "").strip()
        if not name:
            return {"success": False, "error": "Mother name is required."}

        max_row = conn.execute(
            "SELECT beneficiary_id FROM home_records WHERE beneficiary_id LIKE 'B_%' ORDER BY beneficiary_id DESC LIMIT 1"
        ).fetchone()
        num = int(re.sub(r"\D", "", max_row["beneficiary_id"]) or "0") + 1 if max_row else 1
        ben_id = payload.get("beneficiary_id") or f"B_{num:03d}"

        weight_num = None
        if payload.get("weight") is not None:
            m = re.search(r"(\d+(?:\.\d+)?)", str(payload["weight"]))
            if m:
                weight_num = float(m.group(1))

        conn.execute(
            "INSERT INTO home_records (beneficiary_id, address, status) VALUES (?, ?, 'PREGNANT') "
            "ON CONFLICT(beneficiary_id) DO UPDATE SET address = excluded.address",
            (ben_id, payload.get("address") or ""),
        )
        conn.execute(
            """
            INSERT INTO pregnancies (beneficiary_id, week, exp_dd, dd, status, vacs_taken, vac_due, next_vac_n_due, mother_name, age, dob, mobile, weight, blood_grp)
            VALUES (?, ?, ?, '', 'ACTIVE', '{}', NULL, '{}', ?, ?, ?, ?, ?, ?)
            """,
            (
                ben_id,
                payload.get("weeks"),
                payload.get("dueDate") or "",
                name,
                payload.get("age"),
                payload.get("dob") or "",
                payload.get("phone") or "",
                weight_num,
                payload.get("bloodGroup") or "",
            ),
        )
        conn.commit()
        return {
            "success": True,
            "action_type": action_type,
            "beneficiary_id": ben_id,
            "message": f"Beneficiary {name} ({ben_id}) registered successfully.",
        }

    if action_type == "register_child":
        name = (payload.get("name") or "").strip()
        if not name:
            return {"success": False, "error": "Child name is required."}

        max_row = conn.execute(
            "SELECT beneficiary_id FROM home_records WHERE beneficiary_id LIKE 'B_%' ORDER BY beneficiary_id DESC LIMIT 1"
        ).fetchone()
        num = int(re.sub(r"\D", "", max_row["beneficiary_id"]) or "0") + 1 if max_row else 1
        ben_id = payload.get("beneficiary_id") or f"B_{num:03d}"

        age_num = None
        if payload.get("age"):
            m = re.search(r"(\d+)", str(payload["age"]))
            if m:
                age_num = int(m.group(1))

        weight_num = None
        if payload.get("weight") is not None:
            m = re.search(r"(\d+(?:\.\d+)?)", str(payload["weight"]))
            if m:
                weight_num = float(m.group(1))

        vacs_due = "Pending verification" if payload.get("vaccinationStatus") == "Incomplete" else ""

        conn.execute(
            "INSERT INTO home_records (beneficiary_id, address, status) VALUES (?, ?, 'INFANT') "
            "ON CONFLICT(beneficiary_id) DO UPDATE SET address = excluded.address",
            (ben_id, payload.get("address") or ""),
        )
        conn.execute(
            """
            INSERT INTO children (beneficiary_id, child_name, dob, age, gender, weight, vacs_taken, vacs_due, next_vac_n_due, next_visit, father_name, mother_name, blood_grp)
            VALUES (?, ?, ?, ?, ?, ?, '', ?, '{}', ?, ?, ?, ?)
            """,
            (
                ben_id,
                name,
                payload.get("dob") or "",
                age_num,
                payload.get("gender") or "",
                weight_num,
                vacs_due,
                payload.get("nextVisit") or "",
                payload.get("guardian") or "",
                payload.get("guardian") or "",
                payload.get("bloodGroup") or "",
            ),
        )
        conn.commit()
        return {
            "success": True,
            "action_type": action_type,
            "beneficiary_id": ben_id,
            "message": f"Child {name} ({ben_id}) registered successfully.",
        }

    if action_type == "record_visit":
        ben_id = payload.get("beneficiary_id")
        if not ben_id:
            return {"success": False, "error": "Beneficiary ID is required."}
        existing_home = conn.execute("SELECT beneficiary_id FROM home_records WHERE beneficiary_id = ?", (ben_id,)).fetchone()
        if not existing_home:
            return {"success": False, "error": f"Household {ben_id} not found."}

        rows = conn.execute("SELECT id FROM visits WHERE id LIKE 'V%'").fetchall()
        max_num = max([int(re.search(r"(\d+)", r["id"]).group(1)) for r in rows if re.search(r"(\d+)", r["id"])], default=0)

        vid = f"V{max_num + 1:03d}"
        now_ts = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        conn.execute(
            "INSERT INTO visits (id, beneficiary_id, voice, note, type, due_date, visit_ts, flag) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            (
                vid,
                ben_id,
                payload.get("note") or "",
                f"[Voice Visit] {payload.get('note') or ''}".strip(),
                payload.get("visit_type") or "GENERAL",
                payload.get("due_date") or date.today().isoformat(),
                now_ts,
                (payload.get("flag") or "N").upper(),
            ),
        )

        followup_id = None
        if payload.get("followup_requested") and payload.get("followup_date"):
            followup_id = f"V{max_num + 2:03d}"
            conn.execute(
                "INSERT INTO visits (id, beneficiary_id, voice, note, type, due_date, visit_ts, flag) VALUES (?, ?, '', ?, ?, ?, '', 'N')",
                (
                    followup_id,
                    ben_id,
                    f"[Priority List] Follow-up scheduled after {vid}",
                    payload.get("visit_type") or "GENERAL",
                    payload["followup_date"],
                ),
            )

        conn.commit()
        return {
            "success": True,
            "action_type": action_type,
            "visit_id": vid,
            "followup_id": followup_id,
            "beneficiary_id": ben_id,
            "message": f"Visit {vid} recorded for {ben_id}" + (f" and follow-up {followup_id} scheduled." if followup_id else "."),
        }

    if action_type == "schedule_followup":
        ben_id = payload.get("beneficiary_id")
        due_date = payload.get("due_date")
        if not ben_id or not due_date:
            return {"success": False, "error": "Beneficiary ID and due date are required."}
        rows = conn.execute("SELECT id FROM visits WHERE id LIKE 'V%'").fetchall()
        max_num = max([int(re.search(r"(\d+)", r["id"]).group(1)) for r in rows if re.search(r"(\d+)", r["id"])], default=0)
        vid = f"V{max_num + 1:03d}"
        conn.execute(
            "INSERT INTO visits (id, beneficiary_id, voice, note, type, due_date, visit_ts, flag) VALUES (?, ?, '', ?, ?, ?, '', ?)",
            (
                vid,
                ben_id,
                f"[Priority List] {payload.get('note') or 'Scheduled follow-up'}".strip(),
                payload.get("visit_type") or "GENERAL",
                due_date,
                (payload.get("flag") or "N").upper(),
            ),
        )
        conn.commit()
        return {
            "success": True,
            "action_type": action_type,
            "visit_id": vid,
            "beneficiary_id": ben_id,
            "message": f"Follow-up {vid} scheduled for {ben_id} on {due_date}.",
        }

    if action_type == "complete_followup":
        vid = payload.get("visit_id")
        ben_id = payload.get("beneficiary_id")
        if not vid and ben_id:
            row = conn.execute(
                "SELECT id FROM visits WHERE beneficiary_id = ? AND (visit_ts IS NULL OR visit_ts = '') ORDER BY due_date ASC LIMIT 1",
                (ben_id,),
            ).fetchone()
            vid = row["id"] if row else None
        if not vid:
            return {"success": False, "error": "No pending visit or follow-up found to complete."}
        now_ts = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        conn.execute("UPDATE visits SET visit_ts = ? WHERE id = ?", (now_ts, vid))
        conn.commit()
        return {
            "success": True,
            "action_type": action_type,
            "visit_id": vid,
            "message": f"Follow-up/visit {vid} marked complete.",
        }

    if action_type == "reschedule_followup":
        vid = payload.get("visit_id")
        due_date = payload.get("due_date")
        if not vid or not due_date:
            return {"success": False, "error": "Visit ID and new due date are required."}
        conn.execute("UPDATE visits SET due_date = ? WHERE id = ?", (due_date, vid))
        conn.commit()
        return {
            "success": True,
            "action_type": action_type,
            "visit_id": vid,
            "message": f"Visit {vid} rescheduled to {due_date}.",
        }

    if action_type == "cancel_followup":
        vid = payload.get("visit_id")
        if not vid:
            return {"success": False, "error": "Visit ID is required to cancel a follow-up."}
        conn.execute("DELETE FROM visits WHERE id = ? AND (visit_ts IS NULL OR visit_ts = '')", (vid,))
        conn.commit()
        return {
            "success": True,
            "action_type": action_type,
            "visit_id": vid,
            "message": f"Pending follow-up {vid} cancelled.",
        }

    return {"success": False, "error": f"Unsupported action type: {action_type}"}
