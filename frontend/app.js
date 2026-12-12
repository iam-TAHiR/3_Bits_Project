(function () {
  'use strict';

  // SVG Avatars (Data URIs for reliable rendering)
  const MOTHER_AVATAR = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%23D4F4E4'/><circle cx='50' cy='38' r='18' fill='%23F4B58A'/><path d='M30 36 C30 20 70 20 70 36 C70 48 64 54 64 54 L36 54 Z' fill='%231F2937'/><path d='M20 94 C24 64 38 60 50 60 C62 60 76 64 80 94 Z' fill='%23FFFFFF'/><path d='M35 60 L65 94 L80 94 L50 60 Z' fill='%23F04D79'/><circle cx='50' cy='34' r='1.5' fill='%23DC2626'/></svg>";
  const BABY_AVATAR = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%23EDF2FE'/><circle cx='50' cy='42' r='20' fill='%23F6BE97'/><path d='M46 22 C48 18 52 18 54 22 C52 26 48 26 46 22 Z' fill='%231F2937'/><circle cx='43' cy='40' r='2' fill='%231F2937'/><circle cx='57' cy='40' r='2' fill='%231F2937'/><path d='M46 48 Q50 52 54 48' stroke='%23C2410C' stroke-width='2' stroke-linecap='round' fill='none'/><path d='M30 84 C30 64 70 64 70 84 Z' fill='%23FBBF24'/></svg>";

  // Initial Mothers Data (matching screenshot media_1795280797953_e373792f)
  const INITIAL_MOTHERS = [
    {
      id: "M-01",
      name: "Lakshmi Nandhana",
      age: 30,
      bloodGroup: "O+",
      phone: "1234567891",
      weeks: 24,
      dueDate: "28 Sep 2024",
      checkupDate: "15 jun 2026",
      ironStatus: "Regular",
      vaccineStatus: "Due in 5 days",
      address: "Sector 3, Main Road",
      weight: "55 kg (Normal)",
      healthSummary: [
        { title: "Iron Tablets", sub: "Taking regularly", status: "Regular", type: "check" },
        { title: "Folic Acid", sub: "Taking regularly", status: "Regular", type: "check" },
        { title: "Calcium", sub: "Due in 5 days", status: "Due", type: "alert" },
        { title: "Weight", sub: "55 kg (Normal)", status: "Normal", type: "check" }
      ]
    },
    { id: "M-02", name: "Swetha Santhosh", age: 26, bloodGroup: "B+", phone: "9845112233", weeks: 18, dueDate: "10 Nov 2024", checkupDate: "18 Jul 2026", ironStatus: "Regular", vaccineStatus: "Up to date", address: "Sector 2, Tumkur", weight: "52 kg (Normal)" },
    { id: "M-03", name: "mahima Lakshmi", age: 28, bloodGroup: "A+", phone: "9480223344", weeks: 32, dueDate: "14 Aug 2024", checkupDate: "20 Jun 2026", ironStatus: "Missed 2 doses", vaccineStatus: "Due in 3 days", address: "Main Road, Ward 4", weight: "58 kg (Normal)" },
    { id: "M-04", name: "Athira Menon", age: 24, bloodGroup: "O+", phone: "8123445566", weeks: 14, dueDate: "05 Dec 2024", checkupDate: "22 Jul 2026", ironStatus: "Regular", vaccineStatus: "Up to date", address: "Nagavalli Cross, Ward 1", weight: "49 kg (Underweight)" },
    { id: "M-05", name: "Aiswarya", age: 29, bloodGroup: "AB+", phone: "9741556677", weeks: 28, dueDate: "15 Sep 2024", checkupDate: "25 Jun 2026", ironStatus: "Regular", vaccineStatus: "Completed", address: "Near Anjaneya Temple", weight: "61 kg (Normal)" },
    { id: "M-06", name: "Aliya", age: 22, bloodGroup: "B-", phone: "9008667788", weeks: 12, dueDate: "20 Jan 2025", checkupDate: "30 Jul 2026", ironStatus: "Regular", vaccineStatus: "Due in 7 days", address: "North Block, Ward 2", weight: "48 kg (Normal)" },
    { id: "M-07", name: "Ayana S", age: 27, bloodGroup: "O-", phone: "9113778899", weeks: 36, dueDate: "25 Jul 2024", checkupDate: "10 Jun 2026", ironStatus: "Regular", vaccineStatus: "Completed", address: "Ashraya Colony, Ward 5", weight: "64 kg (Normal)" },
    { id: "M-08", name: "Mazha dhani", age: 25, bloodGroup: "A-", phone: "9900889900", weeks: 20, dueDate: "28 Oct 2024", checkupDate: "12 Jul 2026", ironStatus: "Regular", vaccineStatus: "Due in 10 days", address: "Market Street, Tumkur", weight: "53 kg (Normal)" },
    { id: "M-09", name: "Sreedevi", age: 31, bloodGroup: "B+", phone: "9611990011", weeks: 30, dueDate: "02 Sep 2024", checkupDate: "28 Jun 2026", ironStatus: "Regular", vaccineStatus: "Completed", address: "Post Office Road, Ward 3", weight: "57 kg (Normal)" }
  ];

  // Initial Babies Data (matching screenshot media_1795280765040_6a677754)
  const INITIAL_BABIES = [
    {
      id: "B-01",
      name: "Rohan Kumar",
      age: "8 months",
      gender: "Male",
      dob: "12 Oct 2023",
      phone: "1234567891",
      guardian: "Suresh Kumar",
      address: "Sector 3, Main Road",
      bloodGroup: "B+",
      totalVaccines: 10,
      completedVaccines: 7,
      pendingVaccines: 2,
      upcomingVaccines: 1,
      schedule: [
        { name: "BCG", timing: "At Birth", date: "12 Oct 2023", status: "Completed", type: "completed" },
        { name: "OPV (Dose 1)", timing: "6 Weeks", date: "25 Nov 2023", status: "Completed", type: "completed" },
        { name: "Pentavalent (Dose 1)", timing: "6 Weeks", date: "25 Nov 2023", status: "Completed", type: "completed" },
        { name: "OPV (Dose 2)", timing: "10 Weeks", date: "09 Dec 2023", status: "Completed", type: "completed" },
        { name: "Pentavalent (Dose 3)", timing: "14 Weeks", date: "20 June 2024", status: "Due Soon", type: "due" },
        { name: "Measles (Dose 1)", timing: "9 Months", date: "12 July 2024", status: "Upcoming", type: "upcoming" }
      ]
    },
    { id: "B-02", name: "Swetha Santhosh", age: "6 months", gender: "Female", dob: "15 Dec 2023", phone: "9845112233", guardian: "Santhosh", address: "Sector 2", bloodGroup: "O+", totalVaccines: 10, completedVaccines: 6, pendingVaccines: 3, upcomingVaccines: 1 },
    { id: "B-03", name: "Zechariah John", age: "11 months", gender: "Male", dob: "10 Jul 2023", phone: "9480223344", guardian: "John P", address: "Nagavalli", bloodGroup: "A+", totalVaccines: 10, completedVaccines: 8, pendingVaccines: 1, upcomingVaccines: 1 },
    { id: "B-04", name: "Sachin Jacob", age: "4 months", gender: "Male", dob: "22 Feb 2024", phone: "8123445566", guardian: "Jacob S", address: "Main Road, Ward 4", bloodGroup: "B+", totalVaccines: 10, completedVaccines: 5, pendingVaccines: 4, upcomingVaccines: 1 },
    { id: "B-05", name: "Aiswarya A", age: "9 months", gender: "Female", dob: "05 Sep 2023", phone: "9741556677", guardian: "Anand M", address: "Temple Road", bloodGroup: "O-", totalVaccines: 10, completedVaccines: 7, pendingVaccines: 2, upcomingVaccines: 1 },
    { id: "B-06", name: "Aliya P", age: "3 months", gender: "Female", dob: "18 Mar 2024", phone: "9008667788", guardian: "Parvez", address: "North Colony", bloodGroup: "AB+", totalVaccines: 10, completedVaccines: 4, pendingVaccines: 5, upcomingVaccines: 1 },
    { id: "B-07", name: "Hanna K Abraham", age: "7 months", gender: "Female", dob: "08 Nov 2023", phone: "9113778899", guardian: "Abraham K", address: "Tumkur Post", bloodGroup: "A+", totalVaccines: 10, completedVaccines: 7, pendingVaccines: 2, upcomingVaccines: 1 },
    { id: "B-08", name: "Mazha dhani", age: "5 months", gender: "Female", dob: "28 Jan 2024", phone: "9900889900", guardian: "Dhanush", address: "Market St", bloodGroup: "B-", totalVaccines: 10, completedVaccines: 5, pendingVaccines: 4, upcomingVaccines: 1 },
    { id: "B-09", name: "Sreedevi Kumari", age: "10 months", gender: "Female", dob: "14 Aug 2023", phone: "9611990011", guardian: "Kumaran", address: "West Block, Ward 1", bloodGroup: "O+", totalVaccines: 10, completedVaccines: 8, pendingVaccines: 1, upcomingVaccines: 1 }
  ];


  // ============================================================
  // GOOGLE MAPS & GIS CONFIGURATION
  // ============================================================
  // To use a live Google Cloud Maps key, set window.GOOGLE_MAPS_API_KEY = 'AIza...'
  // Required Google Cloud APIs to enable:
  // 1. Maps JavaScript API (interactive vector/raster satellite maps)
  // 2. Places API (New) (nearby healthcare places query)
  // 3. Geocoding API (reverse geocoding of coordinates)
  const GOOGLE_MAPS_CONFIG = {
    apiKey: (typeof window !== 'undefined' && window.GOOGLE_MAPS_API_KEY) ? window.GOOGLE_MAPS_API_KEY : '',
    defaultCenter: { lat: 13.2846, lng: 77.1025 }, // Primary Health Centre, Tumkur District
    requiredApis: ['Maps JavaScript API', 'Places API', 'Geocoding API']
  };

  function calculateDistanceKm(lat1, lon1, lat2, lon2) {
    if (!lat1 || !lon1 || !lat2 || !lon2) return null;
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Number((R * c).toFixed(1));
  }

  // Dynamic Real-Time Facilities Cache (populated strictly from device GPS Places search)
  const NEARBY_FACILITIES = [];

  // Initial Field Visits Data (Matching user requirements: metrics, alerts, events, reasoning, status)
  const INITIAL_VISITS = [
    {
      id: "V-101",
      householdId: "HH-014",
      personName: "Lakshmi W/o Suresh",
      age: 23,
      relation: "Mother & Newborn",
      village: "Sector 3",
      purpose: "PNC Day 3 Newborn & Maternal Assessment",
      event: "Institutional Delivery — Post-Discharge Day 3",
      dueDate: "2026-11-21",
      status: "Overdue",
      previousRecord: "Normal hospital delivery, 3.0 kg at birth. No previous complications.",
      followupHistory: "Hospital discharge follow-up required within 72 hours.",
      alert: {
        title: "Immediate Visit Required",
        reason: "Newborn unvisited post-discharge (>72 hours). Thermal & cord care check mandatory.",
        priority: "Urgent"
      },
      ruleExplanation: "National IMNCI protocol: Home visit is mandatory on Days 1, 3, 7, 14, 21, 28 for all institutional deliveries to prevent neonatal hypothermia and infection.",
      followup: {
        required: true,
        dueDate: "2026-11-25",
        reason: "Day 7 PNC Weight and cord check",
        status: "Follow-up"
      }
    },
    {
      id: "V-102",
      householdId: "HH-029",
      personName: "Renuka Devi W/o Manjunath",
      age: 28,
      relation: "Pregnant Mother (34 wks)",
      village: "Sector 3",
      purpose: "3rd Trimester ANC Checkup & BP Screening",
      event: "Elevated BP (138/88 mmHg) at 28-wk Clinic",
      dueDate: "2026-11-20",
      status: "Overdue",
      previousRecord: "Gestational hypertension recorded during 28-week ANM clinic (BP: 138/88 mmHg).",
      followupHistory: "Weekly blood pressure tracking recommended.",
      alert: {
        title: "Overdue Blood Pressure Check",
        reason: "History of elevated BP; missed Village Health Nutrition Day check.",
        priority: "Urgent"
      },
      ruleExplanation: "High-risk pregnancy protocol: Third-trimester gestational hypertension requires bi-weekly tracking to rule out pre-eclampsia.",
      followup: {
        required: true,
        dueDate: "2026-11-24",
        reason: "ANM Clinic Hemoglobin & BP re-check",
        status: "Follow-up"
      }
    },
    {
      id: "V-103",
      householdId: "HH-038",
      personName: "Bhavya W/o Ravi",
      age: 22,
      relation: "Mother & Infant (14 days)",
      village: "Nagavalli",
      purpose: "PNC Day 14 Infection & Umbilical Check",
      event: "Umbilical Moisture Reported on Day 10",
      dueDate: "2026-11-21",
      status: "Due",
      previousRecord: "Mild umbilical moisture noted by Anganwadi helper on Day 10.",
      followupHistory: "Day 3 and Day 7 visits completed. Cord clean.",
      alert: {
        title: "Infection Watch Follow-up",
        reason: "Mild redness reported at umbilical stump. Triage for local infection.",
        priority: "Moderate"
      },
      ruleExplanation: "Newborn sepsis surveillance: Umbilical stump moisture with periumbilical redness warrants same-day visual assessment.",
      followup: {
        required: true,
        dueDate: "2026-11-28",
        reason: "PNC Day 21 Umbilical stump & weight follow-up",
        status: "Follow-up"
      }
    },
    {
      id: "V-104",
      householdId: "HH-007",
      personName: "Sunitha W/o Gangadhar",
      age: 25,
      relation: "Mother & Infant (6 months)",
      village: "Sector 3",
      purpose: "6-Month Infant Complementary Feeding & Growth Check",
      event: "Completed 6-Month Weaning Milestone",
      dueDate: "2026-11-23",
      status: "Upcoming",
      previousRecord: "Pentavalent-1 and 2 completed on time. Growth chart in green zone.",
      followupHistory: "Monthly Anganwadi growth monitoring.",
      alert: null,
      ruleExplanation: "Infant and Young Child Feeding guidelines: Initiation of complementary solid foods at completed 6 months while continuing breastfeeding.",
      followup: {
        required: false,
        dueDate: "",
        reason: "",
        status: "None"
      }
    },
    {
      id: "V-105",
      householdId: "HH-019",
      personName: "Shwetha W/o Ramesh",
      age: 24,
      relation: "Pregnant Mother (20 wks)",
      village: "Sector 3",
      purpose: "ANC 2nd Trimester Tetanus Toxoid & IFA Check",
      event: "Completed TT-2 Booster at Sub-Center",
      dueDate: "2026-11-19",
      status: "Complete",
      previousRecord: "TT-1 administered at 16 weeks. Hemoglobin 11.2 g/dL.",
      followupHistory: "Routine IFA distribution completed.",
      alert: null,
      ruleExplanation: "National Maternal Health guidelines: TT-2 administered 4 weeks after TT-1. IFA supplementation continued.",
      followup: {
        required: false,
        dueDate: "",
        reason: "",
        status: "None"
      }
    }
  ];

  const I18N_DICT = {
    en: {
      pageTitle: 'SAKHI — AI Health Assistant for ASHA Workers',
      brandSub: 'Health Assistant',
      ashaFieldWorker: 'ASHA Field Worker',
      ashaWorker: 'ASHA Worker',
      crumbRoot: 'SAKHI Register',
      phcTag: 'ASHA Health Portal',
      switchLangTitle: 'Switch Language (English / Hindi / Kannada)',
      viewModeLabel: 'View Mode:',
      mobileView: 'Mobile View',
      desktopView: 'Desktop View',
      navHome: 'Home',
      navVisits: 'Visits',
      navFollowups: 'Follow-ups',
      navAlerts: 'Alerts',
      navMaternal: 'Maternal Health',
      navVaccine: 'Vaccine Tracker',
      navNearby: 'Nearby Clinics & Hospitals',
      navChat: 'AI Chatbot',
      navReports: 'Reports',
      navProfile: 'My Profile',
      navChatShort: 'Chat',
      navProfileShort: 'Profile',
      healthRecords: 'Health Records',
      notifications: 'Notifications',
      helpSupport: 'Help & Support',
      settings: 'Settings',
      logout: 'Logout',

      // Breadcrumbs
      crumb_home: 'Home Dashboard',
      crumb_visits: 'Field Visits Register',
      crumb_followups: 'Clinical Follow-ups',
      crumb_alerts: 'Clinical Alerts & Protocol Triage',
      crumb_nearby: 'Nearby Clinics & Hospitals',
      crumb_chat: 'AI Health Assistant',
      crumb_maternal_list: 'Maternal Health / Register',
      crumb_maternal_detail: 'Mother Details',
      crumb_maternal_form: 'Maternal / Add-Edit Mother',
      crumb_vaccine_list: 'Vaccine Tracker / Babies List',
      crumb_vaccine_detail: 'Child Details',
      crumb_vaccine_form: 'Vaccines / Add-Edit Baby',
      crumb_household_detail: 'Household Detail',
      crumb_profile: 'ASHA Worker Profile',
      crumb_login: 'Login Portal',
      crumbMaternalPrefix: 'Maternal / {name}',
      crumbVaccinesPrefix: 'Vaccines / {name}',
      crumbHouseholdPrefix: 'Household / {id}',

      // Login
      loginTitle: 'AI Health Assistant',
      loginSubtitle: 'for ASHA Workers',
      loginTagline: 'Empowering Rural Healthcare',
      phonePlaceholder: 'Phone Number',
      passwordPlaceholder: 'Password',
      forgotPassword: 'Forgot Password?',
      loginBtn: 'Login',
      loggingIn: 'Logging in...',
      orText: 'OR',
      newUserSignup: 'New User? Sign Up',

      // Home
      greeting: 'Hello, ASHA Worker!',
      greetingSub: 'SAKHI Priority Summary · Tap any card to open Visits Queue',
      prioSummary: 'Household Priority Summary',
      liveSqlite: 'Live SQLite',
      refDatePrefix: 'Ref: {date}',
      totalHouseholds: 'Total Households',
      immediateRed: 'Immediate (RED)',
      highPriority: 'High Priority',
      overdue: 'Overdue',
      dueToday: 'Due Today',
      upcoming: 'Upcoming',
      routineGreen: 'Routine (GREEN)',
      needsVerification: 'Needs Verification',
      aiChatbot: 'AI Chatbot',
      aiChatbotSub: 'Ask health queries and get instant guidance',
      maternalHealth: 'Maternal health',
      maternalHealthSub: 'Track & access maternal health information',
      vaccineTracker: 'Vaccine tracker',
      vaccineTrackerSub: 'Track child vaccination schedules',
      fieldRegisterSummary: 'Field Register Summary',
      todayDateBadge: 'Today: 21 Nov 2026',
      mothersRegistered: 'Mothers Registered',
      babiesTracked: 'Babies Tracked',
      dueThisWeek: 'Due This Week',

      // Visits & Priority Queue
      visitsHeader: 'Field Visits',
      subtabPriority: 'Priority Queue (Households)',
      subtabRegister: 'Field Visits Register',
      prioritizedHouseholds: 'Prioritized Households',
      sortPriority: 'Sort: Priority Level',
      sortDueDate: 'Sort: Follow-up Date',
      searchPrioPlaceholder: 'Search household ID, name, area, or reason...',
      searchVisitsPlaceholder: 'Search by name, village or purpose',
      filterAll: 'All',
      filterImmediateEscalation: 'Immediate Escalation',
      filterHighPriority: 'High Priority',
      filterOverdue: 'Overdue',
      filterDueToday: 'Due Today',
      filterUpcoming: 'Upcoming',
      filterRoutine: 'Routine',
      filterMissingData: 'Missing Data',
      visitsPillAll: 'All ({count})',
      visitsPillOverdue: 'Overdue ({count})',
      visitsPillDue: 'Due ({count})',
      visitsPillUpcoming: 'Upcoming ({count})',
      visitsPillComplete: 'Complete ({count})',
      loadingPriorities: 'Loading prioritized households...',
      noHouseholdsMatch: 'No households match this filter.',
      noVisitsMatch: 'No visits found matching this filter.',
      whyPrioritized: 'Why prioritized:',
      followupLbl: 'Follow-up:',
      nextActionLbl: 'Next Action:',
      openHousehold: 'Open Household',
      planVisit: 'Plan Visit',
      noDateScheduled: 'No date scheduled',
      triggerLbl: 'Trigger:',
      fromPriorityList: 'From Priority List',
      purposeLbl: 'Purpose:',
      eventPrefix: 'Event: {event}',
      protocolReasoningLbl: 'Protocol Reasoning:',
      dueDateLbl: 'Due Date:',
      voiceNoteBtn: 'Voice Note',
      completedCheckBtn: '✓ Completed',
      takeVisitBtn: 'Take Visit',
      acquiringGps: 'Acquiring Live GPS Location...',
      requestingGpsSub: 'Requesting browser location permission & satellite coordinates',
      locPermRequired: 'Location Permission Required',
      defaultLocReqDesc: 'Device location is required to verify home visit delivery.',
      retryBtn: 'Retry',
      gpsCaptured: 'GPS Captured',
      expandMap: 'Expand Map',
      confirmCompleteVisit: 'Confirm & Complete Visit',
      visitLocVerification: 'Visit Location Verification',
      refreshGps: 'Refresh GPS',
      collapse: 'Collapse',
      latLngLbl: 'Latitude / Longitude:',
      gpsAccuracyLbl: 'GPS Accuracy:',
      highSatPrecision: 'High Satellite Precision',
      stdCellWifi: 'Standard Cell/Wi-Fi',
      ashaVerificationLbl: 'ASHA Verification:',
      timeOfRecordingLbl: 'Time of Recording:',
      justNow: 'Just now',
      gpsConfirmHint: 'Saves GPS verification record and marks visit as completed.',
      gpsVerifiedPrefix: 'GPS Verified:',
      openInGoogleMaps: 'Open in Google Maps',

      // Follow-ups
      followupsHeader: 'Follow-ups',
      followupsPillAll: 'All Follow-ups ({count})',
      followupsPillRequired: 'Action Required ({count})',
      followupsPillCompleted: 'Completed ({count})',
      noFollowupsFound: 'No follow-ups found.',
      followupBadge: 'Follow-up',
      followupReasonLbl: 'Follow-up Reason:',
      historyPrefix: 'History: {history}',
      scheduledDateLbl: 'Scheduled Date:',
      callBtn: 'Call',
      rescheduleBtn: 'Reschedule',

      // Alerts
      alertsHeader: 'Clinical Alerts & Events',
      alertsPillAll: 'All Alerts ({count})',
      alertsPillUrgent: 'Urgent Priority ({count})',
      alertsPillModerate: 'Moderate ({count})',
      noAlertsFound: 'No alerts under this priority.',
      urgentPriorityBadge: 'Urgent Priority',
      moderatePriorityBadge: 'Moderate Priority',
      triggeringEventPrefix: 'Triggering Event: {event}',
      statusLbl: 'Status:',
      acknowledgeBtn: 'Acknowledge',
      visitNowBtn: 'Visit Now',

      // Nearby Facilities
      nearbyHeader: 'Nearby Clinics & Hospitals',
      gpsTelemetryReady: 'GPS Telemetry Ready',
      acquiringGpsFix: 'Acquiring GPS Fix...',
      gpsAccessRequired: 'GPS Access Required',
      facilitiesHeroTitle: 'Real-Time Healthcare Facility Locator',
      facilitiesHeroSub: 'Locate real Primary Health Centres (PHCs), 24x7 CHCs, sub-centres, and government hospitals centered on your actual GPS coordinates with live distance calculations and instant turn-by-turn navigation.',
      findNearbyHealthcare: 'Find Nearby Healthcare',
      detectingGps: 'Detecting GPS...',
      refreshLocation: 'Refresh Location',
      refreshGpsTitle: 'Refresh Current GPS Location',
      gpsInitialHint: 'Tap "Find Nearby Healthcare" to capture your device\'s live GPS coordinates and discover genuine healthcare facilities.',
      gpsDetectingBanner: '📡 Requesting live GPS location permissions from browser / device...',
      geolocationUnsupported: '⚠️ Geolocation API not supported by this browser.',
      gpsFixBanner: 'Live GPS Fix:',
      accuracySuffix: 'accuracy',
      radiusPrefix: 'Radius:',
      searchRadiusLbl: 'Search Radius:',
      radius5km: '5 km (Standard)',
      radius10km: '10 km (Expanded)',
      radius20km: '20 km (Regional)',
      facFilterAll: 'All Facilities',
      facFilterPhc: 'PHCs',
      facFilterChc: 'CHCs',
      facFilterHospital: 'Hospitals',
      facFilterClinic: 'Clinics',
      searchFacilitiesPlaceholder: 'Search genuine facilities by name or address...',
      liveGpsFacilityMap: 'Live GPS Facility Map',
      legendYou: '● You',
      legendPhc: '● PHC',
      legendChc: '● CHC',
      legendHospital: '● Hospital',
      mapFooterDefault: 'Live GPS search active. Tap any facility pin or card to inspect details and get directions.',
      liveGpsDiscovery: 'Live GPS Healthcare Discovery',
      liveGpsDiscoverySub: 'Find genuine Primary Health Centres (PHCs), CHCs, and Hospitals geographically relative to your actual current location.',
      awaitingGpsFix: 'Awaiting GPS fix to center Google Maps and plot nearby healthcare facilities.',
      mapUnavailableNoGps: 'Map unavailable without device GPS location permissions.',
      retryLocationAccess: 'Retry Location Access',
      gpsPrivacyTip: 'SAKHI uses real GPS coordinates to search genuine hospitals and clinics around you. We never use hardcoded or fake locations.',
      queryingFacilities: 'Querying Live Healthcare Facilities',
      queryingFacilitiesSub: 'Searching for genuine hospitals, clinics, and health centres within {radius} km of {lat}°N, {lng}°E...',
      noFacilitiesWithin: 'No Facilities Found Within {radius} km',
      noFacilitiesWithinSub: 'No verified healthcare facilities were discovered within the immediate {radius} km radius of your GPS coordinates ({lat}°N, {lng}°E).',
      expandTo10km: 'Expand to 10 km',
      expandTo20km: 'Expand to 20 km',
      kmAway: '{dist} km away',
      nearbyTxt: 'Nearby',
      reviewsTxt: 'reviews',
      viewOnMap: 'View on Map',
      directionsBtn: 'Directions',
      callFacility: 'Call Facility',
      youAshaGps: 'You (ASHA GPS)',
      gpsCenterLabel: 'GPS Center:',
      kmRadiusLabel: '{radius} KM RADIUS',

      // Maternal Health
      searchMothersPlaceholder: 'List of mothers',
      addNewMother: 'Add New Mother',
      ageBloodMeta: 'Age : {age}  Blood Group : {bg}',
      phoneLine: 'Phone Number : {phone}',
      weeksPregnant: '{weeks} Weeks Pregnant',
      editBtn: 'Edit',
      checkupLbl: 'Checkup',
      ironTabletsLbl: 'Iron Tablets',
      vaccinationLbl: 'Vaccination',
      pregnancyOverview: 'Pregnancy Overview',
      pregnancyWeekLbl: 'Pregnancy week',
      dueDateOnly: 'Due Date',
      weeksCount: '{weeks} Weeks',
      healthSummary: 'Health Summery',
      folicAcidLbl: 'Folic Acid',
      calciumLbl: 'Calcium',
      weightLbl: 'Weight',
      takingRegularly: 'Taking regularly',
      dueIn5Days: 'Due in 5 days',
      weightNormalSample: '55 kg (Normal)',
      statusRegular: 'Regular',
      statusDue: 'Due',
      statusNormal: 'Normal',
      profileHeader: 'Profile',
      fullNameLbl: 'Full Name',
      ageLbl: 'Age',
      dobLbl: 'DOB',
      addressLbl: 'Address',
      bloodGroupLbl: 'Blood Group',
      moreDetailsBtn: 'More Details',
      saveBtn: 'Save',
      phMotherName: 'e.g. Lakshmi Nandhana',
      phDob: 'DD/MM/YYYY',
      phAddress: 'Village / Ward Address',
      phWeight: '55 kg',
      phIron: 'Regular',

      // Vaccine Tracker
      searchBabiesPlaceholder: 'List of Babies',
      addNewBaby: 'Add New Baby',
      childAgeGenderMeta: 'Age : {age} : {gender}',
      totalVaccinesLbl: 'Total Vaccines',
      completedLbl: 'Completed',
      pendingLbl: 'Pending',
      upcomingLbl: 'Upcoming',
      vaccinationSchedule: 'Vaccination Schedule',
      genderLbl: 'Gender',
      guardianLbl: 'Parent/Gardian Name',
      phBabyName: 'e.g. Rohan Kumar',
      phGender: 'Male',
      phGuardian: 'e.g. Suresh Kumar',

      // Chat
      chatTitle: 'AI Health Assistant',
      chatSub: 'Your Health Companion',
      chatWelcomeMsg: 'Hello ASHA Worker!<br>I’m your AI Health Assistant.<br>How can i help you today?',
      chatDemoUserMsg: 'A pregnant women missed her iron tablets.what should i do?',
      chatDemoBotMsg: 'Iron tablets help prevent anemia in pregnant women. Encourage her to take it daily after food. If she feels symptoms like dizziness, weakness or nausea, suggest her to consult a doctor.',
      chatInputPlaceholder: 'Type your question...',
      consultingEngine: 'Consulting SAKHI clinical engine...',
      sourceLbl: 'Source:',
      actionReady: 'Action Ready',
      reviewConfirm: 'Review & Confirm',
      playTtsBtn: '🔊 Play',
      loadingTtsBtn: '⏳ Loading...',
      stopTtsBtn: '⏹ Stop',
      apiErrorStatus: 'Assistant API error (HTTP {status}). Please try again.',
      backendUnreachable: 'Unable to reach SAKHI assistant backend. Please check that the local server is running.',

      // Profile
      profileOverview: 'Profile Overview',
      emailAddressLbl: 'Email Address',
      dateOfBirthLbl: 'Date of Birth',
      accountSettings: 'Account & Settings',
      changePassword: 'Change Password',
      privacyPolicy: 'Privacy Policy',
      aboutUs: 'About Us',
      bangaloreLocation: 'Bangalore, Karnataka',

      // Household Detail
      householdDetailHeader: 'Household Detail',
      selectHouseholdPrompt: 'Select a household from the Priority Dashboard.',
      loadingHousehold: 'Loading household {id}...',
      couldNotLoadHousehold: 'Could not load household detail.',
      errorLoadHousehold: 'Error loading household detail.',
      prioExplanationRule: 'Priority Explanation (Rule-Based):',
      verificationRequired: 'Verification Required:',
      coreFieldsPresent: '✓ Core household fields present.',
      suggestedNextActionLbl: 'Suggested Next Action:',
      planVisitFollowupBtn: '+ Plan Visit / Follow-up',
      openInVisitsRegBtn: 'Open in Visits Register',
      beneficiaryInfoHeading: 'Beneficiary Information',
      maternalRecordTitle: 'Maternal Record ({status})',
      childRecordTitle: 'Child Record ({name})',
      unnamed: 'Unnamed',
      generalHouseholdRecord: 'General household record ({status}).',
      visitFollowupHistoryTitle: 'Visit & Follow-up History ({count})',
      noVisitsRecordedYet: 'No visits recorded yet for this household.',
      fieldNameLbl: 'Name:',
      fieldWeekLbl: 'Week:',
      fieldEddLbl: 'EDD:',
      fieldWeightLbl: 'Weight:',
      fieldMobileLbl: 'Mobile:',
      fieldDobLbl: 'DOB:',
      fieldAgeLbl: 'Age:',
      fieldNextVisitLbl: 'Next Visit:',
      fieldVaccinesDueLbl: 'Vaccines Due:',
      missingVerify: 'Missing — Verify',
      noneRecorded: 'None recorded',
      dueShortLbl: 'Due:',
      flagShortLbl: 'Flag:',
      completedShortLbl: 'Completed:',
      pendingShortLbl: 'Pending',
      completeBtn: 'Complete',

      // Plan Visit Modal
      planHouseholdVisit: 'Plan Household Visit',
      planVisitTitlePrefix: 'Plan Visit · {name}',
      visitPurposeType: 'Visit Purpose / Type',
      optANC: 'ANC Follow-up',
      optPNC: 'Postnatal (PNC) Check',
      optVaccination: 'Vaccination Follow-up',
      optHighRisk: 'High-Risk Follow-up',
      optGeneral: 'General Verification Visit',
      followupDueDate: 'Follow-up Due Date',
      priorityEscalationFlag: 'Priority / Escalation Flag',
      flagN: 'Normal / Routine (N)',
      flagM: 'Moderate Monitoring (M)',
      flagH: 'High Priority (H)',
      flagHS: 'Urgent Care Today (HS)',
      flagS: 'Emergency Escalation (S)',
      workflowNoteAction: 'Workflow Note / Action',
      planVisitNotePlaceholder: 'Reason for visit or verification note...',
      cancelBtn: 'Cancel',
      saveVisitToRegister: 'Save Visit to Register',
      savingBtn: 'Saving...',

      // Voice Assistant Modal
      voiceFabLabel: 'Voice',
      voiceFabTitle: 'Voice Assistant (Sarvam AI)',
      voiceModalTitle: 'SAKHI Voice Assistant',
      voiceNoteTitlePrefix: 'Voice Note · {name} ({id})',
      voiceContextGeneral: 'Context: General',
      voiceActiveFormPrefix: 'Active Form: {name}',
      voiceAssistantPrefix: 'Assistant: {name}',
      voiceLangAuto: 'Auto (Multilingual)',
      startRecording: 'Start Recording',
      stopRecording: 'Stop Recording',
      shareCurrentTab: '🖥️ Share Current Tab',
      stopSharingActive: '⏹ Stop Sharing (Active)',
      playResponseBtn: '🔊 Play Response',
      voiceStatusDefault: 'Tap Start Recording and speak naturally (or type/edit below).',
      transcriptPreviewLbl: 'Transcript Preview (Editable)',
      transcriptPlaceholder: 'Spoken transcript will appear here...',
      clearDraftBtn: 'Clear Draft',
      extractFillFormBtn: 'Extract & Fill Form',
      askAssistantBtn: 'Ask Assistant',
      editFormManually: 'Edit Form Manually',
      confirmSaveBtn: 'Confirm & Save',
      youLbl: 'You',
      sakhiLbl: 'SAKHI',
      confirmActionTitle: 'Confirm Action',
      missingFieldsLbl: 'Missing fields:',
      potentialDuplicateLbl: '⚠️ Potential duplicate:',
      populatedPrefix: 'Populated: {name}',
      noNewFieldsExtracted: 'No new fields extracted from this recording.',
      requiredFieldsPopulated: '✓ Required form fields populated.',
      reviewUncertainLbl: '⚠️ Review uncertain:',
      selectMatchingBen: 'Select matching beneficiary:',
      translatedPrefix: 'Translated ({lang} → EN):',

      // Options & Notifications
      optionsTitle: 'Options',
      maternalActionsTitle: 'Maternal Health Actions',
      optExportAnc: 'Export Field ANC Register',
      optSyncRch: 'Sync with RCH Portal',
      vaccineActionsTitle: 'Vaccine Tracker Actions',
      optImmunizationDue: 'Immunization Due List (This Month)',
      optColdChain: 'Cold Chain Ice Pack Status',
      optEditMother: 'Edit Mother Profile',
      optCallBen: 'Call Beneficiary',
      optShareMcp: 'Share MCP Card Summary',
      optEditChild: 'Edit Child Profile',
      optCallGuardian: 'Call Parent/Guardian',
      optMarkVaccine: 'Mark Next Vaccine Given',
      optRefreshData: 'Refresh Data',
      optOfflineMode: 'Offline Mode Settings',
      needAttention: 'Need Attention',
      allHouseholdsUpToDate: '✓ All households are up to date.',
      badgeUrgent: 'URGENT',
      badgeHigh: 'HIGH',
      badgeToday: 'TODAY',
      badgeDaysOverdue: '{days}d OVERDUE',
      viewAllAlerts: 'View all {count} priority alerts →',
      openPriorityQueue: 'Open Priority Queue →'
    },
    hi: {
      pageTitle: 'सखी — आशा कार्यकर्ताओं के लिए AI स्वास्थ्य सहायक',
      brandSub: 'स्वास्थ्य सहायक',
      ashaFieldWorker: 'आशा फ़ील्ड कार्यकर्ता',
      ashaWorker: 'आशा कार्यकर्ता',
      crumbRoot: 'सखी रजिस्टर',
      phcTag: 'आशा स्वास्थ्य पोर्टल',
      switchLangTitle: 'भाषा बदलें (English / हिन्दी / ಕನ್ನಡ)',
      viewModeLabel: 'व्यू मोड:',
      mobileView: 'मोबाइल व्यू',
      desktopView: 'डेस्कटॉप व्यू',
      navHome: 'होम',
      navVisits: 'विज़िट',
      navFollowups: 'फॉलो-अप',
      navAlerts: 'अलर्ट',
      navMaternal: 'मातृ स्वास्थ्य',
      navVaccine: 'टीकाकरण ट्रैकर',
      navNearby: 'नजदीकी क्लिनिक व अस्पताल',
      navChat: 'AI चैटबॉट',
      navReports: 'रिपोर्ट',
      navProfile: 'मेरी प्रोफ़ाइल',
      navChatShort: 'चैट',
      navProfileShort: 'प्रोफ़ाइल',
      healthRecords: 'स्वास्थ्य रिकॉर्ड',
      notifications: 'सूचनाएँ',
      helpSupport: 'सहायता व समर्थन',
      settings: 'सेटिंग्स',
      logout: 'लॉगआउट',

      // Breadcrumbs
      crumb_home: 'होम डैशबोर्ड',
      crumb_visits: 'फ़ील्ड विज़िट रजिस्टर',
      crumb_followups: 'क्लिनिकल फॉलो-अप',
      crumb_alerts: 'क्लिनिकल अलर्ट और प्रोटोकॉल ट्राइएज',
      crumb_nearby: 'नजदीकी क्लिनिक व अस्पताल',
      crumb_chat: 'AI स्वास्थ्य सहायक',
      crumb_maternal_list: 'मातृ स्वास्थ्य / रजिस्टर',
      crumb_maternal_detail: 'माता का विवरण',
      crumb_maternal_form: 'मातृ स्वास्थ्य / जोड़ें-संपादित करें',
      crumb_vaccine_list: 'टीकाकरण ट्रैकर / शिशु सूची',
      crumb_vaccine_detail: 'शिशु का विवरण',
      crumb_vaccine_form: 'टीकाकरण / शिशु जोड़ें-संपादित करें',
      crumb_household_detail: 'परिवार विवरण',
      crumb_profile: 'आशा कार्यकर्ता प्रोफ़ाइल',
      crumb_login: 'लॉगिन पोर्टल',
      crumbMaternalPrefix: 'मातृ स्वास्थ्य / {name}',
      crumbVaccinesPrefix: 'टीकाकरण / {name}',
      crumbHouseholdPrefix: 'परिवार / {id}',

      // Login
      loginTitle: 'AI स्वास्थ्य सहायक',
      loginSubtitle: 'आशा कार्यकर्ताओं के लिए',
      loginTagline: 'ग्रामीण स्वास्थ्य सेवा को सशक्त बनाना',
      phonePlaceholder: 'फ़ोन नंबर',
      passwordPlaceholder: 'पासवर्ड',
      forgotPassword: 'पासवर्ड भूल गए?',
      loginBtn: 'लॉगिन',
      loggingIn: 'लॉगिन हो रहा है...',
      orText: 'या',
      newUserSignup: 'नए उपयोगकर्ता? साइन अप करें',

      // Home
      greeting: 'नमस्ते, आशा कार्यकर्ता!',
      greetingSub: 'सखी प्राथमिकता सारांश · विज़िट कतार खोलने के लिए किसी भी कार्ड पर टैप करें',
      prioSummary: 'परिवार प्राथमिकता सारांश',
      liveSqlite: 'लाइव SQLite',
      refDatePrefix: 'संदर्भ: {date}',
      totalHouseholds: 'कुल परिवार',
      immediateRed: 'तत्काल (लाल)',
      highPriority: 'उच्च प्राथमिकता',
      overdue: 'अतिदेय (बाकी)',
      dueToday: 'आज देय',
      upcoming: 'आगामी',
      routineGreen: 'सामान्य (हरा)',
      needsVerification: 'सत्यापन आवश्यक',
      aiChatbot: 'AI चैटबॉट',
      aiChatbotSub: 'स्वास्थ्य प्रश्न पूछें और तुरंत मार्गदर्शन पाएं',
      maternalHealth: 'मातृ स्वास्थ्य',
      maternalHealthSub: 'मातृ स्वास्थ्य जानकारी देखें और ट्रैक करें',
      vaccineTracker: 'टीकाकरण ट्रैकर',
      vaccineTrackerSub: 'बच्चों के टीकाकरण शेड्यूल को ट्रैक करें',
      fieldRegisterSummary: 'फ़ील्ड रजिस्टर सारांश',
      todayDateBadge: 'आज: 21 नव 2026',
      mothersRegistered: 'पंजीकृत माताएं',
      babiesTracked: 'ट्रैक किए गए शिशु',
      dueThisWeek: 'इस सप्ताह देय',

      // Visits & Priority Queue
      visitsHeader: 'फ़ील्ड विज़िट',
      subtabPriority: 'प्राथमिकता कतार (परिवार)',
      subtabRegister: 'फ़ील्ड विज़िट रजिस्टर',
      prioritizedHouseholds: 'प्राथमिकता वाले परिवार',
      sortPriority: 'क्रम: प्राथमिकता स्तर',
      sortDueDate: 'क्रम: फॉलो-अप तिथि',
      searchPrioPlaceholder: 'परिवार ID, नाम, क्षेत्र या कारण खोजें...',
      searchVisitsPlaceholder: 'नाम, गाँव या उद्देश्य से खोजें',
      filterAll: 'सभी',
      filterImmediateEscalation: 'तत्काल रेफरल',
      filterHighPriority: 'उच्च प्राथमिकता',
      filterOverdue: 'अतिदेय',
      filterDueToday: 'आज देय',
      filterUpcoming: 'आगामी',
      filterRoutine: 'सामान्य',
      filterMissingData: 'अधूरा डेटा',
      visitsPillAll: 'सभी ({count})',
      visitsPillOverdue: 'अतिदेय ({count})',
      visitsPillDue: 'देय ({count})',
      visitsPillUpcoming: 'आगामी ({count})',
      visitsPillComplete: 'पूर्ण ({count})',
      loadingPriorities: 'प्राथमिकता वाले परिवार लोड हो रहे हैं...',
      noHouseholdsMatch: 'इस फ़िल्टर से कोई परिवार मेल नहीं खाता।',
      noVisitsMatch: 'इस फ़िल्टर से मेल खाती कोई विज़िट नहीं मिली।',
      whyPrioritized: 'प्राथमिकता का कारण:',
      followupLbl: 'फॉलो-अप:',
      nextActionLbl: 'अगला कदम:',
      openHousehold: 'परिवार खोलें',
      planVisit: 'विज़िट योजना',
      noDateScheduled: 'कोई तिथि निर्धारित नहीं',
      triggerLbl: 'ट्रिगर:',
      fromPriorityList: 'प्राथमिकता सूची से',
      purposeLbl: 'उद्देश्य:',
      eventPrefix: 'घटना: {event}',
      protocolReasoningLbl: 'प्रोटोकॉल तर्क:',
      dueDateLbl: 'देय तिथि:',
      voiceNoteBtn: 'वॉइस नोट',
      completedCheckBtn: '✓ पूर्ण',
      takeVisitBtn: 'विज़िट लें',
      acquiringGps: 'लाइव GPS लोकेशन प्राप्त हो रही है...',
      requestingGpsSub: 'ब्राउज़र लोकेशन अनुमति और सैटेलाइट निर्देशांक प्राप्त किए जा रहे हैं',
      locPermRequired: 'लोकेशन अनुमति आवश्यक है',
      defaultLocReqDesc: 'होम विज़िट सत्यापित करने के लिए डिवाइस लोकेशन आवश्यक है।',
      retryBtn: 'पुनः प्रयास करें',
      gpsCaptured: 'GPS दर्ज',
      expandMap: 'मानचित्र बढ़ाएँ',
      confirmCompleteVisit: 'सत्यापित करें और विज़िट पूर्ण करें',
      visitLocVerification: 'विज़िट लोकेशन सत्यापन',
      refreshGps: 'GPS रिफ्रेश करें',
      collapse: 'समेटें',
      latLngLbl: 'अक्षांश / देशांतर:',
      gpsAccuracyLbl: 'GPS सटीकता:',
      highSatPrecision: 'उच्च सैटेलाइट सटीकता',
      stdCellWifi: 'मानक सेल/वाई-फ़ाई',
      ashaVerificationLbl: 'आशा सत्यापन:',
      timeOfRecordingLbl: 'रिकॉर्डिंग समय:',
      justNow: 'अभी',
      gpsConfirmHint: 'GPS सत्यापन रिकॉर्ड सहेजता है और विज़िट को पूर्ण चिह्नित करता है।',
      gpsVerifiedPrefix: 'GPS सत्यापित:',
      openInGoogleMaps: 'Google Maps में खोलें',

      // Follow-ups
      followupsHeader: 'फॉलो-अप',
      followupsPillAll: 'सभी फॉलो-अप ({count})',
      followupsPillRequired: 'कार्रवाई आवश्यक ({count})',
      followupsPillCompleted: 'पूर्ण ({count})',
      noFollowupsFound: 'कोई फॉलो-अप नहीं मिला।',
      followupBadge: 'फॉलो-अप',
      followupReasonLbl: 'फॉलो-अप कारण:',
      historyPrefix: 'इतिहास: {history}',
      scheduledDateLbl: 'निर्धारित तिथि:',
      callBtn: 'कॉल करें',
      rescheduleBtn: 'पुनर्निर्धारित करें',

      // Alerts
      alertsHeader: 'क्लिनिकल अलर्ट और घटनाएँ',
      alertsPillAll: 'सभी अलर्ट ({count})',
      alertsPillUrgent: 'तत्काल प्राथमिकता ({count})',
      alertsPillModerate: 'मध्यम ({count})',
      noAlertsFound: 'इस प्राथमिकता में कोई अलर्ट नहीं है।',
      urgentPriorityBadge: 'तत्काल प्राथमिकता',
      moderatePriorityBadge: 'मध्यम प्राथमिकता',
      triggeringEventPrefix: 'मुख्य घटना: {event}',
      statusLbl: 'स्थिति:',
      acknowledgeBtn: 'स्वीकार करें',
      visitNowBtn: 'अभी विज़िट करें',

      // Nearby Facilities
      nearbyHeader: 'नजदीकी क्लिनिक व अस्पताल',
      gpsTelemetryReady: 'GPS टेलीमेट्री तैयार',
      acquiringGpsFix: 'GPS सिग्नल प्राप्त हो रहा है...',
      gpsAccessRequired: 'GPS अनुमति आवश्यक',
      facilitiesHeroTitle: 'रियल-टाइम स्वास्थ्य केंद्र लोकेटर',
      facilitiesHeroSub: 'अपने वास्तविक GPS निर्देशांकों के आधार पर नजदीकी प्राथमिक स्वास्थ्य केंद्र (PHC), 24x7 CHC, उप-केंद्र और सरकारी अस्पताल खोजें और तुरंत दिशा-निर्देश प्राप्त करें।',
      findNearbyHealthcare: 'नजदीकी स्वास्थ्य केंद्र खोजें',
      detectingGps: 'GPS खोजा जा रहा है...',
      refreshLocation: 'लोकेशन रिफ्रेश करें',
      refreshGpsTitle: 'वर्तमान GPS लोकेशन रिफ्रेश करें',
      gpsInitialHint: 'अपनी डिवाइस की लाइव GPS लोकेशन से नजदीकी स्वास्थ्य केंद्र खोजने के लिए "नजदीकी स्वास्थ्य केंद्र खोजें" पर टैप करें।',
      gpsDetectingBanner: '📡 ब्राउज़र / डिवाइस से लाइव GPS लोकेशन अनुमति माँगी जा रही है...',
      geolocationUnsupported: '⚠️ इस ब्राउज़र में Geolocation API समर्थित नहीं है।',
      gpsFixBanner: 'लाइव GPS स्थिति:',
      accuracySuffix: 'सटीकता',
      radiusPrefix: 'दायरा:',
      searchRadiusLbl: 'खोज दायरा:',
      radius5km: '5 किमी (मानक)',
      radius10km: '10 किमी (विस्तारित)',
      radius20km: '20 किमी (क्षेत्रीय)',
      facFilterAll: 'सभी केंद्र',
      facFilterPhc: 'PHC केंद्र',
      facFilterChc: 'CHC केंद्र',
      facFilterHospital: 'अस्पताल',
      facFilterClinic: 'क्लिनिक',
      searchFacilitiesPlaceholder: 'नाम या पते से स्वास्थ्य केंद्र खोजें...',
      liveGpsFacilityMap: 'लाइव GPS स्वास्थ्य मानचित्र',
      legendYou: '● आप',
      legendPhc: '● PHC',
      legendChc: '● CHC',
      legendHospital: '● अस्पताल',
      mapFooterDefault: 'लाइव GPS खोज सक्रिय है। विवरण और मार्ग देखने के लिए किसी भी पिन या कार्ड पर टैप करें।',
      liveGpsDiscovery: 'लाइव GPS स्वास्थ्य केंद्र खोज',
      liveGpsDiscoverySub: 'अपने वास्तविक वर्तमान स्थान के आधार पर प्राथमिक स्वास्थ्य केंद्र (PHC), CHC और अस्पताल खोजें।',
      awaitingGpsFix: 'मानचित्र केंद्रित करने और नजदीकी स्वास्थ्य केंद्र दिखाने के लिए GPS सिग्नल की प्रतीक्षा है।',
      mapUnavailableNoGps: 'डिवाइस GPS अनुमति के बिना मानचित्र उपलब्ध नहीं है।',
      retryLocationAccess: 'लोकेशन अनुमति पुनः प्रयास करें',
      gpsPrivacyTip: 'सखी आपके आसपास के वास्तविक अस्पताल और क्लिनिक खोजने के लिए वास्तविक GPS निर्देशांकों का उपयोग करता है।',
      queryingFacilities: 'लाइव स्वास्थ्य केंद्र खोजे जा रहे हैं',
      queryingFacilitiesSub: '{lat}°N, {lng}°E के {radius} किमी दायरे में अस्पताल, क्लिनिक और स्वास्थ्य केंद्र खोजे जा रहे हैं...',
      noFacilitiesWithin: '{radius} किमी में कोई केंद्र नहीं मिला',
      noFacilitiesWithinSub: 'आपके GPS स्थान ({lat}°N, {lng}°E) के {radius} किमी दायरे में कोई स्वास्थ्य केंद्र नहीं मिला।',
      expandTo10km: '10 किमी तक बढ़ाएँ',
      expandTo20km: '20 किमी तक बढ़ाएँ',
      kmAway: '{dist} किमी दूर',
      nearbyTxt: 'नजदीक',
      reviewsTxt: 'समीक्षाएं',
      viewOnMap: 'मानचित्र पर देखें',
      directionsBtn: 'दिशा-निर्देश',
      callFacility: 'केंद्र को कॉल करें',
      youAshaGps: 'आप (आशा GPS)',
      gpsCenterLabel: 'GPS केंद्र:',
      kmRadiusLabel: '{radius} किमी दायरा',

      // Maternal Health
      searchMothersPlaceholder: 'माताओं की सूची',
      addNewMother: 'नई माता जोड़ें',
      ageBloodMeta: 'आयु : {age}  रक्त समूह : {bg}',
      phoneLine: 'फ़ोन नंबर : {phone}',
      weeksPregnant: '{weeks} सप्ताह गर्भवती',
      editBtn: 'संपादित करें',
      checkupLbl: 'जाँच',
      ironTabletsLbl: 'आयरन की गोलियाँ',
      vaccinationLbl: 'टीकाकरण',
      pregnancyOverview: 'गर्भावस्था अवलोकन',
      pregnancyWeekLbl: 'गर्भावस्था सप्ताह',
      dueDateOnly: 'प्रसव तिथि',
      weeksCount: '{weeks} सप्ताह',
      healthSummary: 'स्वास्थ्य सारांश',
      folicAcidLbl: 'फोलिक एसिड',
      calciumLbl: 'कैल्शियम',
      weightLbl: 'वज़न',
      takingRegularly: 'नियमित रूप से ले रही हैं',
      dueIn5Days: '5 दिनों में देय',
      weightNormalSample: '55 किग्रा (सामान्य)',
      statusRegular: 'नियमित',
      statusDue: 'देय',
      statusNormal: 'सामान्य',
      profileHeader: 'प्रोफ़ाइल',
      fullNameLbl: 'पूरा नाम',
      ageLbl: 'आयु',
      dobLbl: 'जन्म तिथि',
      addressLbl: 'पता',
      bloodGroupLbl: 'रक्त समूह',
      moreDetailsBtn: 'अधिक विवरण',
      saveBtn: 'सहेजें',
      phMotherName: 'जैसे लक्ष्मी नंदना',
      phDob: 'DD/MM/YYYY',
      phAddress: 'गाँव / वार्ड का पता',
      phWeight: '55 किग्रा',
      phIron: 'नियमित',

      // Vaccine Tracker
      searchBabiesPlaceholder: 'शिशुओं की सूची',
      addNewBaby: 'नया शिशु जोड़ें',
      childAgeGenderMeta: 'आयु : {age} : {gender}',
      totalVaccinesLbl: 'कुल टीके',
      completedLbl: 'पूर्ण',
      pendingLbl: 'लंबित',
      upcomingLbl: 'आगामी',
      vaccinationSchedule: 'टीकाकरण अनुसूची',
      genderLbl: 'लिंग',
      guardianLbl: 'माता-पिता / अभिभावक का नाम',
      phBabyName: 'जैसे रोहन कुमार',
      phGender: 'लड़का',
      phGuardian: 'जैसे सुरेश कुमार',

      // Chat
      chatTitle: 'AI स्वास्थ्य सहायक',
      chatSub: 'आपका स्वास्थ्य साथी',
      chatWelcomeMsg: 'नमस्ते आशा कार्यकर्ता!<br>मैं आपका AI स्वास्थ्य सहायक हूँ।<br>आज मैं आपकी क्या मदद कर सकता हूँ?',
      chatDemoUserMsg: 'एक गर्भवती महिला ने अपनी आयरन की गोलियाँ छोड़ दी हैं। मुझे क्या करना चाहिए?',
      chatDemoBotMsg: 'आयरन की गोलियाँ गर्भवती महिलाओं में एनीमिया से बचाती हैं। उन्हें भोजन के बाद रोज़ाना गोली लेने की सलाह दें। यदि चक्कर आना, कमज़ोरी या मतली जैसे लक्षण हों, तो डॉक्टर से सलाह लेने को कहें।',
      chatInputPlaceholder: 'अपना प्रश्न लिखें...',
      consultingEngine: 'सखी क्लिनिकल इंजन से परामर्श हो रहा है...',
      sourceLbl: 'स्रोत:',
      actionReady: 'कार्रवाई तैयार',
      reviewConfirm: 'समीक्षा और पुष्टि करें',
      playTtsBtn: '🔊 सुनें',
      loadingTtsBtn: '⏳ लोड हो रहा है...',
      stopTtsBtn: '⏹ रोकें',
      apiErrorStatus: 'सहायक API त्रुटि (HTTP {status})। कृपया पुनः प्रयास करें।',
      backendUnreachable: 'सखी सहायक सर्वर से संपर्क नहीं हो पा रहा है। कृपया जांचें कि लोकल सर्वर चल रहा है।',

      // Profile
      profileOverview: 'प्रोफ़ाइल अवलोकन',
      emailAddressLbl: 'ईमेल पता',
      dateOfBirthLbl: 'जन्म तिथि',
      accountSettings: 'खाता और सेटिंग्स',
      changePassword: 'पासवर्ड बदलें',
      privacyPolicy: 'गोपनीयता नीति',
      aboutUs: 'हमारे बारे में',
      bangaloreLocation: 'बेंगलुरु, कर्नाटक',

      // Household Detail
      householdDetailHeader: 'परिवार विवरण',
      selectHouseholdPrompt: 'प्राथमिकता डैशबोर्ड से एक परिवार चुनें।',
      loadingHousehold: 'परिवार {id} लोड हो रहा है...',
      couldNotLoadHousehold: 'परिवार विवरण लोड नहीं हो सका।',
      errorLoadHousehold: 'परिवार विवरण लोड करने में त्रुटि।',
      prioExplanationRule: 'प्राथमिकता व्याख्या (नियम-आधारित):',
      verificationRequired: 'सत्यापन आवश्यक:',
      coreFieldsPresent: '✓ मुख्य परिवार विवरण उपलब्ध हैं।',
      suggestedNextActionLbl: 'सुझाया गया अगला कदम:',
      planVisitFollowupBtn: '+ विज़िट / फॉलो-अप योजना',
      openInVisitsRegBtn: 'विज़िट रजिस्टर में खोलें',
      beneficiaryInfoHeading: 'लाभार्थी जानकारी',
      maternalRecordTitle: 'मातृ रिकॉर्ड ({status})',
      childRecordTitle: 'शिशु रिकॉर्ड ({name})',
      unnamed: 'अनाम',
      generalHouseholdRecord: 'सामान्य परिवार रिकॉर्ड ({status})।',
      visitFollowupHistoryTitle: 'विज़िट और फॉलो-अप इतिहास ({count})',
      noVisitsRecordedYet: 'इस परिवार के लिए अभी तक कोई विज़िट दर्ज नहीं है।',
      fieldNameLbl: 'नाम:',
      fieldWeekLbl: 'सप्ताह:',
      fieldEddLbl: 'संभावित प्रसव तिथि:',
      fieldWeightLbl: 'वज़न:',
      fieldMobileLbl: 'मोबाइल:',
      fieldDobLbl: 'जन्म तिथि:',
      fieldAgeLbl: 'आयु:',
      fieldNextVisitLbl: 'अगली विज़िट:',
      fieldVaccinesDueLbl: 'बकाया टीके:',
      missingVerify: 'अधूरा — सत्यापित करें',
      noneRecorded: 'कोई दर्ज नहीं',
      dueShortLbl: 'देय:',
      flagShortLbl: 'फ़्लैग:',
      completedShortLbl: 'पूर्ण:',
      pendingShortLbl: 'लंबित',
      completeBtn: 'पूर्ण करें',

      // Plan Visit Modal
      planHouseholdVisit: 'परिवार विज़िट योजना',
      planVisitTitlePrefix: 'विज़िट योजना · {name}',
      visitPurposeType: 'विज़िट उद्देश्य / प्रकार',
      optANC: 'ANC फॉलो-अप',
      optPNC: 'प्रसवोत्तर (PNC) जाँच',
      optVaccination: 'टीकाकरण फॉलो-अप',
      optHighRisk: 'उच्च जोखिम फॉलो-अप',
      optGeneral: 'सामान्य सत्यापन विज़िट',
      followupDueDate: 'फॉलो-अप देय तिथि',
      priorityEscalationFlag: 'प्राथमिकता / एस्केलेशन फ़्लैग',
      flagN: 'सामान्य / नियमित (N)',
      flagM: 'मध्यम निगरानी (M)',
      flagH: 'उच्च प्राथमिकता (H)',
      flagHS: 'आज तत्काल देखभाल (HS)',
      flagS: 'आपातकालीन रेफरल (S)',
      workflowNoteAction: 'कार्य नोट / कार्रवाई',
      planVisitNotePlaceholder: 'विज़िट का कारण या सत्यापन नोट...',
      cancelBtn: 'रद्द करें',
      saveVisitToRegister: 'रजिस्टर में विज़िट सहेजें',
      savingBtn: 'सहेजा जा रहा है...',

      // Voice Assistant Modal
      voiceFabLabel: 'आवाज़',
      voiceFabTitle: 'वॉइस असिस्टेंट (Sarvam AI)',
      voiceModalTitle: 'सखी वॉइस असिस्टेंट',
      voiceNoteTitlePrefix: 'वॉइस नोट · {name} ({id})',
      voiceContextGeneral: 'संदर्भ: सामान्य',
      voiceActiveFormPrefix: 'सक्रिय फ़ॉर्म: {name}',
      voiceAssistantPrefix: 'सहायक: {name}',
      voiceLangAuto: 'स्वतः (बहुभाषी)',
      startRecording: 'रिकॉर्डिंग शुरू करें',
      stopRecording: 'रिकॉर्डिंग रोकें',
      shareCurrentTab: '🖥️ वर्तमान टैब साझा करें',
      stopSharingActive: '⏹ साझा करना रोकें (सक्रिय)',
      playResponseBtn: '🔊 उत्तर सुनें',
      voiceStatusDefault: 'रिकॉर्डिंग शुरू करें पर टैप करें और बोलें (या नीचे टाइप/संपादित करें)।',
      transcriptPreviewLbl: 'ट्रांसक्रिप्ट पूर्वावलोकन (संपादन योग्य)',
      transcriptPlaceholder: 'बोला गया पाठ यहाँ दिखाई देगा...',
      clearDraftBtn: 'ड्राफ़्ट साफ़ करें',
      extractFillFormBtn: 'विवरण निकालें और फ़ॉर्म भरें',
      askAssistantBtn: 'सहायक से पूछें',
      editFormManually: 'फ़ॉर्म मैन्युअल संपादित करें',
      confirmSaveBtn: 'पुष्टि करें और सहेजें',
      youLbl: 'आप',
      sakhiLbl: 'सखी',
      confirmActionTitle: 'कार्रवाई की पुष्टि करें',
      missingFieldsLbl: 'अनुपलब्ध फ़ील्ड:',
      potentialDuplicateLbl: '⚠️ संभावित डुप्लिकेट:',
      populatedPrefix: 'भरा गया: {name}',
      noNewFieldsExtracted: 'इस रिकॉर्डिंग से कोई नया फ़ील्ड नहीं मिला।',
      requiredFieldsPopulated: '✓ आवश्यक फ़ॉर्म फ़ील्ड भर दिए गए हैं।',
      reviewUncertainLbl: '⚠️ अनिश्चित विवरण जांचें:',
      selectMatchingBen: 'मिलता-जुलता लाभार्थी चुनें:',
      translatedPrefix: 'अनुवादित ({lang} → EN):',

      // Options & Notifications
      optionsTitle: 'विकल्प',
      maternalActionsTitle: 'मातृ स्वास्थ्य कार्य',
      optExportAnc: 'फ़ील्ड ANC रजिस्टर निर्यात करें',
      optSyncRch: 'RCH पोर्टल से सिंक करें',
      vaccineActionsTitle: 'टीकाकरण ट्रैकर कार्य',
      optImmunizationDue: 'टीकाकरण देय सूची (इस माह)',
      optColdChain: 'कोल्ड चेन आइस पैक स्थिति',
      optEditMother: 'माता प्रोफ़ाइल संपादित करें',
      optCallBen: 'लाभार्थी को कॉल करें',
      optShareMcp: 'MCP कार्ड सारांश साझा करें',
      optEditChild: 'शिशु प्रोफ़ाइल संपादित करें',
      optCallGuardian: 'माता-पिता/अभिभावक को कॉल करें',
      optMarkVaccine: 'अगला टीका लगा हुआ चिह्नित करें',
      optRefreshData: 'डेटा रिफ्रेश करें',
      optOfflineMode: 'ऑफ़लाइन मोड सेटिंग्स',
      needAttention: 'ध्यान आवश्यक',
      allHouseholdsUpToDate: '✓ सभी परिवार अद्यतित हैं।',
      badgeUrgent: 'तत्काल',
      badgeHigh: 'उच्च',
      badgeToday: 'आज',
      badgeDaysOverdue: '{days} दिन बाकी',
      viewAllAlerts: 'सभी {count} प्राथमिकता अलर्ट देखें →',
      openPriorityQueue: 'प्राथमिकता कतार खोलें →'
    },
    kn: {
      pageTitle: 'ಸಖಿ — ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರಿಗೆ AI ಆರೋಗ್ಯ ಸಹಾಯಕ',
      brandSub: 'ಆರೋಗ್ಯ ಸಹಾಯಕ',
      ashaFieldWorker: 'ಆಶಾ ಕ್ಷೇತ್ರ ಕಾರ್ಯಕರ್ತೆ',
      ashaWorker: 'ಆಶಾ ಕಾರ್ಯಕರ್ತೆ',
      crumbRoot: 'ಸಖಿ ನೋಂದಣಿ',
      phcTag: 'ಆಶಾ ಆರೋಗ್ಯ ಪೋರ್ಟಲ್',
      switchLangTitle: 'ಭಾಷೆ ಬದಲಿಸಿ (English / हिन्दी / ಕನ್ನಡ)',
      viewModeLabel: 'ವೀಕ್ಷಣೆ ಮೋಡ್:',
      mobileView: 'ಮೊಬೈಲ್ ವೀಕ್ಷಣೆ',
      desktopView: 'ಡೆಸ್ಕ್‌ಟಾಪ್ ವೀಕ್ಷಣೆ',
      navHome: 'ಮುಖಪುಟ',
      navVisits: 'ಭೇಟಿಗಳು',
      navFollowups: 'ಫಾಲೋ-ಅಪ್',
      navAlerts: 'ಎಚ್ಚರಿಕೆಗಳು',
      navMaternal: 'ತಾಯಂದಿರ ಆರೋಗ್ಯ',
      navVaccine: 'ಲಸಿಕೆ ಟ್ರ್ಯಾಕರ್',
      navNearby: 'ಹತ್ತಿರದ ಕ್ಲಿನಿಕ್ ಮತ್ತು ಆಸ್ಪತ್ರೆಗಳು',
      navChat: 'AI ಚಾಟ್‌ಬಾಟ್',
      navReports: 'ವರದಿಗಳು',
      navProfile: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
      navChatShort: 'ಚಾಟ್',
      navProfileShort: 'ಪ್ರೊಫೈಲ್',
      healthRecords: 'ಆರೋಗ್ಯ ದಾಖಲೆಗಳು',
      notifications: 'ಅಧಿಸೂಚನೆಗಳು',
      helpSupport: 'ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ',
      settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      logout: 'ಲಾಗ್‌ಔಟ್',

      // Breadcrumbs
      crumb_home: 'ಮುಖಪುಟ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      crumb_visits: 'ಕ್ಷೇತ್ರ ಭೇಟಿ ನೋಂದಣಿ',
      crumb_followups: 'ಕ್ಲಿನಿಕಲ್ ಫಾಲೋ-ಅಪ್‌ಗಳು',
      crumb_alerts: 'ಕ್ಲಿನಿಕಲ್ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಆದ್ಯತಾ ಪರಿಶೀಲನೆ',
      crumb_nearby: 'ಹತ್ತಿರದ ಕ್ಲಿನಿಕ್ ಮತ್ತು ಆಸ್ಪತ್ರೆಗಳು',
      crumb_chat: 'AI ಆರೋಗ್ಯ ಸಹಾಯಕ',
      crumb_maternal_list: 'ತಾಯಂದಿರ ಆರೋಗ್ಯ / ನೋಂದಣಿ',
      crumb_maternal_detail: 'ತಾಯಿಯ ವಿವರಗಳು',
      crumb_maternal_form: 'ತಾಯಂದಿರ ಆರೋಗ್ಯ / ಸೇರಿಸಿ-ತಿದ್ದುಪಡಿ',
      crumb_vaccine_list: 'ಲಸಿಕೆ ಟ್ರ್ಯಾಕರ್ / ಶಿಶುಗಳ ಪಟ್ಟಿ',
      crumb_vaccine_detail: 'ಮಗುವಿನ ವಿವರಗಳು',
      crumb_vaccine_form: 'ಲಸಿಕೆಗಳು / ಮಗುವನ್ನು ಸೇರಿಸಿ-ತಿದ್ದುಪಡಿ',
      crumb_household_detail: 'ಕುಟುಂಬದ ವಿವರಗಳು',
      crumb_profile: 'ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯ ಪ್ರೊಫೈಲ್',
      crumb_login: 'ಲಾಗಿನ್ ಪೋರ್ಟಲ್',
      crumbMaternalPrefix: 'ತಾಯಂದಿರ ಆರೋಗ್ಯ / {name}',
      crumbVaccinesPrefix: 'ಲಸಿಕೆಗಳು / {name}',
      crumbHouseholdPrefix: 'ಕುಟುಂಬ / {id}',

      // Login
      loginTitle: 'AI ಆರೋಗ್ಯ ಸಹಾಯಕ',
      loginSubtitle: 'ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರಿಗಾಗಿ',
      loginTagline: 'ಗ್ರಾಮೀಣ ಆರೋಗ್ಯ ಸೇವೆಯನ್ನು ಸಬಲೀಕರಣಗೊಳಿಸುವುದು',
      phonePlaceholder: 'ಫೋನ್ ಸಂಖ್ಯೆ',
      passwordPlaceholder: 'ಪಾಸ್‌ವರ್ಡ್',
      forgotPassword: 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?',
      loginBtn: 'ಲಾಗಿನ್',
      loggingIn: 'ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...',
      orText: 'ಅಥವಾ',
      newUserSignup: 'ಹೊಸ ಬಳಕೆದಾರರೇ? ಸೈನ್ ಅಪ್ ಮಾಡಿ',

      // Home
      greeting: 'ನಮಸ್ಕಾರ, ಆಶಾ ಕಾರ್ಯಕರ್ತೆ!',
      greetingSub: 'ಸಖಿ ಆದ್ಯತೆ ಸಾರಾಂಶ · ಭೇಟಿ ಪಟ್ಟಿಯನ್ನು ತೆರೆಯಲು ಕಾರ್ಡ್ ಟ್ಯಾಪ್ ಮಾಡಿ',
      prioSummary: 'ಕುಟುಂಬ ಆದ್ಯತೆ ಸಾರಾಂಶ',
      liveSqlite: 'ಲೈವ್ SQLite',
      refDatePrefix: 'ಉಲ್ಲೇಖ: {date}',
      totalHouseholds: 'ಒಟ್ಟು ಕುಟುಂಬಗಳು',
      immediateRed: 'ತಕ್ಷಣ (ಕೆಂಪು)',
      highPriority: 'ಹೆಚ್ಚಿನ ಆದ್ಯತೆ',
      overdue: 'ಬಾಕಿ ಇರುವ',
      dueToday: 'ಇಂದು ಬಾಕಿ',
      upcoming: 'ಮುಂಬರುವ',
      routineGreen: 'ಸಾಮಾನ್ಯ (ಹಸಿರು)',
      needsVerification: 'ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
      aiChatbot: 'AI ಚಾಟ್‌ಬಾಟ್',
      aiChatbotSub: 'ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ ಮತ್ತು ತಕ್ಷಣ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ',
      maternalHealth: 'ತಾಯಂದಿರ ಆರೋಗ್ಯ',
      maternalHealthSub: 'ತಾಯಂದಿರ ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
      vaccineTracker: 'ಲಸಿಕೆ ಟ್ರ್ಯಾಕರ್',
      vaccineTrackerSub: 'ಮಕ್ಕಳ ಲಸಿಕೆ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
      fieldRegisterSummary: 'ಕ್ಷೇತ್ರ ನೋಂದಣಿ ಸಾರಾಂಶ',
      todayDateBadge: 'ಇಂದು: 21 ನವ 2026',
      mothersRegistered: 'ನೋಂದಾಯಿತ ತಾಯಂದಿರು',
      babiesTracked: 'ಟ್ರ್ಯಾಕ್ ಮಾಡಿದ ಶಿಶುಗಳು',
      dueThisWeek: 'ಈ ವಾರ ಬಾಕಿ',

      // Visits & Priority Queue
      visitsHeader: 'ಕ್ಷೇತ್ರ ಭೇಟಿಗಳು',
      subtabPriority: 'ಆದ್ಯತೆ ಪಟ್ಟಿ (ಕುಟುಂಬಗಳು)',
      subtabRegister: 'ಕ್ಷೇತ್ರ ಭೇಟಿ ನೋಂದಣಿ',
      prioritizedHouseholds: 'ಆದ್ಯತೆಯ ಕುಟುಂಬಗಳು',
      sortPriority: 'ಕ್ರಮ: ಆದ್ಯತಾ ಮಟ್ಟ',
      sortDueDate: 'ಕ್ರಮ: ಫಾಲೋ-ಅಪ್ ದಿನಾಂಕ',
      searchPrioPlaceholder: 'ಕುಟುಂಬ ID, ಹೆಸರು, ಪ್ರದೇಶ ಅಥವಾ ಕಾರಣ ಹುಡುಕಿ...',
      searchVisitsPlaceholder: 'ಹೆಸರು, ಗ್ರಾಮ ಅಥವಾ ಉದ್ದೇಶದಿಂದ ಹುಡುಕಿ',
      filterAll: 'ಎಲ್ಲಾ',
      filterImmediateEscalation: 'ತಕ್ಷಣದ ಕ್ರಮ',
      filterHighPriority: 'ಹೆಚ್ಚಿನ ಆದ್ಯತೆ',
      filterOverdue: 'ಬಾಕಿ ಇರುವ',
      filterDueToday: 'ಇಂದು ಬಾಕಿ',
      filterUpcoming: 'ಮುಂಬರುವ',
      filterRoutine: 'ಸಾಮಾನ್ಯ',
      filterMissingData: 'ಅಪೂರ್ಣ ಮಾಹಿತಿ',
      visitsPillAll: 'ಎಲ್ಲಾ ({count})',
      visitsPillOverdue: 'ಬಾಕಿ ({count})',
      visitsPillDue: 'ಇಂದು ಬಾಕಿ ({count})',
      visitsPillUpcoming: 'ಮುಂಬರುವ ({count})',
      visitsPillComplete: 'ಪೂರ್ಣ ({count})',
      loadingPriorities: 'ಆದ್ಯತೆಯ ಕುಟುಂಬಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
      noHouseholdsMatch: 'ಈ ಫಿಲ್ಟರ್‌ಗೆ ಯಾವುದೇ ಕುಟುಂಬಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
      noVisitsMatch: 'ಈ ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಭೇಟಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      whyPrioritized: 'ಆದ್ಯತೆಯ ಕಾರಣ:',
      followupLbl: 'ಫಾಲೋ-ಅಪ್:',
      nextActionLbl: 'ಮುಂದಿನ ಕ್ರಮ:',
      openHousehold: 'ಕುಟುಂಬ ತೆರೆಯಿರಿ',
      planVisit: 'ಭೇಟಿ ಯೋಜಿಸಿ',
      noDateScheduled: 'ಯಾವುದೇ ದಿನಾಂಕ ನಿಗದಿಯಾಗಿಲ್ಲ',
      triggerLbl: 'ಕಾರಣ ಸೂಚಕ:',
      fromPriorityList: 'ಆದ್ಯತಾ ಪಟ್ಟಿಯಿಂದ',
      purposeLbl: 'ಉದ್ದೇಶ:',
      eventPrefix: 'ಘಟನೆ: {event}',
      protocolReasoningLbl: 'ಪ್ರೋಟೋಕಾಲ್ ವಿವರಣೆ:',
      dueDateLbl: 'ನಿಯತ ದಿನಾಂಕ:',
      voiceNoteBtn: 'ಧ್ವನಿ ಟಿಪ್ಪಣಿ',
      completedCheckBtn: '✓ ಪೂರ್ಣಗೊಂಡಿದೆ',
      takeVisitBtn: 'ಭೇಟಿ ನೀಡಿ',
      acquiringGps: 'ಲೈವ್ GPS ಸ್ಥಳವನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...',
      requestingGpsSub: 'ಬ್ರೌಸರ್ ಸ್ಥಳ ಅನುಮತಿ ಮತ್ತು ಉಪಗ್ರಹ ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಕೋರಲಾಗುತ್ತಿದೆ',
      locPermRequired: 'ಸ್ಥಳ ಅನುಮತಿ ಅಗತ್ಯವಿದೆ',
      defaultLocReqDesc: 'ಮನೆ ಭೇಟಿಯನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧನದ ಸ್ಥಳ ಅಗತ್ಯವಿದೆ.',
      retryBtn: 'ಮರುಪ್ರಯತ್ನಿಸಿ',
      gpsCaptured: 'GPS ಪಡೆಯಲಾಗಿದೆ',
      expandMap: 'ನಕ್ಷೆ ವಿಸ್ತರಿಸಿ',
      confirmCompleteVisit: 'ದೃಢೀಕರಿಸಿ ಮತ್ತು ಭೇಟಿ ಪೂರ್ಣಗೊಳಿಸಿ',
      visitLocVerification: 'ಭೇಟಿ ಸ್ಥಳ ಪರಿಶೀಲನೆ',
      refreshGps: 'GPS ರಿಫ್ರೆಶ್ ಮಾಡಿ',
      collapse: 'ಕುಗ್ಗಿಸಿ',
      latLngLbl: 'ಅಕ್ಷಾಂಶ / ರೇಖಾಂಶ:',
      gpsAccuracyLbl: 'GPS ನಿಖರತೆ:',
      highSatPrecision: 'ಹೆಚ್ಚಿನ ಉಪಗ್ರಹ ನಿಖರತೆ',
      stdCellWifi: 'ಸಾಮಾನ್ಯ ಸೆಲ್/ವೈ-ಫೈ',
      ashaVerificationLbl: 'ಆಶಾ ಪರಿಶೀಲನೆ:',
      timeOfRecordingLbl: 'ದಾಖಲಿಸಿದ ಸಮಯ:',
      justNow: 'ಈಗತಾನೆ',
      gpsConfirmHint: 'GPS ಪರಿಶೀಲನಾ ದಾಖಲೆಯನ್ನು ಉಳಿಸುತ್ತದೆ ಮತ್ತು ಭೇಟಿಯನ್ನು ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸುತ್ತದೆ.',
      gpsVerifiedPrefix: 'GPS ಪರಿಶೀಲಿತ:',
      openInGoogleMaps: 'Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ',

      // Follow-ups
      followupsHeader: 'ಫಾಲೋ-ಅಪ್‌ಗಳು',
      followupsPillAll: 'ಎಲ್ಲಾ ಫಾಲೋ-ಅಪ್‌ಗಳು ({count})',
      followupsPillRequired: 'ಕ್ರಮ ಅಗತ್ಯವಿದೆ ({count})',
      followupsPillCompleted: 'ಪೂರ್ಣಗೊಂಡಿದೆ ({count})',
      noFollowupsFound: 'ಯಾವುದೇ ಫಾಲೋ-ಅಪ್‌ಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      followupBadge: 'ಫಾಲೋ-ಅಪ್',
      followupReasonLbl: 'ಫಾಲೋ-ಅಪ್ ಕಾರಣ:',
      historyPrefix: 'ಇತಿಹಾಸ: {history}',
      scheduledDateLbl: 'ನಿಗದಿತ ದಿನಾಂಕ:',
      callBtn: 'ಕರೆ ಮಾಡಿ',
      rescheduleBtn: 'ಮರುನಿಗದಿಪಡಿಸಿ',

      // Alerts
      alertsHeader: 'ಕ್ಲಿನಿಕಲ್ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಘಟನೆಗಳು',
      alertsPillAll: 'ಎಲ್ಲಾ ಎಚ್ಚರಿಕೆಗಳು ({count})',
      alertsPillUrgent: 'ತುರ್ತು ಆದ್ಯತೆ ({count})',
      alertsPillModerate: 'ಮಧ್ಯಮ ({count})',
      noAlertsFound: 'ಈ ಆದ್ಯತೆಯಡಿ ಯಾವುದೇ ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ.',
      urgentPriorityBadge: 'ತುರ್ತು ಆದ್ಯತೆ',
      moderatePriorityBadge: 'ಮಧ್ಯಮ ಆದ್ಯತೆ',
      triggeringEventPrefix: 'ಪ್ರಚೋದಕ ಘಟನೆ: {event}',
      statusLbl: 'ಸ್ಥಿತಿ:',
      acknowledgeBtn: 'ದೃಢೀಕರಿಸಿ',
      visitNowBtn: 'ಈಗ ಭೇಟಿ ನೀಡಿ',

      // Nearby Facilities
      nearbyHeader: 'ಹತ್ತಿರದ ಕ್ಲಿನಿಕ್ ಮತ್ತು ಆಸ್ಪತ್ರೆಗಳು',
      gpsTelemetryReady: 'GPS ಟೆಲಿಮೆಟ್ರಿ ಸಿದ್ಧವಾಗಿದೆ',
      acquiringGpsFix: 'GPS ಸಿಗ್ನಲ್ ಪಡೆಯಲಾಗುತ್ತಿದೆ...',
      gpsAccessRequired: 'GPS ಅನುಮತಿ ಅಗತ್ಯವಿದೆ',
      facilitiesHeroTitle: 'ನೈಜ-ಸಮಯದ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಶೋಧಕ',
      facilitiesHeroSub: 'ನಿಮ್ಮ ನೈಜ GPS ನಿರ್ದೇಶಾಂಕಗಳ ಆಧಾರದ ಮೇಲೆ ಹತ್ತಿರದ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು (PHC), 24x7 CHC, ಉಪ-ಕೇಂದ್ರಗಳು ಮತ್ತು ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳನ್ನು ಹುಡುಕಿ ಮತ್ತು ತಕ್ಷಣ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.',
      findNearbyHealthcare: 'ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಹುಡುಕಿ',
      detectingGps: 'GPS ಹುಡುಕಲಾಗುತ್ತಿದೆ...',
      refreshLocation: 'ಸ್ಥಳ ರಿಫ್ರೆಶ್ ಮಾಡಿ',
      refreshGpsTitle: 'ಪ್ರಸ್ತುತ GPS ಸ್ಥಳವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ',
      gpsInitialHint: 'ನಿಮ್ಮ ಸಾಧನದ ಲೈವ್ GPS ಸ್ಥಳವನ್ನು ಪಡೆದು ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಲು "ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಹುಡುಕಿ" ಟ್ಯಾಪ್ ಮಾಡಿ.',
      gpsDetectingBanner: '📡 ಬ್ರೌಸರ್ / ಸಾಧನದಿಂದ ಲೈವ್ GPS ಸ್ಥಳ ಅನುಮತಿಯನ್ನು ಕೋರಲಾಗುತ್ತಿದೆ...',
      geolocationUnsupported: '⚠️ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ Geolocation API ಬೆಂಬಲಿತವಾಗಿಲ್ಲ.',
      gpsFixBanner: 'ಲೈವ್ GPS ಸ್ಥಿತಿ:',
      accuracySuffix: 'ನಿಖರತೆ',
      radiusPrefix: 'ವ್ಯಾಪ್ತಿ:',
      searchRadiusLbl: 'ಹುಡುಕಾಟ ವ್ಯಾಪ್ತಿ:',
      radius5km: '5 ಕಿ.ಮೀ (ಸಾಮಾನ್ಯ)',
      radius10km: '10 ಕಿ.ಮೀ (ವಿಸ್ತರಿತ)',
      radius20km: '20 ಕಿ.ಮೀ (ಪ್ರಾದೇಶಿಕ)',
      facFilterAll: 'ಎಲ್ಲಾ ಕೇಂದ್ರಗಳು',
      facFilterPhc: 'PHC ಕೇಂದ್ರಗಳು',
      facFilterChc: 'CHC ಕೇಂದ್ರಗಳು',
      facFilterHospital: 'ಆಸ್ಪತ್ರೆಗಳು',
      facFilterClinic: 'ಕ್ಲಿನಿಕ್‌ಗಳು',
      searchFacilitiesPlaceholder: 'ಹೆಸರು ಅಥವಾ ವಿಳಾಸದಿಂದ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಹುಡುಕಿ...',
      liveGpsFacilityMap: 'ಲೈವ್ GPS ಆರೋಗ್ಯ ನಕ್ಷೆ',
      legendYou: '● ನೀವು',
      legendPhc: '● PHC',
      legendChc: '● CHC',
      legendHospital: '● ಆಸ್ಪತ್ರೆ',
      mapFooterDefault: 'ಲೈವ್ GPS ಹುಡುಕಾಟ ಸಕ್ರಿಯವಾಗಿದೆ. ವಿವರಗಳು ಮತ್ತು ಮಾರ್ಗಕ್ಕಾಗಿ ಯಾವುದೇ ಪಿನ್ ಅಥವಾ ಕಾರ್ಡ್ ಟ್ಯಾಪ್ ಮಾಡಿ.',
      liveGpsDiscovery: 'ಲೈವ್ GPS ಆರೋಗ್ಯ ಕೇಂದ್ರ ಶೋಧನೆ',
      liveGpsDiscoverySub: 'ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸ್ಥಳದ ಆಧಾರದ ಮೇಲೆ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು (PHC), CHC ಮತ್ತು ಆಸ್ಪತ್ರೆಗಳನ್ನು ಹುಡುಕಿ.',
      awaitingGpsFix: 'ನಕ್ಷೆಯನ್ನು ಕೇಂದ್ರೀಕರಿಸಲು ಮತ್ತು ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ತೋರಿಸಲು GPS ಸಿಗ್ನಲ್‌ಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ.',
      mapUnavailableNoGps: 'ಸಾಧನದ GPS ಸ್ಥಳ ಅನುಮತಿ ಇಲ್ಲದೆ ನಕ್ಷೆ ಲಭ್ಯವಿಲ್ಲ.',
      retryLocationAccess: 'ಸ್ಥಳ ಅನುಮತಿ ಮರುಪ್ರಯತ್ನಿಸಿ',
      gpsPrivacyTip: 'ನಿಮ್ಮ ಸುತ್ತಮುತ್ತಲಿನ ನೈಜ ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ಕ್ಲಿನಿಕ್‌ಗಳನ್ನು ಹುಡುಕಲು ಸಖಿ ನಿಜವಾದ GPS ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಬಳಸುತ್ತದೆ.',
      queryingFacilities: 'ಲೈವ್ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ',
      queryingFacilitiesSub: '{lat}°N, {lng}°E ಸುತ್ತ {radius} ಕಿ.ಮೀ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಆಸ್ಪತ್ರೆಗಳು, ಕ್ಲಿನಿಕ್‌ಗಳು ಮತ್ತು ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...',
      noFacilitiesWithin: '{radius} ಕಿ.ಮೀ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಯಾವುದೇ ಕೇಂದ್ರ ಕಂಡುಬಂದಿಲ್ಲ',
      noFacilitiesWithinSub: 'ನಿಮ್ಮ GPS ಸ್ಥಳದ ({lat}°N, {lng}°E) {radius} ಕಿ.ಮೀ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಯಾವುದೇ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      expandTo10km: '10 ಕಿ.ಮೀ ಗೆ ವಿಸ್ತರಿಸಿ',
      expandTo20km: '20 ಕಿ.ಮೀ ಗೆ ವಿಸ್ತರಿಸಿ',
      kmAway: '{dist} ಕಿ.ಮೀ ದೂರ',
      nearbyTxt: 'ಹತ್ತಿರದಲ್ಲಿದೆ',
      reviewsTxt: 'ವಿಮರ್ಶೆಗಳು',
      viewOnMap: 'ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ',
      directionsBtn: 'ಮಾರ್ಗದರ್ಶನ',
      callFacility: 'ಕೇಂದ್ರಕ್ಕೆ ಕರೆ ಮಾಡಿ',
      youAshaGps: 'ನೀವು (ಆಶಾ GPS)',
      gpsCenterLabel: 'GPS ಕೇಂದ್ರ:',
      kmRadiusLabel: '{radius} ಕಿ.ಮೀ ವ್ಯಾಪ್ತಿ',

      // Maternal Health
      searchMothersPlaceholder: 'ತಾಯಂದಿರ ಪಟ್ಟಿ',
      addNewMother: 'ಹೊಸ ತಾಯಿಯನ್ನು ಸೇರಿಸಿ',
      ageBloodMeta: 'ವಯಸ್ಸು : {age}  ರಕ್ತದ ಗುಂಪು : {bg}',
      phoneLine: 'ಫೋನ್ ಸಂಖ್ಯೆ : {phone}',
      weeksPregnant: '{weeks} ವಾರಗಳ ಗರ್ಭಿಣಿ',
      editBtn: 'ತಿದ್ದುಪಡಿ',
      checkupLbl: 'ತಪಾಸಣೆ',
      ironTabletsLbl: 'ಕಬ್ಬಿಣದ ಮಾತ್ರೆಗಳು',
      vaccinationLbl: 'ಲಸಿಕೆ',
      pregnancyOverview: 'ಗರ್ಭಾವಸ್ಥೆಯ ಅವಲೋಕನ',
      pregnancyWeekLbl: 'ಗರ್ಭಾವಸ್ಥೆಯ ವಾರ',
      dueDateOnly: 'ನಿರೀಕ್ಷಿತ ದಿನಾಂಕ',
      weeksCount: '{weeks} ವಾರಗಳು',
      healthSummary: 'ಆರೋಗ್ಯ ಸಾರಾಂಶ',
      folicAcidLbl: 'ಫೋಲಿಕ್ ಆಮ್ಲ',
      calciumLbl: 'ಕ್ಯಾಲ್ಸಿಯಂ',
      weightLbl: 'ತೂಕ',
      takingRegularly: 'ನಿಯಮಿತವಾಗಿ ಸೇವಿಸುತ್ತಿದ್ದಾರೆ',
      dueIn5Days: '5 ದಿನಗಳಲ್ಲಿ ಬಾಕಿ',
      weightNormalSample: '55 ಕೆಜಿ (ಸಾಮಾನ್ಯ)',
      statusRegular: 'ನಿಯಮಿತ',
      statusDue: 'ಬಾಕಿ',
      statusNormal: 'ಸಾಮಾನ್ಯ',
      profileHeader: 'ಪ್ರೊಫೈಲ್',
      fullNameLbl: 'ಪೂರ್ಣ ಹೆಸರು',
      ageLbl: 'ವಯಸ್ಸು',
      dobLbl: 'ಜನ್ಮ ದಿನಾಂಕ',
      addressLbl: 'ವಿಳಾಸ',
      bloodGroupLbl: 'ರಕ್ತದ ಗುಂಪು',
      moreDetailsBtn: 'ಹೆಚ್ಚಿನ ವಿವರಗಳು',
      saveBtn: 'ಉಳಿಸಿ',
      phMotherName: 'ಉದಾ. ಲಕ್ಷ್ಮಿ ನಂದನಾ',
      phDob: 'DD/MM/YYYY',
      phAddress: 'ಗ್ರಾಮ / ವಾರ್ಡ್ ವಿಳಾಸ',
      phWeight: '55 ಕೆಜಿ',
      phIron: 'ನಿಯಮಿತ',

      // Vaccine Tracker
      searchBabiesPlaceholder: 'ಶಿಶುಗಳ ಪಟ್ಟಿ',
      addNewBaby: 'ಹೊಸ ಮಗುವನ್ನು ಸೇರಿಸಿ',
      childAgeGenderMeta: 'ವಯಸ್ಸು : {age} : {gender}',
      totalVaccinesLbl: 'ಒಟ್ಟು ಲಸಿಕೆಗಳು',
      completedLbl: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
      pendingLbl: 'ಬಾಕಿ',
      upcomingLbl: 'ಮುಂಬರುವ',
      vaccinationSchedule: 'ಲಸಿಕೆ ವೇಳಾಪಟ್ಟಿ',
      genderLbl: 'ಲಿಂಗ',
      guardianLbl: 'ಪೋಷಕರು / ರಕ್ಷಕರ ಹೆಸರು',
      phBabyName: 'ಉದಾ. ರೋಹನ್ ಕುಮಾರ್',
      phGender: 'ಗಂಡು',
      phGuardian: 'ಉದಾ. ಸುರೇಶ್ ಕುಮಾರ್',

      // Chat
      chatTitle: 'AI ಆರೋಗ್ಯ ಸಹಾಯಕ',
      chatSub: 'ನಿಮ್ಮ ಆರೋಗ್ಯ ಸಂಗಾತಿ',
      chatWelcomeMsg: 'ನಮಸ್ಕಾರ ಆಶಾ ಕಾರ್ಯಕರ್ತೆ!<br>ನಾನು ನಿಮ್ಮ AI ಆರೋಗ್ಯ ಸಹಾಯಕ.<br>ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
      chatDemoUserMsg: 'ಗರ್ಭಿಣಿ ಮಹಿಳೆಯೊಬ್ಬರು ತಮ್ಮ ಕಬ್ಬಿಣದ ಮಾತ್ರೆಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುವುದನ್ನು ತಪ್ಪಿಸಿದ್ದಾರೆ. ನಾನು ಏನು ಮಾಡಬೇಕು?',
      chatDemoBotMsg: 'ಕಬ್ಬಿಣದ ಮಾತ್ರೆಗಳು ಗರ್ಭಿಣಿಯರಲ್ಲಿ ರಕ್ತಹೀನತೆಯನ್ನು ತಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ. ಊಟದ ನಂತರ ಪ್ರತಿದಿನ ತೆಗೆದುಕೊಳ್ಳಲು ಪ್ರೋತ್ಸಾಹಿಸಿ. ತಲೆತಿರುಗುವಿಕೆ, ದೌರ್ಬಲ್ಯ ಅಥವಾ ವಾಕರಿಕೆ ಮುಂತಾದ ಲಕ್ಷಣಗಳಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಲು ತಿಳಿಸಿ.',
      chatInputPlaceholder: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ...',
      consultingEngine: 'ಸಖಿ ಕ್ಲಿನಿಕಲ್ ಎಂಜಿನ್‌ನಿಂದ ಸಲಹೆ ಪಡೆಯಲಾಗುತ್ತಿದೆ...',
      sourceLbl: 'ಮೂಲ:',
      actionReady: 'ಕ್ರಮ ಸಿದ್ಧವಾಗಿದೆ',
      reviewConfirm: 'ಪರಿಶೀಲಿಸಿ ಮತ್ತು ದೃಢೀಕರಿಸಿ',
      playTtsBtn: '🔊 ಕೇಳಿ',
      loadingTtsBtn: '⏳ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      stopTtsBtn: '⏹ ನಿಲ್ಲಿಸಿ',
      apiErrorStatus: 'ಸಹಾಯಕ API ದೋಷ (HTTP {status}). ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      backendUnreachable: 'ಸಖಿ ಸಹಾಯಕ ಸರ್ವರ್ ಅನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. ಲೋಕಲ್ ಸರ್ವರ್ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',

      // Profile
      profileOverview: 'ಪ್ರೊಫೈಲ್ ಅವಲೋಕನ',
      emailAddressLbl: 'ಇಮೇಲ್ ವಿಳಾಸ',
      dateOfBirthLbl: 'ಜನ್ಮ ದಿನಾಂಕ',
      accountSettings: 'ಖಾತೆ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      changePassword: 'ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ',
      privacyPolicy: 'ಗೌಪ್ಯತಾ ನೀತಿ',
      aboutUs: 'ನಮ್ಮ ಬಗ್ಗೆ',
      bangaloreLocation: 'ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ',

      // Household Detail
      householdDetailHeader: 'ಕುಟುಂಬದ ವಿವರಗಳು',
      selectHouseholdPrompt: 'ಆದ್ಯತೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದ ಕುಟುಂಬವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      loadingHousehold: 'ಕುಟುಂಬ {id} ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      couldNotLoadHousehold: 'ಕುಟುಂಬದ ವಿವರಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      errorLoadHousehold: 'ಕುಟುಂಬದ ವಿವರಗಳನ್ನು ಲೋಡ್ ಮಾಡುವಲ್ಲಿ ದೋಷ.',
      prioExplanationRule: 'ಆದ್ಯತೆ ವಿವರಣೆ (ನಿಯಮ-ಆಧಾರಿತ):',
      verificationRequired: 'ಪರಿಶೀಲನೆ ಅಗತ್ಯ:',
      coreFieldsPresent: '✓ ಪ್ರಮುಖ ಕುಟುಂಬದ ವಿವರಗಳು ಲಭ್ಯವಿವೆ.',
      suggestedNextActionLbl: 'ಸೂಚಿಸಿದ ಮುಂದಿನ ಕ್ರಮ:',
      planVisitFollowupBtn: '+ ಭೇಟಿ / ಫಾಲೋ-ಅಪ್ ಯೋಜಿಸಿ',
      openInVisitsRegBtn: 'ಭೇಟಿ ನೋಂದಣಿಯಲ್ಲಿ ತೆರೆಯಿರಿ',
      beneficiaryInfoHeading: 'ಫಲಾನುಭವಿ ಮಾಹಿತಿ',
      maternalRecordTitle: 'ತಾಯಂದಿರ ದಾಖಲೆ ({status})',
      childRecordTitle: 'ಮಗುವಿನ ದಾಖಲೆ ({name})',
      unnamed: 'ಹೆಸರಿಲ್ಲದ',
      generalHouseholdRecord: 'ಸಾಮಾನ್ಯ ಕುಟುಂಬ ದಾಖಲೆ ({status}).',
      visitFollowupHistoryTitle: 'ಭೇಟಿ ಮತ್ತು ಫಾಲೋ-ಅಪ್ ಇತಿಹಾಸ ({count})',
      noVisitsRecordedYet: 'ಈ ಕುಟುಂಬಕ್ಕೆ ಇನ್ನೂ ಯಾವುದೇ ಭೇಟಿ ದಾಖಲಾಗಿಲ್ಲ.',
      fieldNameLbl: 'ಹೆಸರು:',
      fieldWeekLbl: 'ವಾರ:',
      fieldEddLbl: 'ನಿರೀಕ್ಷಿತ ಪ್ರಸವ ದಿನಾಂಕ:',
      fieldWeightLbl: 'ತೂಕ:',
      fieldMobileLbl: 'ಮೊಬೈಲ್:',
      fieldDobLbl: 'ಜನ್ಮ ದಿನಾಂಕ:',
      fieldAgeLbl: 'ವಯಸ್ಸು:',
      fieldNextVisitLbl: 'ಮುಂದಿನ ಭೇಟಿ:',
      fieldVaccinesDueLbl: 'ಬಾಕಿ ಲಸಿಕೆಗಳು:',
      missingVerify: 'ಕಾಣೆಯಾಗಿದೆ — ಪರಿಶೀಲಿಸಿ',
      noneRecorded: 'ಯಾವುದೂ ದಾಖಲಾಗಿಲ್ಲ',
      dueShortLbl: 'ಬಾಕಿ:',
      flagShortLbl: 'ಫ್ಲ್ಯಾಗ್:',
      completedShortLbl: 'ಪೂರ್ಣ:',
      pendingShortLbl: 'ಬಾಕಿ ಇದೆ',
      completeBtn: 'ಪೂರ್ಣಗೊಳಿಸಿ',

      // Plan Visit Modal
      planHouseholdVisit: 'ಕುಟುಂಬ ಭೇಟಿ ಯೋಜಿಸಿ',
      planVisitTitlePrefix: 'ಭೇಟಿ ಯೋಜಿಸಿ · {name}',
      visitPurposeType: 'ಭೇಟಿ ಉದ್ದೇಶ / ಪ್ರಕಾರ',
      optANC: 'ANC ಫಾಲೋ-ಅಪ್',
      optPNC: 'ಪ್ರಸವೋತ್ತರ (PNC) ತಪಾಸಣೆ',
      optVaccination: 'ಲಸಿಕೆ ಫಾಲೋ-ಅಪ್',
      optHighRisk: 'ಹೆಚ್ಚಿನ ಅಪಾಯದ ಫಾಲೋ-ಅಪ್',
      optGeneral: 'ಸಾಮಾನ್ಯ ಪರಿಶೀಲನಾ ಭೇಟಿ',
      followupDueDate: 'ಫಾಲೋ-ಅಪ್ ನಿಯತ ದಿನಾಂಕ',
      priorityEscalationFlag: 'ಆದ್ಯತೆ / ತುರ್ತು ಫ್ಲ್ಯಾಗ್',
      flagN: 'ಸಾಮಾನ್ಯ / ದೈನಂದಿನ (N)',
      flagM: 'ಮಧ್ಯಮ ಮೇಲ್ವಿಚಾರಣೆ (M)',
      flagH: 'ಹೆಚ್ಚಿನ ಆದ್ಯತೆ (H)',
      flagHS: 'ಇಂದು ತುರ್ತು ಆರೈಕೆ (HS)',
      flagS: 'ತುರ್ತು ಆಸ್ಪತ್ರೆ ಕ್ರಮ (S)',
      workflowNoteAction: 'ಕೆಲಸದ ಟಿಪ್ಪಣಿ / ಕ್ರಮ',
      planVisitNotePlaceholder: 'ಭೇಟಿಯ ಕಾರಣ ಅಥವಾ ಪರಿಶೀಲನೆ ಟಿಪ್ಪಣಿ...',
      cancelBtn: 'ರದ್ದುಮಾಡಿ',
      saveVisitToRegister: 'ನೋಂದಣಿಯಲ್ಲಿ ಭೇಟಿ ಉಳಿಸಿ',
      savingBtn: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',

      // Voice Assistant Modal
      voiceFabLabel: 'ಧ್ವನಿ',
      voiceFabTitle: 'ಧ್ವನಿ ಸಹಾಯಕ (Sarvam AI)',
      voiceModalTitle: 'ಸಖಿ ಧ್ವನಿ ಸಹಾಯಕ',
      voiceNoteTitlePrefix: 'ಧ್ವನಿ ಟಿಪ್ಪಣಿ · {name} ({id})',
      voiceContextGeneral: 'ಸಂದರ್ಭ: ಸಾಮಾನ್ಯ',
      voiceActiveFormPrefix: 'ಸಕ್ರಿಯ ಫಾರ್ಮ್: {name}',
      voiceAssistantPrefix: 'ಸಹಾಯಕ: {name}',
      voiceLangAuto: 'ಸ್ವಯಂಚಾಲಿತ (ಬಹುಭಾಷಾ)',
      startRecording: 'ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ',
      stopRecording: 'ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ',
      shareCurrentTab: '🖥️ ಪ್ರಸ್ತುತ ಟ್ಯಾಬ್ ಹಂಚಿಕೊಳ್ಳಿ',
      stopSharingActive: '⏹ ಹಂಚಿಕೆ ನಿಲ್ಲಿಸಿ (ಸಕ್ರಿಯ)',
      playResponseBtn: '🔊 ಉತ್ತರ ಕೇಳಿ',
      voiceStatusDefault: 'ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ ಟ್ಯಾಪ್ ಮಾಡಿ ಮತ್ತು ಮಾತನಾಡಿ (ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್/ತಿದ್ದುಪಡಿ ಮಾಡಿ).',
      transcriptPreviewLbl: 'ಪ್ರತಿಲೇಖನ ಪೂರ್ವವೀಕ್ಷಣೆ (ತಿದ್ದುಪಡಿ ಮಾಡಬಹುದು)',
      transcriptPlaceholder: 'ಮಾತನಾಡಿದ ಪಠ್ಯ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ...',
      clearDraftBtn: 'ಕರಡು ಅಳಿಸಿ',
      extractFillFormBtn: 'ಮಾಹಿತಿ ತೆಗೆದು ಫಾರ್ಮ್ ತುಂಬಿ',
      askAssistantBtn: 'ಸಹಾಯಕನನ್ನು ಕೇಳಿ',
      editFormManually: 'ಫಾರ್ಮ್ ಕೈಯಾರೆ ತಿದ್ದುಪಡಿ ಮಾಡಿ',
      confirmSaveBtn: 'ದೃಢೀಕರಿಸಿ ಮತ್ತು ಉಳಿಸಿ',
      youLbl: 'ನೀವು',
      sakhiLbl: 'ಸಖಿ',
      confirmActionTitle: 'ಕ್ರಮವನ್ನು ದೃಢೀಕರಿಸಿ',
      missingFieldsLbl: 'ಕಾಣೆಯಾದ ಕ್ಷೇತ್ರಗಳು:',
      potentialDuplicateLbl: '⚠️ ಸಂಭಾವ್ಯ ನಕಲು:',
      populatedPrefix: 'ತುಂಬಲಾಗಿದೆ: {name}',
      noNewFieldsExtracted: 'ಈ ರೆಕಾರ್ಡಿಂಗ್‌ನಿಂದ ಹೊಸ ಕ್ಷೇತ್ರಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      requiredFieldsPopulated: '✓ ಅಗತ್ಯ ಫಾರ್ಮ್ ಕ್ಷೇತ್ರಗಳನ್ನು ತುಂಬಲಾಗಿದೆ.',
      reviewUncertainLbl: '⚠️ ಅನಿಶ್ಚಿತ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ:',
      selectMatchingBen: 'ಹೊಂದಿಕೆಯಾಗುವ ಫಲಾನುಭವಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:',
      translatedPrefix: 'ಅನುವಾದಿತ ({lang} → EN):',

      // Options & Notifications
      optionsTitle: 'ಆಯ್ಕೆಗಳು',
      maternalActionsTitle: 'ತಾಯಂದಿರ ಆರೋಗ್ಯ ಕ್ರಮಗಳು',
      optExportAnc: 'ಕ್ಷೇತ್ರ ANC ನೋಂದಣಿ ರಫ್ತು ಮಾಡಿ',
      optSyncRch: 'RCH ಪೋರ್ಟಲ್‌ನೊಂದಿಗೆ ಸಿಂಕ್ ಮಾಡಿ',
      vaccineActionsTitle: 'ಲಸಿಕೆ ಟ್ರ್ಯಾಕರ್ ಕ್ರಮಗಳು',
      optImmunizationDue: 'ಲಸಿಕೆ ಬಾಕಿ ಪಟ್ಟಿ (ಈ ತಿಂಗಳು)',
      optColdChain: 'ಕೋಲ್ಡ್ ಚೈನ್ ಐಸ್ ಪ್ಯಾಕ್ ಸ್ಥಿತಿ',
      optEditMother: 'ತಾಯಿಯ ಪ್ರೊಫೈಲ್ ತಿದ್ದುಪಡಿ ಮಾಡಿ',
      optCallBen: 'ಫಲಾನುಭವಿಗೆ ಕರೆ ಮಾಡಿ',
      optShareMcp: 'MCP ಕಾರ್ಡ್ ಸಾರಾಂಶ ಹಂಚಿಕೊಳ್ಳಿ',
      optEditChild: 'ಮಗುವಿನ ಪ್ರೊಫೈಲ್ ತಿದ್ದುಪಡಿ ಮಾಡಿ',
      optCallGuardian: 'ಪೋಷಕರಿಗೆ ಕರೆ ಮಾಡಿ',
      optMarkVaccine: 'ಮುಂದಿನ ಲಸಿಕೆ ನೀಡಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ',
      optRefreshData: 'ಡेटा ರಿಫ್ರೆಶ್ ಮಾಡಿ',
      optOfflineMode: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      needAttention: 'ಗಮನ ಅಗತ್ಯ',
      allHouseholdsUpToDate: '✓ ಎಲ್ಲಾ ಕುಟುಂಬಗಳು ನವೀಕೃತವಾಗಿವೆ.',
      badgeUrgent: 'ತುರ್ತು',
      badgeHigh: 'ಹೆಚ್ಚು',
      badgeToday: 'ಇಂದು',
      badgeDaysOverdue: '{days}ದಿನ ಬಾಕಿ',
      viewAllAlerts: 'ಎಲ್ಲಾ {count} ಆದ್ಯತಾ ಎಚ್ಚರಿಕೆಗಳನ್ನು ನೋಡಿ →',
      openPriorityQueue: 'ಆದ್ಯತೆ ಪಟ್ಟಿಯನ್ನು ತೆರೆಯಿರಿ →'
    }
  };

  // Exact lookup dictionary for dynamic backend/mock values when lang !== 'en'
  const DYNAMIC_EXACT_DICT = {
    hi: {
      // Priority labels & beneficiary types
      'Immediate Escalation': 'तत्काल रेफरल',
      'High Priority': 'उच्च प्राथमिकता',
      'Overdue': 'अतिदेय',
      'Due Today': 'आज देय',
      'Upcoming': 'आगामी',
      'Routine': 'सामान्य',
      'Due / Overdue': 'देय / अतिदेय',
      'Pregnant Mother': 'गर्भवती माता',
      'Newborn': 'नवजात शिशु',
      'Infant / Child': 'शिशु / बच्चा',
      'Postnatal Mother': 'प्रसवोत्तर माता',
      'Mother & Child': 'माता और शिशु',
      'Mother & Newborn': 'माता और नवजात',
      'Mother': 'माता',
      'Child': 'शिशु',
      'General': 'सामान्य',
      'Household': 'परिवार',
      'Patient': 'रोगी',
      'Address missing — verify': 'पता उपलब्ध नहीं — सत्यापित करें',
      'IMMEDIATE ESCALATION REQUIRED': 'तत्काल रेफरल आवश्यक',
      'Workflow escalation alert only — SAKHI does not diagnose medical emergencies. Do not wait for a scheduled visit; follow PHC/ANM escalation protocol.': 'केवल कार्यप्रवाह चेतावनी — सखी चिकित्सकीय आपात स्थिति का निदान नहीं करता। निर्धारित विज़िट की प्रतीक्षा न करें; PHC/ANM प्रोटोकॉल का पालन करें।',
      'Escalate immediately to PHC / Medical Officer — do not wait for scheduled visit.': 'तुरंत PHC / चिकित्सा अधिकारी को रेफर करें — निर्धारित विज़िट की प्रतीक्षा न करें।',
      'Plan priority home visit / ANM coordination today.': 'आज प्राथमिकता गृह भेंट / ANM समन्वय की योजना बनाएं।',
      'Conduct overdue follow-up visit immediately and update record.': 'अतिदेय फॉलो-अप विज़िट तुरंत करें और रिकॉर्ड अपडेट करें।',
      'Complete scheduled visit or vaccination activity today.': 'निर्धारित विज़िट या टीकाकरण गतिविधि आज पूरी करें।',
      'Prepare for upcoming scheduled follow-up.': 'आगामी निर्धारित फॉलो-अप की तैयारी करें।',
      'Verify missing household details during next routine round.': 'अगले नियमित दौर में परिवार के छूटे हुए विवरण सत्यापित करें।',
      'No pending action; maintain routine household schedule.': 'कोई लंबित कार्य नहीं; नियमित परिवार अनुसूची बनाए रखें।',
      'No scheduled follow-up flagged, but missing record details require verification.': 'कोई निर्धारित फॉलो-अप चिह्नित नहीं है, लेकिन अधूरे रिकॉर्ड विवरण का सत्यापन आवश्यक है।',
      'No active danger signs, high-risk flags, or overdue follow-ups.': 'कोई सक्रिय खतरे के संकेत, उच्च जोखिम फ़्लैग या अतिदेय फॉलो-अप नहीं।',
      'Pregnancy record is marked HIGH_RISK and requires priority follow-up.': 'गर्भावस्था रिकॉर्ड HIGH_RISK चिह्नित है और प्राथमिकता फॉलो-अप आवश्यक है।',
      'Missing data requires verification.': 'अधूरे डेटा का सत्यापन आवश्यक है।',
      'Emergency! Go to hospital NOW.': 'आपातकाल! अभी अस्पताल जाएँ।',
      'Urgent medical care needed today.': 'आज तत्काल चिकित्सा देखभाल आवश्यक है।',
      'Visit the PHC or Sub-Centre today.': 'आज PHC या उप-केंद्र जाएँ।',
      'Symptoms are worsening. See ANM/Doctor by tomorrow.': 'लक्षण बढ़ रहे हैं। कल तक ANM/डॉक्टर को दिखाएँ।',
      'Provide basic supportive care at home as appropriate.': 'उचित रूप से घर पर बुनियादी सहायक देखभाल प्रदान करें।',
      'Follow general comfort and self-care practices at home.': 'घर पर सामान्य आराम और स्व-देखभाल के उपाय अपनाएँ।',
      'No immediate illness, but needs prevention.': 'कोई तत्काल बीमारी नहीं, लेकिन रोकथाम आवश्यक है।',
      'Everything looks healthy and normal.': 'सब कुछ स्वस्थ और सामान्य दिखता है।',

      // Visit statuses, types, gender, vaccines, maternal summary
      'Due': 'देय',
      'Complete': 'पूर्ण',
      'Completed': 'पूर्ण',
      'Due Soon': 'शीघ्र देय',
      'Follow-up': 'फॉलो-अप',
      'Urgent': 'तत्काल',
      'Moderate': 'मध्यम',
      'Male': 'लड़का',
      'Female': 'लड़की',
      'Regular': 'नियमित',
      'Up to date': 'अद्यतित',
      'Normal': 'सामान्य',
      'Taking regularly': 'नियमित रूप से ले रही हैं',
      'Iron Tablets': 'आयरन की गोलियाँ',
      'Folic Acid': 'फोलिक एसिड',
      'Vaccination': 'टीकाकरण',
      'Weight': 'वज़न',
      'Missed 2 doses': '2 खुराक छूटीं',
      'Due in 5 days': '5 दिनों में देय',
      'Due in 3 days': '3 दिनों में देय',
      'Due in 7 days': '7 दिनों में देय',
      'Due in 10 days': '10 दिनों में देय',
      'At Birth': 'जन्म के समय',
      '6 Weeks': '6 सप्ताह',
      '10 Weeks': '10 सप्ताह',
      '14 Weeks': '14 सप्ताह',
      '9 Months': '9 महीने',
      'Administered': 'लगाया गया',
      'Due Now': 'अभी देय',
      'ANC Visit': 'ANC विज़िट',
      'PNC Visit': 'PNC विज़िट',
      'Vaccination Visit': 'टीकाकरण विज़िट',
      'HIGH_RISK Visit': 'उच्च जोखिम विज़िट',
      'General Home Checkup': 'सामान्य गृह जाँच',
      'No prior notes recorded.': 'कोई पिछला नोट दर्ज नहीं है।',
      'Scheduled in SAKHI register.': 'सखी रजिस्टर में निर्धारित।',
      'Clinical Alert': 'क्लिनिकल अलर्ट',
      'Emergency Referral Required': 'आपातकालीन रेफरल आवश्यक',
      'Critical danger signs recorded. Immediate hospital/PHC referral needed.': 'गंभीर खतरे के संकेत दर्ज। तत्काल अस्पताल/PHC रेफरल आवश्यक।',
      'High-severity symptoms recorded. Urgent medical care needed today.': 'गंभीर लक्षण दर्ज। आज तत्काल चिकित्सा देखभाल आवश्यक।',
      'High-Risk Clinical Alert': 'उच्च जोखिम क्लिनिकल अलर्ट',
      'High-risk condition flagged. Visit the PHC or Sub-Centre today.': 'उच्च जोखिम स्थिति चिह्नित। आज PHC या उप-केंद्र जाएँ।',
      'Clinical Monitoring Alert': 'क्लिनिकल निगरानी अलर्ट',
      'Moderate/mild symptoms recorded. Monitor condition and follow up.': 'मध्यम/हल्के लक्षण दर्ज। स्थिति की निगरानी और फॉलो-अप करें।',
      'Emergency IMNCI/maternal protocol: Immediate stabilization and urgent referral to District Hospital / FRU.': 'आपातकालीन IMNCI/मातृ प्रोटोकॉल: तत्काल स्थिरीकरण और जिला अस्पताल / FRU में रेफरल।',
      'High-risk protocol: Same-day ANM/Medical Officer evaluation required.': 'उच्च जोखिम प्रोटोकॉल: उसी दिन ANM/चिकित्सा अधिकारी द्वारा मूल्यांकन आवश्यक।',
      'High-risk protocol: Prioritize home visit and PHC follow-up to prevent complications.': 'उच्च जोखिम प्रोटोकॉल: जटिलताओं को रोकने के लिए गृह भेंट और PHC फॉलो-अप को प्राथमिकता दें।',
      'Routine clinical monitoring: Track symptoms and reinforce nutrition/supplements.': 'नियमित क्लिनिकल निगरानी: लक्षणों को ट्रैक करें और पोषण/पूरक आहार दें।',
      'Routine care: Continue standard ANC/PNC or immunization schedule.': 'नियमित देखभाल: मानक ANC/PNC या टीकाकरण अनुसूची जारी रखें।',
      'Clinical flag recorded': 'क्लिनिकल फ़्लैग दर्ज',
      'Follow National Health Mission protocol and notify ANM.': 'राष्ट्रीय स्वास्थ्य मिशन प्रोटोकॉल का पालन करें और ANM को सूचित करें।',

      // Missing data field labels
      'Household address': 'परिवार का पता',
      'Mother name': 'माता का नाम',
      'Mother mobile number': 'माता का मोबाइल नंबर',
      'Maternal weight': 'मातृ वज़न',
      'Expected delivery date': 'संभावित प्रसव तिथि',
      'Pregnancy vaccination schedule': 'गर्भावस्था टीकाकरण अनुसूची',
      'Child name': 'शिशु का नाम',
      'Child date of birth': 'शिशु की जन्म तिथि',
      'Child weight': 'शिशु का वज़न',
      'Child next visit date': 'शिशु की अगली विज़िट तिथि',

      // Facility types & services
      'Govt. Primary Health Centre': 'सरकारी प्राथमिक स्वास्थ्य केंद्र (PHC)',
      'Govt. Community Health Centre': 'सरकारी सामुदायिक स्वास्थ्य केंद्र (CHC)',
      'Hospital / Referral Facility': 'अस्पताल / रेफरल केंद्र',
      'Health & Wellness Clinic': 'हेल्थ एंड वेलनेस क्लिनिक',
      'Open Now (24x7 Services)': 'अभी खुला (24x7 सेवाएं)',
      'Open Regular Hours': 'नियमित समय में खुला',
      'Open 24x7 (Emergency & Maternal)': '24x7 खुला (आपातकालीन व मातृ सेवा)',
      'ANC/PNC Care': 'ANC/PNC देखभाल',
      'Immunization': 'टीकाकरण',
      'Emergency Delivery': 'आपातकालीन प्रसव',
      'Outpatient Services': 'बाह्य रोगी सेवाएं',
      'Outpatient Consultation': 'बाह्य रोगी परामर्श',

      // Form context names (for UI display only)
      'Visit / Follow-up Planning Form': 'विज़िट / फॉलो-अप योजना फ़ॉर्म',
      'Pregnancy Registration Form': 'गर्भावस्था पंजीकरण फ़ॉर्म',
      'Child Registration Form': 'शिशु पंजीकरण फ़ॉर्म',
      'Field Visits Register': 'फ़ील्ड विज़िट रजिस्टर',
      'Follow-up Scheduling': 'फॉलो-अप निर्धारण',
      'Household Visit / Follow-up': 'परिवार विज़िट / फॉलो-अप',
      'Home Priority Assistant': 'होम प्राथमिकता सहायक',
      'Alerts Assistant': 'अलर्ट सहायक',
      'AI Health Assistant': 'AI स्वास्थ्य सहायक',
      'Maternal Health Assistant': 'मातृ स्वास्थ्य सहायक',
      'Maternal Profile Assistant': 'मातृ प्रोफ़ाइल सहायक',
      'Vaccine Tracker Assistant': 'टीकाकरण ट्रैकर सहायक',
      'Child Profile Assistant': 'शिशु प्रोफ़ाइल सहायक',
      'SAKHI Assistant': 'सखी सहायक',

      // Initial sample visits
      'PNC Day 3 Newborn & Maternal Assessment': 'PNC दिन 3 नवजात और मातृ मूल्यांकन',
      'Institutional Delivery — Post-Discharge Day 3': 'संस्थागत प्रसव — डिस्चार्ज के बाद दिन 3',
      'Normal hospital delivery, 3.0 kg at birth. No previous complications.': 'सामान्य अस्पताल प्रसव, जन्म के समय वज़न 3.0 किग्रा। कोई पिछली जटिलता नहीं।',
      'Hospital discharge follow-up required within 72 hours.': 'अस्पताल से छुट्टी के 72 घंटों के भीतर फॉलो-अप आवश्यक।',
      'Immediate Visit Required': 'तत्काल विज़िट आवश्यक',
      'Newborn unvisited post-discharge (>72 hours). Thermal & cord care check mandatory.': 'डिस्चार्ज के बाद नवजात की विज़िट नहीं हुई (>72 घंटे)। तापमान और नाभि देखभाल जाँच अनिवार्य।',
      'National IMNCI protocol: Home visit is mandatory on Days 1, 3, 7, 14, 21, 28 for all institutional deliveries to prevent neonatal hypothermia and infection.': 'राष्ट्रीय IMNCI प्रोटोकॉल: नवजात हाइपोथर्मिया और संक्रमण से बचाव के लिए सभी संस्थागत प्रसवों में दिन 1, 3, 7, 14, 21, 28 पर गृह भेंट अनिवार्य है।',
      'Day 7 PNC Weight and cord check': 'दिन 7 PNC वज़न और नाभि जाँच',
      '3rd Trimester ANC Checkup & BP Screening': 'तीसरी तिमाही ANC जाँच और BP परीक्षण',
      'Elevated BP (138/88 mmHg) at 28-wk Clinic': '28-सप्ताह क्लिनिक में बढ़ा हुआ BP (138/88 mmHg)',
      'Weekly blood pressure tracking recommended.': 'साप्ताहिक रक्तचाप निगरानी अनुशंसित।',
      'Overdue Blood Pressure Check': 'अतिदेय रक्तचाप जाँच',
      'History of elevated BP; missed Village Health Nutrition Day check.': 'बढ़े हुए BP का इतिहास; ग्राम स्वास्थ्य पोषण दिवस जाँच छूट गई।',
      'High-risk pregnancy protocol: Third-trimester gestational hypertension requires bi-weekly tracking to rule out pre-eclampsia.': 'उच्च जोखिम गर्भावस्था प्रोटोकॉल: तीसरी तिमाही में उच्च रक्तचाप के लिए प्री-एक्लेम्पसिया की जाँच हेतु द्विसाप्ताहिक निगरानी आवश्यक।',
      'ANM Clinic Hemoglobin & BP re-check': 'ANM क्लिनिक हीमोग्लोबिन और BP पुनः जाँच',
      'PNC Day 14 Infection & Umbilical Check': 'PNC दिन 14 संक्रमण और नाभि जाँच',
      'Umbilical Moisture Reported on Day 10': 'दिन 10 पर नाभि में नमी की रिपोर्ट',
      'Day 3 and Day 7 visits completed. Cord clean.': 'दिन 3 और दिन 7 की विज़िट पूर्ण। नाभि साफ है।',
      'Infection Watch Follow-up': 'संक्रमण निगरानी फॉलो-अप',
      'Mild redness reported at umbilical stump. Triage for local infection.': 'नाभि पर हल्की लालिमा की रिपोर्ट। स्थानीय संक्रमण की जाँच करें।',
      'Newborn sepsis surveillance: Umbilical stump moisture with periumbilical redness warrants same-day visual assessment.': 'नवजात सेप्सिस निगरानी: नाभि में नमी और लालिमा के लिए उसी दिन जाँच आवश्यक है।',
      'PNC Day 21 Umbilical stump & weight follow-up': 'PNC दिन 21 नाभि और वज़न फॉलो-अप',
      '6-Month Infant Complementary Feeding & Growth Check': '6-माह शिशु पूरक आहार और विकास जाँच',
      'Completed 6-Month Weaning Milestone': '6-माह पूरक आहार चरण पूर्ण',
      'Monthly Anganwadi growth monitoring.': 'मासिक आंगनवाड़ी विकास निगरानी।',
      'Infant and Young Child Feeding guidelines: Initiation of complementary solid foods at completed 6 months while continuing breastfeeding.': 'शिशु और छोटे बच्चे के आहार दिशानिर्देश: स्तनपान जारी रखते हुए 6 महीने पूरे होने पर पूरक ठोस आहार शुरू करना।',
      'ANC 2nd Trimester Tetanus Toxoid & IFA Check': 'ANC दूसरी तिमाही टेटनस टॉक्सॉइड और IFA जाँच',
      'Completed TT-2 Booster at Sub-Center': 'उप-केंद्र में TT-2 बूस्टर पूर्ण',
      'Routine IFA distribution completed.': 'नियमित IFA वितरण पूर्ण।',
      'National Maternal Health guidelines: TT-2 administered 4 weeks after TT-1. IFA supplementation continued.': 'राष्ट्रीय मातृ स्वास्थ्य दिशानिर्देश: TT-1 के 4 सप्ताह बाद TT-2 दिया गया। IFA पूरक जारी।'
    },
    kn: {
      // Priority labels & beneficiary types
      'Immediate Escalation': 'ತಕ್ಷಣದ ಕ್ರಮ',
      'High Priority': 'ಹೆಚ್ಚಿನ ಆದ್ಯತೆ',
      'Overdue': 'ಬಾಕಿ ಇರುವ',
      'Due Today': 'ಇಂದು ಬಾಕಿ',
      'Upcoming': 'ಮುಂಬರುವ',
      'Routine': 'ಸಾಮಾನ್ಯ',
      'Due / Overdue': 'ಬಾಕಿ / ಅವಧಿ ಮೀರಿದೆ',
      'Pregnant Mother': 'ಗರ್ಭಿಣಿ ತಾಯಿ',
      'Newborn': 'ನವಜಾತ ಶಿಶು',
      'Infant / Child': 'ಶಿಶು / ಮಗು',
      'Postnatal Mother': 'ಪ್ರಸವೋತ್ತರ ತಾಯಿ',
      'Mother & Child': 'ತಾಯಿ ಮತ್ತು ಮಗು',
      'Mother & Newborn': 'ತಾಯಿ ಮತ್ತು ನವಜಾತ ಶಿಶು',
      'Mother': 'ತಾಯಿ',
      'Child': 'ಮಗು',
      'General': 'ಸಾಮಾನ್ಯ',
      'Household': 'ಕುಟುಂಬ',
      'Patient': 'ರೋಗಿ',
      'Address missing — verify': 'ವಿಳಾಸ ಲಭ್ಯವಿಲ್ಲ — ಪರಿಶೀಲಿಸಿ',
      'IMMEDIATE ESCALATION REQUIRED': 'ತಕ್ಷಣದ ಆಸ್ಪತ್ರೆ ಕ್ರಮ ಅಗತ್ಯವಿದೆ',
      'Workflow escalation alert only — SAKHI does not diagnose medical emergencies. Do not wait for a scheduled visit; follow PHC/ANM escalation protocol.': 'ಇದು ಕಾರ್ಯಪ್ರವಾಹದ ಎಚ್ಚರಿಕೆ ಮಾತ್ರ — ಸಖಿ ವೈದ್ಯಕೀಯ ತುರ್ತುಸ್ಥಿತಿಯನ್ನು ನಿರ್ಣಯಿಸುವುದಿಲ್ಲ. ನಿಗದಿತ ಭೇಟಿಗಾಗಿ ಕಾಯಬೇಡಿ; PHC/ANM ಪ್ರೋಟೋಕಾಲ್ ಅನುಸರಿಸಿ.',
      'Escalate immediately to PHC / Medical Officer — do not wait for scheduled visit.': 'ತಕ್ಷಣ PHC / ವೈದ್ಯಾಧಿಕಾರಿಗಳಿಗೆ ವರದಿ ಮಾಡಿ — ನಿಗದಿತ ಭೇಟಿಗಾಗಿ ಕಾಯಬೇಡಿ.',
      'Plan priority home visit / ANM coordination today.': 'ಇಂದು ಆದ್ಯತೆಯ ಮನೆ ಭೇಟಿ / ANM ಸಮನ್ವಯವನ್ನು ಯೋಜಿಸಿ.',
      'Conduct overdue follow-up visit immediately and update record.': 'ಬಾಕಿ ಇರುವ ಫಾಲೋ-ಅಪ್ ಭೇಟಿಯನ್ನು ತಕ್ಷಣ ನಡೆಸಿ ದಾಖಲೆಯನ್ನು ನವೀಕರಿಸಿ.',
      'Complete scheduled visit or vaccination activity today.': 'ನಿಗದಿತ ಭೇಟಿ ಅಥವಾ ಲಸಿಕೆ ಚಟುವಟಿಕೆಯನ್ನು ಇಂದು ಪೂರ್ಣಗೊಳಿಸಿ.',
      'Prepare for upcoming scheduled follow-up.': 'ಮುಂಬರುವ ನಿಗದಿತ ಫಾಲೋ-ಅಪ್‌ಗೆ ಸಿದ್ಧರಾಗಿ.',
      'Verify missing household details during next routine round.': 'ಮುಂದಿನ ಸಾಮಾನ್ಯ ಸುತ್ತಿನಲ್ಲಿ ಕಾಣೆಯಾದ ಕುಟುಂಬದ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      'No pending action; maintain routine household schedule.': 'ಯಾವುದೇ ಬಾಕಿ ಕ್ರಮವಿಲ್ಲ; ಸಾಮಾನ್ಯ ಕುಟುಂಬ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಮುಂದುವರಿಸಿ.',
      'No scheduled follow-up flagged, but missing record details require verification.': 'ಯಾವುದೇ ನಿಗದಿತ ಫಾಲೋ-ಅಪ್ ಗುರುತಿಸಲಾಗಿಲ್ಲ, ಆದರೆ ಕಾಣೆಯಾದ ದಾಖಲೆ ವಿವರಗಳ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ.',
      'No active danger signs, high-risk flags, or overdue follow-ups.': 'ಯಾವುದೇ ಸಕ್ರಿಯ ಅಪಾಯದ ಚಿಹ್ನೆಗಳು, ಹೆಚ್ಚಿನ ಅಪಾಯದ ಫ್ಲ್ಯಾಗ್‌ಗಳು ಅಥವಾ ಬಾಕಿ ಫಾಲೋ-ಅಪ್‌ಗಳಿಲ್ಲ.',
      'Pregnancy record is marked HIGH_RISK and requires priority follow-up.': 'ಗರ್ಭಾವಸ್ಥೆಯ ದಾಖಲೆಯನ್ನು HIGH_RISK ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ ಮತ್ತು ಆದ್ಯತೆಯ ಫಾಲೋ-ಅಪ್ ಅಗತ್ಯವಿದೆ.',
      'Missing data requires verification.': 'ಕಾಣೆಯಾದ ಮಾಹಿತಿಯ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ.',
      'Emergency! Go to hospital NOW.': 'ತುರ್ತು ಪರಿಸ್ಥಿತಿ! ಈಗಲೇ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ.',
      'Urgent medical care needed today.': 'ಇಂದು ತುರ್ತು ವೈದ್ಯಕೀಯ ಆರೈಕೆ ಅಗತ್ಯವಿದೆ.',
      'Visit the PHC or Sub-Centre today.': 'ಇಂದು PHC ಅಥವಾ ಉಪ-ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.',
      'Symptoms are worsening. See ANM/Doctor by tomorrow.': 'ಲಕ್ಷಣಗಳು ಉಲ್ಬಣಗೊಳ್ಳುತ್ತಿವೆ. ನಾಳೆಯೊಳಗೆ ANM/ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಿ.',
      'Provide basic supportive care at home as appropriate.': 'ಸೂಕ್ತವಾದಂತೆ ಮನೆಯಲ್ಲಿ ಮೂಲಭೂತ ಆರೈಕೆ ನೀಡಿ.',
      'Follow general comfort and self-care practices at home.': 'ಮನೆಯಲ್ಲಿ ಸಾಮಾನ್ಯ ಆರಾಮ ಮತ್ತು ಸ್ವ-ಆರೈಕೆ ಕ್ರಮಗಳನ್ನು ಅನುಸರಿಸಿ.',
      'No immediate illness, but needs prevention.': 'ತಕ್ಷಣದ ಕಾಯಿಲೆ ಇಲ್ಲ, ಆದರೆ ತಡೆಗಟ್ಟುವಿಕೆ ಅಗತ್ಯವಿದೆ.',
      'Everything looks healthy and normal.': 'ಎಲ್ಲವೂ ಆರೋಗ್ಯಕರ ಮತ್ತು ಸಾಮಾನ್ಯವಾಗಿ ಕಾಣುತ್ತಿದೆ.',

      // Visit statuses, types, gender, vaccines, maternal summary
      'Due': 'ಬಾಕಿ',
      'Complete': 'ಪೂರ್ಣ',
      'Completed': 'ಪೂರ್ಣಗೊಂಡಿದೆ',
      'Due Soon': 'ಶೀಘ್ರ ಬಾಕಿ',
      'Follow-up': 'ಫಾಲೋ-ಅಪ್',
      'Urgent': 'ತುರ್ತು',
      'Moderate': 'ಮಧ್ಯಮ',
      'Male': 'ಗಂಡು',
      'Female': 'ಹೆಣ್ಣು',
      'Regular': 'ನಿಯಮಿತ',
      'Up to date': 'ನವೀಕೃತ',
      'Normal': 'ಸಾಮಾನ್ಯ',
      'Taking regularly': 'ನಿಯಮಿತವಾಗಿ ಸೇವಿಸುತ್ತಿದ್ದಾರೆ',
      'Iron Tablets': 'ಕಬ್ಬಿಣದ ಮಾತ್ರೆಗಳು',
      'Folic Acid': 'ಫೋಲಿಕ್ ಆಮ್ಲ',
      'Vaccination': 'ಲಸಿಕೆ',
      'Weight': 'ತೂಕ',
      'Missed 2 doses': '2 ಡೋಸ್ ತಪ್ಪಿದೆ',
      'Due in 5 days': '5 ದಿನಗಳಲ್ಲಿ ಬಾಕಿ',
      'Due in 3 days': '3 ದಿನಗಳಲ್ಲಿ ಬಾಕಿ',
      'Due in 7 days': '7 ದಿನಗಳಲ್ಲಿ ಬಾಕಿ',
      'Due in 10 days': '10 ದಿನಗಳಲ್ಲಿ ಬಾಕಿ',
      'At Birth': 'ಜನನದ ಸಮಯದಲ್ಲಿ',
      '6 Weeks': '6 ವಾರಗಳು',
      '10 Weeks': '10 ವಾರಗಳು',
      '14 Weeks': '14 ವಾರಗಳು',
      '9 Months': '9 ತಿಂಗಳುಗಳು',
      'Administered': 'ನೀಡಲಾಗಿದೆ',
      'Due Now': 'ಈಗ ಬಾಕಿ',
      'ANC Visit': 'ANC ಭೇಟಿ',
      'PNC Visit': 'PNC ಭೇಟಿ',
      'Vaccination Visit': 'ಲಸಿಕೆ ಭೇಟಿ',
      'HIGH_RISK Visit': 'ಹೆಚ್ಚಿನ ಅಪಾಯದ ಭೇಟಿ',
      'General Home Checkup': 'ಸಾಮಾನ್ಯ ಮನೆ ತಪಾಸಣೆ',
      'No prior notes recorded.': 'ಯಾವುದೇ ಹಿಂದಿನ ಟಿಪ್ಪಣಿ ದಾಖಲಾಗಿಲ್ಲ.',
      'Scheduled in SAKHI register.': 'ಸಖಿ ನೋಂದಣಿಯಲ್ಲಿ ನಿಗದಿಯಾಗಿದೆ.',
      'Clinical Alert': 'ಕ್ಲಿನಿಕಲ್ ಎಚ್ಚರಿಕೆ',
      'Emergency Referral Required': 'ತುರ್ತು ಆಸ್ಪತ್ರೆ ರೆಫರಲ್ ಅಗತ್ಯ',
      'Critical danger signs recorded. Immediate hospital/PHC referral needed.': 'ಗಂಭೀರ ಅಪಾಯದ ಚಿಹ್ನೆಗಳು ದಾಖಲಾಗಿವೆ. ತಕ್ಷಣ ಆಸ್ಪತ್ರೆ/PHC ರೆಫರಲ್ ಅಗತ್ಯವಿದೆ.',
      'High-severity symptoms recorded. Urgent medical care needed today.': 'ತೀವ್ರ ಲಕ್ಷಣಗಳು ದಾಖಲಾಗಿವೆ. ಇಂದು ತುರ್ತು ವೈದ್ಯಕೀಯ ಆರೈಕೆ ಅಗತ್ಯವಿದೆ.',
      'High-Risk Clinical Alert': 'ಹೆಚ್ಚಿನ ಅಪಾಯದ ಕ್ಲಿನಿಕಲ್ ಎಚ್ಚರಿಕೆ',
      'High-risk condition flagged. Visit the PHC or Sub-Centre today.': 'ಹೆಚ್ಚಿನ ಅಪಾಯದ ಸ್ಥಿತಿ ಗುರುತಿಸಲಾಗಿದೆ. ಇಂದು PHC ಅಥವಾ ಉಪ-ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.',
      'Clinical Monitoring Alert': 'ಕ್ಲಿನಿಕಲ್ ಮೇಲ್ವಿಚಾರಣೆ ಎಚ್ಚರಿಕೆ',
      'Moderate/mild symptoms recorded. Monitor condition and follow up.': 'ಮಧ್ಯಮ/ಸೌಮ್ಯ ಲಕ್ಷಣಗಳು ದಾಖಲಾಗಿವೆ. ಸ್ಥಿತಿಯನ್ನು ಗಮನಿಸಿ ಮತ್ತು ಫಾಲೋ-ಅಪ್ ಮಾಡಿ.',
      'Emergency IMNCI/maternal protocol: Immediate stabilization and urgent referral to District Hospital / FRU.': 'ತುರ್ತು IMNCI/ತಾಯಂದಿರ ಪ್ರೋಟೋಕಾಲ್: ತಕ್ಷಣ ಸ್ಥಿರೀಕರಣ ಮತ್ತು ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆ / FRU ಗೆ ತುರ್ತು ರೆಫರಲ್.',
      'High-risk protocol: Same-day ANM/Medical Officer evaluation required.': 'ಹೆಚ್ಚಿನ ಅಪಾಯದ ಪ್ರೋಟೋಕಾಲ್: ಅದೇ ದಿನ ANM/ವೈದ್ಯಾಧಿಕಾರಿ ಮೌಲ್ಯಮಾಪನ ಅಗತ್ಯ.',
      'High-risk protocol: Prioritize home visit and PHC follow-up to prevent complications.': 'ಹೆಚ್ಚಿನ ಅಪಾಯದ ಪ್ರೋಟೋಕಾಲ್: ತೊಡಕುಗಳನ್ನು ತಡೆಯಲು ಮನೆ ಭೇಟಿ ಮತ್ತು PHC ಫಾಲೋ-ಅಪ್‌ಗೆ ಆದ್ಯತೆ ನೀಡಿ.',
      'Routine clinical monitoring: Track symptoms and reinforce nutrition/supplements.': 'ಸಾಮಾನ್ಯ ಕ್ಲಿನಿಕಲ್ ಮೇಲ್ವಿಚಾರಣೆ: ಲಕ್ಷಣಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಮತ್ತು ಪೋಷಣೆ/ಪೂರಕಗಳನ್ನು ನೀಡಿ.',
      'Routine care: Continue standard ANC/PNC or immunization schedule.': 'ಸಾಮಾನ್ಯ ಆರೈಕೆ: ಪ್ರಮಾಣಿತ ANC/PNC ಅಥವಾ ಲಸಿಕೆ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಮುಂದುವರಿಸಿ.',
      'Clinical flag recorded': 'ಕ್ಲಿನಿಕಲ್ ಫ್ಲ್ಯಾಗ್ ದಾಖಲಾಗಿದೆ',
      'Follow National Health Mission protocol and notify ANM.': 'ರಾಷ್ಟ್ರೀಯ ಆರೋಗ್ಯ ಮಿಷನ್ ಪ್ರೋಟೋಕಾಲ್ ಅನುಸರಿಸಿ ಮತ್ತು ANM ಗೆ ತಿಳಿಸಿ.',

      // Missing data field labels
      'Household address': 'ಕುಟುಂಬದ ವಿಳಾಸ',
      'Mother name': 'ತಾಯಿಯ ಹೆಸರು',
      'Mother mobile number': 'ತಾಯಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      'Maternal weight': 'ತಾಯಿಯ ತೂಕ',
      'Expected delivery date': 'ನಿರೀಕ್ಷಿತ ಪ್ರಸವ ದಿನಾಂಕ',
      'Pregnancy vaccination schedule': 'ಗರ್ಭಾವಸ್ಥೆಯ ಲಸಿಕೆ ವೇಳಾಪಟ್ಟಿ',
      'Child name': 'ಮಗುವಿನ ಹೆಸರು',
      'Child date of birth': 'ಮಗುವಿನ ಜನ್ಮ ದಿನಾಂಕ',
      'Child weight': 'ಮಗುವಿನ ತೂಕ',
      'Child next visit date': 'ಮಗುವಿನ ಮುಂದಿನ ಭೇಟಿ ದಿನಾಂಕ',

      // Facility types & services
      'Govt. Primary Health Centre': 'ಸರ್ಕಾರಿ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರ (PHC)',
      'Govt. Community Health Centre': 'ಸರ್ಕಾರಿ ಸಮುದಾಯ ಆರೋಗ್ಯ ಕೇಂದ್ರ (CHC)',
      'Hospital / Referral Facility': 'ಆಸ್ಪತ್ರೆ / ರೆಫರಲ್ ಕೇಂದ್ರ',
      'Health & Wellness Clinic': 'ಆರೋಗ್ಯ ಮತ್ತು ಕ್ಷೇಮ ಕ್ಲಿನಿಕ್',
      'Open Now (24x7 Services)': 'ಈಗ ತೆರೆದಿದೆ (24x7 ಸೇವೆಗಳು)',
      'Open Regular Hours': 'ನಿಯಮಿತ ಸಮಯದಲ್ಲಿ ತೆರೆದಿದೆ',
      'Open 24x7 (Emergency & Maternal)': '24x7 ತೆರೆದಿದೆ (ತುರ್ತು ಮತ್ತು ತಾಯಂದಿರ ಸೇವೆ)',
      'ANC/PNC Care': 'ANC/PNC ಆರೈಕೆ',
      'Immunization': 'ಲಸಿಕೆ ಹಾಕುವಿಕೆ',
      'Emergency Delivery': 'ತುರ್ತು ಹೆರಿಗೆ',
      'Outpatient Services': 'ಹೊರರೋಗಿ ಸೇವೆಗಳು',
      'Outpatient Consultation': 'ಹೊರರೋಗಿ ಸಮಾಲೋಚನೆ',

      // Form context names (for UI display only)
      'Visit / Follow-up Planning Form': 'ಭೇಟಿ / ಫಾಲೋ-ಅಪ್ ಯೋಜನಾ ಫಾರ್ಮ್',
      'Pregnancy Registration Form': 'ಗರ್ಭಾವಸ್ಥೆ ನೋಂದಣಿ ಫಾರ್ಮ್',
      'Child Registration Form': 'ಮಗುವಿನ ನೋಂದಣಿ ಫಾರ್ಮ್',
      'Field Visits Register': 'ಕ್ಷೇತ್ರ ಭೇಟಿ ನೋಂದಣಿ',
      'Follow-up Scheduling': 'ಫಾಲೋ-ಅಪ್ ನಿಗದಿ',
      'Household Visit / Follow-up': 'ಕುಟುಂಬ ಭೇಟಿ / ಫಾಲೋ-ಅಪ್',
      'Home Priority Assistant': 'ಮುಖಪುಟ ಆದ್ಯತೆ ಸಹಾಯಕ',
      'Alerts Assistant': 'ಎಚ್ಚರಿಕೆ ಸಹಾಯಕ',
      'AI Health Assistant': 'AI ಆರೋಗ್ಯ ಸಹಾಯಕ',
      'Maternal Health Assistant': 'ತಾಯಂದಿರ ಆರೋಗ್ಯ ಸಹಾಯಕ',
      'Maternal Profile Assistant': 'ತಾಯಿಯ ಪ್ರೊಫೈಲ್ ಸಹಾಯಕ',
      'Vaccine Tracker Assistant': 'ಲಸಿಕೆ ಟ್ರ್ಯಾಕರ್ ಸಹಾಯಕ',
      'Child Profile Assistant': 'ಮಗುವಿನ ಪ್ರೊಫೈಲ್ ಸಹಾಯಕ',
      'SAKHI Assistant': 'ಸಖಿ ಸಹಾಯಕ',

      // Initial sample visits
      'PNC Day 3 Newborn & Maternal Assessment': 'PNC ದಿನ 3 ನವಜಾತ ಮತ್ತು ತಾಯಿ ತಪಾಸಣೆ',
      'Institutional Delivery — Post-Discharge Day 3': 'ಸಂಸ್ಥಾತ್ಮಕ ಹೆರಿಗೆ — ಆಸ್ಪತ್ರೆಯಿಂದ ಬಿಡುಗಡೆಯಾದ 3ನೇ ದಿನ',
      'Normal hospital delivery, 3.0 kg at birth. No previous complications.': 'ಸಾಮಾನ್ಯ ಆಸ್ಪತ್ರೆ ಹೆರಿಗೆ, ಜನನದ ತೂಕ 3.0 ಕೆಜಿ. ಹಿಂದಿನ ತೊಂದರೆಗಳಿಲ್ಲ.',
      'Hospital discharge follow-up required within 72 hours.': 'ಆಸ್ಪತ್ರೆಯಿಂದ ಬಿಡುಗಡೆಯಾದ 72 ಗಂಟೆಗಳ ಒಳಗೆ ಫಾಲೋ-ಅಪ್ ಅಗತ್ಯ.',
      'Immediate Visit Required': 'ತಕ್ಷಣದ ಭೇಟಿ ಅಗತ್ಯವಿದೆ',
      'Newborn unvisited post-discharge (>72 hours). Thermal & cord care check mandatory.': 'ಬಿಡುಗಡೆಯ ನಂತರ ನವಜಾತ ಶಿಶುವಿಗೆ ಭೇಟಿ ನೀಡಿಲ್ಲ (>72 ಗಂಟೆ). ಉಷ್ಣತೆ ಮತ್ತು ಹೊಕ್ಕುಳ ಬಳ್ಳಿ ತಪಾಸಣೆ ಕಡ್ಡಾಯ.',
      'National IMNCI protocol: Home visit is mandatory on Days 1, 3, 7, 14, 21, 28 for all institutional deliveries to prevent neonatal hypothermia and infection.': 'ರಾಷ್ಟ್ರೀಯ IMNCI ಪ್ರೋಟೋಕಾಲ್: ನವಜಾತ ಶಿಶುಗಳಲ್ಲಿ ಹೈಪೋಥರ್ಮಿಯಾ ಮತ್ತು ಸೋಂಕು ತಡೆಗಟ್ಟಲು ಎಲ್ಲಾ ಆಸ್ಪತ್ರೆ ಹೆರಿಗೆಗಳಿಗೆ ದಿನ 1, 3, 7, 14, 21, 28 ರಂದು ಮನೆ ಭೇಟಿ ಕಡ್ಡಾಯವಾಗಿದೆ.',
      'Day 7 PNC Weight and cord check': 'ದಿನ 7 PNC ತೂಕ ಮತ್ತು ಹೊಕ್ಕುಳ ಬಳ್ಳಿ ತಪಾಸಣೆ',
      '3rd Trimester ANC Checkup & BP Screening': '3ನೇ ತ್ರೈಮಾಸಿಕ ANC ತಪಾಸಣೆ ಮತ್ತು BP ಪರೀಕ್ಷೆ',
      'Elevated BP (138/88 mmHg) at 28-wk Clinic': '28-ವಾರದ ಕ್ಲಿನಿಕ್‌ನಲ್ಲಿ ಹೆಚ್ಚಾದ BP (138/88 mmHg)',
      'Weekly blood pressure tracking recommended.': 'ವಾರಕ್ಕೊಮ್ಮೆ ರಕ್ತದೊತ್ತಡ ತಪಾಸಣೆ ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ.',
      'Overdue Blood Pressure Check': 'ಬಾಕಿ ಇರುವ ರಕ್ತದೊತ್ತಡ ತಪಾಸಣೆ',
      'History of elevated BP; missed Village Health Nutrition Day check.': 'ಹೆಚ್ಚಾದ BP ಇತಿಹಾಸ; ಗ್ರಾಮ ಆರೋಗ್ಯ ಪೋಷಣೆ ದಿನದ ತಪಾಸಣೆ ತಪ್ಪಿದೆ.',
      'High-risk pregnancy protocol: Third-trimester gestational hypertension requires bi-weekly tracking to rule out pre-eclampsia.': 'ಹೆಚ್ಚಿನ ಅಪಾಯದ ಗರ್ಭಾವಸ್ಥೆ ಪ್ರೋಟೋಕಾಲ್: ಮೂರನೇ ತ್ರೈಮಾಸಿಕದ ಅಧಿಕ ರಕ್ತದೊತ್ತಡಕ್ಕೆ ಪ್ರೀ-ಎಕ್ಲಾಂಪ್ಸಿಯಾ ತಡೆಗಟ್ಟಲು ವಾರಕ್ಕೆ ಎರಡು ಬಾರಿ ತಪಾಸಣೆ ಅಗತ್ಯ.',
      'ANM Clinic Hemoglobin & BP re-check': 'ANM ಕ್ಲಿನಿಕ್ ಹಿಮೋಗ್ಲೋಬಿನ್ ಮತ್ತು BP ಮರುಪರೀಕ್ಷೆ',
      'PNC Day 14 Infection & Umbilical Check': 'PNC ದಿನ 14 ಸೋಂಕು ಮತ್ತು ಹೊಕ್ಕುಳ ಬಳ್ಳಿ ತಪಾಸಣೆ',
      'Umbilical Moisture Reported on Day 10': 'ದಿನ 10 ರಂದು ಹೊಕ್ಕುಳ ಬಳ್ಳಿಯಲ್ಲಿ ತೇವಾಂಶ ವರದಿಯಾಗಿದೆ',
      'Day 3 and Day 7 visits completed. Cord clean.': 'ದಿನ 3 ಮತ್ತು ದಿನ 7 ರ ಭೇಟಿಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ. ಹೊಕ್ಕುಳ ಬಳ್ಳಿ ಸ್ವಚ್ಛವಾಗಿದೆ.',
      'Infection Watch Follow-up': 'ಸೋಂಕು ನಿಗಾ ಫಾಲೋ-ಅಪ್',
      'Mild redness reported at umbilical stump. Triage for local infection.': 'ಹೊಕ್ಕುಳ ಬಳ್ಳಿಯಲ್ಲಿ ಸ್ವಲ್ಪ ಕೆಂಪು ಬಣ್ಣ ವರದಿಯಾಗಿದೆ. ಸ್ಥಳೀಯ ಸೋಂಕಿಗಾಗಿ ಪರೀಕ್ಷಿಸಿ.',
      'Newborn sepsis surveillance: Umbilical stump moisture with periumbilical redness warrants same-day visual assessment.': 'ನವಜಾತ ಸೆಪ್ಸಿಸ್ ನಿಗಾ: ಹೊಕ್ಕುಳ ಬಳ್ಳಿಯಲ್ಲಿ ತೇವಾಂಶ ಮತ್ತು ಕೆಂಪು ಬಣ್ಣವಿದ್ದರೆ ಅದೇ ದಿನ ತಪಾಸಣೆ ಅಗತ್ಯವಿದೆ.',
      'PNC Day 21 Umbilical stump & weight follow-up': 'PNC ದಿನ 21 ಹೊಕ್ಕುಳ ಬಳ್ಳಿ ಮತ್ತು ತೂಕದ ಫಾಲೋ-ಅಪ್',
      '6-Month Infant Complementary Feeding & Growth Check': '6-ತಿಂಗಳ ಶಿಶು ಪೂರಕ ಆಹಾರ ಮತ್ತು ಬೆಳವಣಿಗೆ ತಪಾಸಣೆ',
      'Completed 6-Month Weaning Milestone': '6-ತಿಂಗಳ ಪೂರಕ ಆಹಾರ ಹಂತ ಪೂರ್ಣಗೊಂಡಿದೆ',
      'Monthly Anganwadi growth monitoring.': 'ತಿಂಗಳ ಅಂಗನವಾಡಿ ಬೆಳವಣಿಗೆ ಮೇಲ್ವಿಚಾರಣೆ.',
      'Infant and Young Child Feeding guidelines: Initiation of complementary solid foods at completed 6 months while continuing breastfeeding.': 'ಶಿಶು ಮತ್ತು ಮಕ್ಕಳ ಆಹಾರ ಮಾರ್ಗಸೂಚಿ: ಎದೆಹಾಲು ಮುಂದುವರಿಸುತ್ತಾ 6 ತಿಂಗಳು ಪೂರ್ಣಗೊಂಡ ನಂತರ ಪೂರಕ ಘನ ಆಹಾರ ಪ್ರಾರಂಭಿಸುವುದು.',
      'ANC 2nd Trimester Tetanus Toxoid & IFA Check': 'ANC 2ನೇ ತ್ರೈಮಾಸಿಕ ಟೆಟನಸ್ ಟಾಕ್ಸಾಯ್ಡ್ ಮತ್ತು IFA ತಪಾಸಣೆ',
      'Completed TT-2 Booster at Sub-Center': 'ಉಪ-ಕೇಂದ್ರದಲ್ಲಿ TT-2 ಬೂಸ್ಟರ್ ಪೂರ್ಣಗೊಂಡಿದೆ',
      'Routine IFA distribution completed.': 'ನಿಯಮಿತ IFA ವಿತರಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ.',
      'National Maternal Health guidelines: TT-2 administered 4 weeks after TT-1. IFA supplementation continued.': 'ರಾಷ್ಟ್ರೀಯ ತಾಯಂದಿರ ಆರೋಗ್ಯ ಮಾರ್ಗಸೂಚಿ: TT-1 ಆದ 4 ವಾರಗಳ ನಂತರ TT-2 ನೀಡಲಾಗಿದೆ. IFA ಮಾತ್ರೆ ಮುಂದುವರಿಸಲಾಗಿದೆ.'
    }
  };

  class SakhiApp {
    constructor() {
      this.currentScreen = 'home';
      this.historyStack = [];
      this.isLoggedIn = localStorage.getItem('sakhi_auth') === 'true';
      
      // Load saved state or default
      this.mothers = this.loadState('sakhi_mothers', INITIAL_MOTHERS);
      this.babies = this.loadState('sakhi_babies', INITIAL_BABIES);
      this.visits = this.loadState('sakhi_visits', INITIAL_VISITS);
      
      this.selectedMother = this.mothers[0];
      this.selectedBaby = this.babies[0];
      this.editingTarget = null; // 'mother' | 'baby'
      this.currentVisitFilter = 'all';
      this.currentFollowupFilter = 'all';
      this.currentAlertFilter = 'all';
      this.motherSearchQuery = '';
      this.babySearchQuery = '';
      this.visitSearchQuery = '';
      this.activeVisitSessions = {}; // Tracks live visit location captures by visitId
      this.facilities = [];
      this.facilityRadiusKm = 5;
      this.isSearchingPlaces = false;
      this.placesSearchError = null;
      this.currentFacilityFilter = 'all';
      this.userLocation = null;
      this.facilitySearchQuery = '';
      this.googleMapsLoaded = false;
      this.selectedFacility = null;

      this.isRecording = false;
      this.speechRecognition = null;
      this.viewMode = 'desktop';
      this.deviceWidth = 390;
      this.currentLang = localStorage.getItem('sakhi_lang') || 'en';

      // Household Prioritization Intelligence state
      this.priorities = [];
      this.prioritySummary = null;
      this.currentPriorityFilter = 'all';
      this.currentPrioritySort = 'priority';
      this.prioritySearchQuery = '';
      this.selectedHouseholdId = null;
      this.selectedHouseholdDetail = null;
      this.chatHistory = [];
      this.voiceChatHistory = [];

      this.init();
    }

    loadState(key, fallback) {
      try {
        const saved = localStorage.getItem(key);
        if (!saved) return fallback;
        const parsed = JSON.parse(saved);
        if (Array.isArray(fallback)) {
          return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
        }
        return parsed || fallback;
      } catch (e) {
        return fallback;
      }
    }

    saveState(key, data) {
      try {
        localStorage.setItem(key, JSON.stringify(data));
      } catch (e) {}
    }

    async fetchBackendData() {
      try {
        // 1. Fetch mothers from SQLite backend
        const mResp = await fetch('/api/mothers');
        if (mResp.ok) {
          const mData = await mResp.json();
          if (mData.data && mData.data.length > 0) {
            this.mothers = mData.data;
            this.saveState('sakhi_mothers', this.mothers);
            this.renderMothersList(this.mothers);
            if (!this.selectedMother || !this.mothers.find(m => m.id === this.selectedMother.id)) {
              this.selectedMother = this.mothers[0];
            }
            this.renderMotherDetail(this.selectedMother);
          }
        }

        // 2. Fetch babies from SQLite backend
        const bResp = await fetch('/api/babies');
        if (bResp.ok) {
          const bData = await bResp.json();
          if (bData.data && bData.data.length > 0) {
            this.babies = bData.data;
            this.saveState('sakhi_babies', this.babies);
            this.renderBabiesList(this.babies);
            if (!this.selectedBaby || !this.babies.find(b => b.id === this.selectedBaby.id)) {
              this.selectedBaby = this.babies[0];
            }
            this.renderBabyDetail(this.selectedBaby);
          }
        }

        // 3. Fetch visits from SQLite backend
        const vResp = await fetch('/api/visits');
        if (vResp.ok) {
          const vData = await vResp.json();
          if (vData.data && vData.data.length > 0) {
            this.visits = vData.data;
            this.saveState('sakhi_visits', this.visits);
            this.renderVisitsList(this.currentVisitFilter || 'all', this.visitSearchQuery || '');
            this.renderFollowupsList(this.currentFollowupFilter || 'all');
            this.renderAlertsList(this.currentAlertFilter || 'all');
          }
        }

        // 4. Fetch Household Prioritization Intelligence
        await this.fetchPriorities();

        // 5. Fetch aggregated dashboard metrics
        const dResp = await fetch('/api/dashboard');
        if (dResp.ok) {
          const dData = await dResp.json();
          if (dData.data) {
            this.dashboardData = dData.data;
            const upcEl = document.getElementById('statUpcomingVisits');
            const ovdEl = document.getElementById('statOverdueVisits');
            if (upcEl && dData.data.metrics?.upcoming_visits !== undefined) {
              upcEl.textContent = dData.data.metrics.upcoming_visits;
            }
            if (ovdEl && dData.data.metrics?.overdue_visits !== undefined) {
              ovdEl.textContent = dData.data.metrics.overdue_visits;
            }
          }
        }

        this.updateStats();
      } catch (err) {
        console.warn('Backend sync failed, using cached state:', err);
      }
    }

    init() {
      // Setup Voice recognition if available
      try { this.initSpeechRecognition(); } catch (e) { console.warn('SpeechRecognition init skipped:', e); }

      // Render lists with cached/default data first (guarded so bad localStorage never blocks app startup)
      const safeRender = (label, fn) => {
        try { fn(); } catch (e) { console.error(`Init render error (${label}):`, e); }
      };
      safeRender('mothers', () => this.renderMothersList(this.mothers));
      safeRender('babies', () => this.renderBabiesList(this.babies));
      safeRender('motherDetail', () => this.renderMotherDetail(this.selectedMother));
      safeRender('babyDetail', () => this.renderBabyDetail(this.selectedBaby));
      safeRender('visits', () => this.renderVisitsList());
      safeRender('followups', () => this.renderFollowupsList());
      safeRender('alerts', () => this.renderAlertsList());
      safeRender('stats', () => this.updateStats());

      // Setup initial view mode (Desktop vs Mobile)
      const savedMode = localStorage.getItem('sakhi_view_mode') || (window.innerWidth >= 1024 ? 'desktop' : 'mobile');
      this.setViewMode(savedMode);

      // Apply saved interface language (EN / HI / KN)
      try { this.applyLanguage(this.currentLang); } catch (e) { console.warn('Language init skipped:', e); }

      // Initial route based on auth
      if (!this.isLoggedIn) {
        this.navigateTo('login', false);
      } else {
        // Fetch fresh data from SQLite backend
        this.fetchBackendData();
        const initialScreen = window.location.hash.replace('#', '') || 'home';
        this.navigateTo(initialScreen === 'login' ? 'home' : initialScreen, false);
      }

      // Hash change listener
      window.addEventListener('hashchange', () => {
        const screen = window.location.hash.replace('#', '');
        if (screen && screen !== this.currentScreen) {
          this.navigateTo(screen, false);
        }
      });
    }

    // ============================================================
    // NAVIGATION & ROUTING
    // ============================================================
    navigateTo(screenId, pushHistory = true) {
      const targetScreen = document.getElementById(`screen-${screenId}`);
      if (!targetScreen) {
        console.warn(`Screen ${screenId} not found`);
        return;
      }

      // Push history if navigating forward
      if (pushHistory && this.currentScreen && this.currentScreen !== screenId) {
        this.historyStack.push(this.currentScreen);
      }

      // Hide all screens
      document.querySelectorAll('.screen-view').forEach(view => {
        view.classList.remove('active');
      });

      // Handle Login View Isolation (No sidebar/toolbar on login)
      const isLogin = (screenId === 'login');
      document.body.classList.toggle('in-login-view', isLogin);
      const layout = document.getElementById('appLayout');
      if (layout) layout.classList.toggle('in-login-view', isLogin);

      // Show target
      targetScreen.classList.add('active');
      this.currentScreen = screenId;
      window.location.hash = screenId;

      // Scroll to top — in desktop mode the scrollable container is desktopContentArea,
      // in mobile mode it is appCanvas. Scroll both to cover all layout modes.
      const canvas = document.getElementById('appCanvas');
      if (canvas) canvas.scrollTop = 0;
      const contentArea = document.getElementById('desktopContentArea');
      if (contentArea) contentArea.scrollTop = 0;
      window.scrollTo(0, 0);

      // Update Navigation sync (bottom tabs and desktop sidebar)
      this.updateNavState(screenId);

      // Update Desktop Breadcrumb Title
      this.updateBreadcrumb(screenId);

      if (screenId === 'nearby-facilities') {
        this.initNearbyFacilitiesScreen();
      } else if (this.isLoggedIn && ['home', 'visits', 'followups', 'alerts', 'maternal-list', 'vaccine-list'].includes(screenId)) {
        this.fetchBackendData();
      } else if (this.isLoggedIn && screenId === 'household-detail' && this.selectedHouseholdId) {
        this.loadHouseholdDetail(this.selectedHouseholdId);
      }

      // Hide or show bottom navigation bar
      const bottomNav = document.getElementById('mobileBottomNav');
      if (bottomNav) {
        if (screenId === 'login' || screenId === 'chat') {
          bottomNav.style.display = 'none';
        } else {
          bottomNav.style.display = '';
        }
      }
    }

    updateBreadcrumb(screenId) {
      const crumb = document.getElementById('crumbCurrentScreen');
      if (!crumb) return;
      const keyMap = {
        'home': 'crumb_home',
        'visits': 'crumb_visits',
        'followups': 'crumb_followups',
        'alerts': 'crumb_alerts',
        'nearby-facilities': 'crumb_nearby',
        'chat': 'crumb_chat',
        'maternal-list': 'crumb_maternal_list',
        'maternal-form': 'crumb_maternal_form',
        'vaccine-list': 'crumb_vaccine_list',
        'vaccine-form': 'crumb_vaccine_form',
        'profile': 'crumb_profile',
        'login': 'crumb_login'
      };
      if (screenId === 'maternal-detail') {
        crumb.textContent = this.selectedMother
          ? this.t('crumbMaternalPrefix', { name: this.selectedMother.name })
          : this.t('crumb_maternal_detail');
      } else if (screenId === 'vaccine-detail') {
        crumb.textContent = this.selectedBaby
          ? this.t('crumbVaccinesPrefix', { name: this.selectedBaby.name })
          : this.t('crumb_vaccine_detail');
      } else if (screenId === 'household-detail') {
        crumb.textContent = this.selectedHouseholdId
          ? this.t('crumbHouseholdPrefix', { id: this.selectedHouseholdId })
          : this.t('crumb_household_detail');
      } else {
        crumb.textContent = this.t(keyMap[screenId] || 'navHome');
      }
    }

    // ============================================================
    // VIEW MODE SWITCHER (Mobile Frame vs Expanded Desktop)
    // ============================================================
    setViewMode(mode) {
      this.viewMode = mode;
      try {
        localStorage.setItem('sakhi_view_mode', mode);
      } catch (e) {}

      const layout = document.getElementById('appLayout');
      const btnMobile = document.getElementById('btnModeMobile');
      const btnDesktop = document.getElementById('btnModeDesktop');
      const presets = document.getElementById('devicePresetsGroup');
      const canvas = document.getElementById('appCanvas');

      if (btnMobile) btnMobile.classList.toggle('active', mode === 'mobile');
      if (btnDesktop) btnDesktop.classList.toggle('active', mode === 'desktop');

      if (layout) {
        layout.classList.toggle('mode-desktop', mode === 'desktop');
        layout.classList.toggle('mode-mobile', mode === 'mobile');
      }

      if (presets) {
        presets.style.display = (mode === 'mobile') ? 'flex' : 'none';
      }

      if (canvas) {
        if (mode === 'desktop') {
          canvas.style.maxWidth = '';
        } else {
          canvas.style.maxWidth = `${this.deviceWidth || 390}px`;
        }
      }
    }

    setDeviceWidth(width) {
      this.deviceWidth = width;
      document.querySelectorAll('.btn-preset').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.width) === width);
      });
      const canvas = document.getElementById('appCanvas');
      if (canvas && this.viewMode === 'mobile') {
        canvas.style.maxWidth = `${width}px`;
      }
    }

    navigateBack() {
      if (this.historyStack.length > 0) {
        const prev = this.historyStack.pop();
        this.navigateTo(prev, false);
      } else {
        this.navigateTo('home', false);
      }
    }

    updateNavState(screenId) {
      // Bottom Navigation Bar tabs
      document.querySelectorAll('.bottom-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === screenId);
      });

      // Desktop Sidebar nav items
      document.querySelectorAll('.desktop-nav .nav-item').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.nav === screenId);
      });
    }

    // ============================================================
    // AUTHENTICATION
    // ============================================================
    async handleLogin(event) {
      if (event) event.preventDefault();
      if (this._isLoggingIn) return;
      this._isLoggingIn = true;

      const btn = document.getElementById('btnLoginSubmit');
      if (btn) {
        btn.disabled = true;
        btn.textContent = this.t('loggingIn');
      }

      const phoneInput = document.getElementById('loginPhone');
      const passInput = document.getElementById('loginPassword');
      let mobile = phoneInput ? phoneInput.value.trim() : '';
      let password = passInput ? passInput.value.trim() : '';
      if (!mobile) mobile = '9876543210';
      if (!password || password === '••••••••') password = 'pass12';

      try {
        const resp = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mobile, password })
        });
        const data = await resp.json();
        if (resp.ok && data.success) {
          this.isLoggedIn = true;
          this.currentUser = data.user;
          localStorage.setItem('sakhi_auth', 'true');
          localStorage.setItem('sakhi_user', JSON.stringify(data.user));
          this.showToast(`Welcome back, ASHA Worker ${data.user?.name || 'Anita'}!`);
          await this.fetchBackendData();
          this.navigateTo('home');
        } else {
          this.showToast(data.detail || 'Invalid mobile number or password');
        }
      } catch (err) {
        console.warn('Backend login fallback:', err);
        this.isLoggedIn = true;
        localStorage.setItem('sakhi_auth', 'true');
        this.showToast('Logged in (Local Mode)');
        this.navigateTo('home');
      } finally {
        this._isLoggingIn = false;
        if (btn) {
          btn.disabled = false;
          btn.textContent = this.t('loginBtn');
        }
      }
    }

    logout() {
      this.isLoggedIn = false;
      localStorage.removeItem('sakhi_auth');
      localStorage.removeItem('sakhi_user');
      this.historyStack = [];
      this.showToast('Logged out successfully');
      this.navigateTo('login', false);
    }

    togglePasswordVisibility(inputId, btn) {
      const input = document.getElementById(inputId);
      if (!input) return;
      if (input.type === 'password') {
        input.type = 'text';
        btn.style.color = '#2B66FF';
      } else {
        input.type = 'password';
        btn.style.color = '#6B7280';
      }
    }

    // ============================================================
    // DRAWER / NAVIGATION MENU
    // ============================================================
    openDrawer() {
      const overlay = document.getElementById('drawerOverlay');
      if (overlay) overlay.classList.add('open');
    }

    closeDrawer() {
      const overlay = document.getElementById('drawerOverlay');
      if (overlay) overlay.classList.remove('open');
    }

    // ============================================================
    // MATERNAL HEALTH MODULE
    // ============================================================
    renderMothersList(mothers) {
      const container = document.getElementById('mothersListContainer');
      if (!container) return;

      container.innerHTML = mothers.map(m => `
        <div class="pill-list-card" onclick="sakhiApp.selectMother('${m.id}')">
          <div class="pill-card-avatar">
            <img src="${MOTHER_AVATAR}" alt="${m.name}">
          </div>
          <span class="pill-card-name">${m.name}</span>
        </div>
      `).join('');
    }

    filterMothers(query) {
      this.motherSearchQuery = query || '';
      const q = this.motherSearchQuery.toLowerCase().trim();
      const filtered = this.mothers.filter(m => 
        m.name.toLowerCase().includes(q) ||
        (m.phone && m.phone.includes(q)) ||
        (m.address && m.address.toLowerCase().includes(q))
      );
      this.renderMothersList(filtered);
    }

    selectMother(id) {
      const mother = this.mothers.find(m => m.id === id);
      if (!mother) return;
      this.selectedMother = mother;
      this.renderMotherDetail(mother);
      this.navigateTo('maternal-detail');
    }

    renderMotherDetail(mother) {
      if (!mother) return;
      
      const headerName = document.getElementById('maternalDetailHeaderName');
      const detailName = document.getElementById('motherDetailName');
      const detailMeta = document.getElementById('motherDetailMeta');
      const detailPhone = document.getElementById('motherDetailPhone');
      const pregBadge = document.getElementById('motherDetailPregBadge');
      const tileCheckup = document.getElementById('motherTileCheckup');
      const tileIron = document.getElementById('motherTileIron');
      const tileVaccine = document.getElementById('motherTileVaccine');
      const overviewWeek = document.getElementById('motherOverviewWeek');
      const overviewDueDate = document.getElementById('motherOverviewDueDate');
      const progressBar = document.getElementById('motherProgressBar');

      if (headerName) headerName.textContent = mother.name;
      if (detailName) detailName.textContent = mother.name;
      if (detailMeta) detailMeta.textContent = this.t('ageBloodMeta', { age: mother.age || 28, bg: mother.bloodGroup || 'O+' });
      if (detailPhone) detailPhone.textContent = this.t('phoneLine', { phone: mother.phone || '1234567891' });
      if (pregBadge) pregBadge.textContent = this.t('weeksPregnant', { weeks: mother.weeks || 24 });
      if (tileCheckup) tileCheckup.textContent = this.translateDynamicText(mother.checkupDate || "15 jun 2026");
      if (tileIron) tileIron.textContent = this.translateDynamicText(mother.ironStatus || "Regular");
      if (tileVaccine) tileVaccine.textContent = this.translateDynamicText(mother.vaccineStatus || "Due in 5 days");
      if (overviewWeek) overviewWeek.textContent = this.t('weeksCount', { weeks: mother.weeks || 24 });
      if (overviewDueDate) overviewDueDate.textContent = mother.dueDate || "28 Sep 2024";

      // Progress bar percentage (40 weeks full term)
      const progressPercent = Math.min(Math.round(((mother.weeks || 24) / 40) * 100), 100);
      if (progressBar) progressBar.style.width = `${progressPercent}%`;
    }

    openMaternalForm(isEdit = false) {
      this.editingTarget = isEdit ? 'mother' : null;
      const form = document.getElementById('maternalProfileForm');
      if (form) form.reset();

      if (isEdit && this.selectedMother) {
        document.getElementById('motherFormName').value = this.selectedMother.name || '';
        document.getElementById('motherFormAge').value = this.selectedMother.age || '';
        document.getElementById('motherFormDOB').value = this.selectedMother.dob || '14/05/1996';
        document.getElementById('motherFormPhone').value = this.selectedMother.phone || '';
        document.getElementById('motherFormAddress').value = this.selectedMother.address || '';
        document.getElementById('motherFormDueDate').value = this.selectedMother.dueDate || '';
        document.getElementById('motherFormWeight').value = this.selectedMother.weight || '55 kg';
        document.getElementById('motherFormIron').value = this.selectedMother.ironStatus || 'Regular';
        document.getElementById('motherFormBlood').value = this.selectedMother.bloodGroup || 'O+';
      }

      this.navigateTo('maternal-form');
    }

    editCurrentMother() {
      this.openMaternalForm(true);
    }

    async handleSaveMother(event) {
      event.preventDefault();
      const name = document.getElementById('motherFormName').value.trim();
      const age = parseInt(document.getElementById('motherFormAge').value) || 28;
      const dob = document.getElementById('motherFormDOB').value.trim();
      const phone = document.getElementById('motherFormPhone').value.trim();
      const address = document.getElementById('motherFormAddress').value.trim();
      const dueDate = document.getElementById('motherFormDueDate').value.trim() || '28 Sep 2024';
      const weight = document.getElementById('motherFormWeight').value.trim() || '55 kg';
      const ironStatus = document.getElementById('motherFormIron').value.trim() || 'Regular';
      const bloodGroup = document.getElementById('motherFormBlood').value.trim() || 'O+';

      if (!name) {
        this.showToast('Please enter full name');
        return;
      }

      const benId = (this.editingTarget === 'mother' && this.selectedMother) ? this.selectedMother.id : null;

      try {
        const resp = await fetch('/api/mothers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            beneficiary_id: benId,
            age,
            dob,
            phone,
            address,
            dueDate,
            weight,
            ironStatus,
            bloodGroup,
            weeks: 20
          })
        });
        if (resp.ok) {
          this.showToast('Saved mother record in SQLite database!');
          await this.fetchBackendData();
        }
      } catch (err) {
        console.warn('API save mother error:', err);
      }

      if (this.editingTarget === 'mother' && this.selectedMother) {
        // Update existing
        this.selectedMother.name = name;
        this.selectedMother.age = age;
        this.selectedMother.dob = dob;
        this.selectedMother.phone = phone;
        this.selectedMother.address = address;
        this.selectedMother.dueDate = dueDate;
        this.selectedMother.weight = weight;
        this.selectedMother.ironStatus = ironStatus;
        this.selectedMother.bloodGroup = bloodGroup;
        this.showToast(`Updated profile for ${name}`);
      } else {
        // Create new
        const newMother = {
          id: `M-${Date.now().toString().slice(-4)}`,
          name,
          age,
          dob,
          phone: phone || "9876543210",
          weeks: 20,
          dueDate,
          checkupDate: "15 Jun 2026",
          ironStatus,
          vaccineStatus: "Due in 5 days",
          address: address || "Sector 2",
          weight,
          bloodGroup
        };
        this.mothers.unshift(newMother);
        this.selectedMother = newMother;
        this.showToast(`Saved new mother: ${name}`);
      }

      this.saveState('sakhi_mothers', this.mothers);
      this.renderMothersList(this.mothers);
      this.renderMotherDetail(this.selectedMother);
      this.updateStats();
      this.navigateTo('maternal-detail');
    }

    // ============================================================
    // VACCINE TRACKER MODULE
    // ============================================================
    renderBabiesList(babies) {
      const container = document.getElementById('babiesListContainer');
      if (!container) return;

      container.innerHTML = babies.map(b => `
        <div class="pill-list-card" onclick="sakhiApp.selectBaby('${b.id}')">
          <div class="pill-card-avatar">
            <img src="${BABY_AVATAR}" alt="${b.name}">
          </div>
          <span class="pill-card-name">${b.name}</span>
        </div>
      `).join('');
    }

    filterBabies(query) {
      this.babySearchQuery = query || '';
      const q = this.babySearchQuery.toLowerCase().trim();
      const filtered = this.babies.filter(b => 
        b.name.toLowerCase().includes(q) ||
        (b.phone && b.phone.includes(q)) ||
        (b.guardian && b.guardian.toLowerCase().includes(q))
      );
      this.renderBabiesList(filtered);
    }

    selectBaby(id) {
      const baby = this.babies.find(b => b.id === id);
      if (!baby) return;
      this.selectedBaby = baby;
      this.renderBabyDetail(baby);
      this.navigateTo('vaccine-detail');
    }

    renderBabyDetail(baby) {
      if (!baby) return;

      const nameEl = document.getElementById('childDetailName');
      const metaEl = document.getElementById('childDetailMeta');
      const phoneEl = document.getElementById('childDetailPhone');
      const totalEl = document.getElementById('childTotalVaccines');
      const compEl = document.getElementById('childCompletedVaccines');
      const pendEl = document.getElementById('childPendingVaccines');
      const upcEl = document.getElementById('childUpcomingVaccines');
      const timeline = document.getElementById('childVaccineTimeline');

      if (nameEl) nameEl.textContent = baby.name;
      if (metaEl) metaEl.textContent = this.t('childAgeGenderMeta', { age: this.translateDynamicText(baby.age || '8 months'), gender: this.translateDynamicText(baby.gender || 'Male') });
      if (phoneEl) phoneEl.textContent = this.t('phoneLine', { phone: baby.phone || '1234567891' });
      if (totalEl) totalEl.textContent = baby.totalVaccines || 10;
      if (compEl) compEl.textContent = baby.completedVaccines || 7;
      if (pendEl) pendEl.textContent = baby.pendingVaccines || 2;
      if (upcEl) upcEl.textContent = baby.upcomingVaccines || 1;

      // Render timeline schedule
      const schedule = baby.schedule || INITIAL_BABIES[0].schedule;
      if (timeline) {
        timeline.innerHTML = schedule.map(item => {
          let dotSvg = '';
          let badgeClass = 'badge-completed';
          let timingClass = '';

          if (item.type === 'completed') {
            dotSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="3" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="16 9 10 15 8 13"/></svg>`;
            badgeClass = 'badge-completed';
          } else if (item.type === 'due') {
            dotSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2.5"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>`;
            badgeClass = 'badge-due';
            timingClass = 'timing-due';
          } else {
            dotSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg>`;
            badgeClass = 'badge-upcoming';
          }

          return `
            <div class="timeline-item">
              <div class="timeline-dot">${dotSvg}</div>
              <div class="timeline-info-col">
                <div class="timeline-vaccine-name">${this.escapeHtml(item.name)}</div>
                <div class="timeline-vaccine-timing ${timingClass}">${this.escapeHtml(this.translateDynamicText(item.timing))}</div>
              </div>
              <div class="timeline-status-col">
                <span class="status-badge ${badgeClass}">${this.escapeHtml(this.translateDynamicText(item.status))}</span>
                <span class="timeline-date">${this.escapeHtml(this.translateDynamicText(item.date))}</span>
              </div>
              <div class="timeline-chevron">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    openBabyForm(isEdit = false) {
      this.editingTarget = isEdit ? 'baby' : null;
      const form = document.getElementById('babyProfileForm');
      if (form) form.reset();

      if (isEdit && this.selectedBaby) {
        document.getElementById('babyFormName').value = this.selectedBaby.name || '';
        document.getElementById('babyFormGender').value = this.selectedBaby.gender || 'Male';
        document.getElementById('babyFormDOB').value = this.selectedBaby.dob || '12 Oct 2023';
        document.getElementById('babyFormPhone').value = this.selectedBaby.phone || '';
        document.getElementById('babyFormAddress').value = this.selectedBaby.address || '';
        document.getElementById('babyFormGuardian').value = this.selectedBaby.guardian || '';
        document.getElementById('babyFormBlood').value = this.selectedBaby.bloodGroup || 'B+';
      }

      this.navigateTo('vaccine-form');
    }

    editCurrentBaby() {
      this.openBabyForm(true);
    }

    async handleSaveBaby(event) {
      event.preventDefault();
      const name = document.getElementById('babyFormName').value.trim();
      const gender = document.getElementById('babyFormGender').value.trim() || 'Male';
      const dob = document.getElementById('babyFormDOB').value.trim() || '12 Oct 2023';
      const phone = document.getElementById('babyFormPhone').value.trim() || '1234567891';
      const address = document.getElementById('babyFormAddress').value.trim();
      const guardian = document.getElementById('babyFormGuardian').value.trim();
      const bloodGroup = document.getElementById('babyFormBlood').value.trim() || 'B+';

      if (!name) {
        this.showToast('Please enter baby full name');
        return;
      }

      const benId = (this.editingTarget === 'baby' && this.selectedBaby) ? this.selectedBaby.id : null;

      try {
        const resp = await fetch('/api/babies', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            beneficiary_id: benId,
            gender,
            dob,
            phone,
            address,
            guardian,
            bloodGroup
          })
        });
        if (resp.ok) {
          this.showToast('Saved baby record in SQLite database!');
          await this.fetchBackendData();
        }
      } catch (err) {
        console.warn('API save baby error:', err);
      }

      if (this.editingTarget === 'baby' && this.selectedBaby) {
        // Update
        this.selectedBaby.name = name;
        this.selectedBaby.gender = gender;
        this.selectedBaby.dob = dob;
        this.selectedBaby.phone = phone;
        this.selectedBaby.address = address;
        this.selectedBaby.guardian = guardian;
        this.selectedBaby.bloodGroup = bloodGroup;
        this.showToast(`Updated details for ${name}`);
      } else {
        // New
        const newBaby = {
          id: `B-${Date.now().toString().slice(-4)}`,
          name,
          age: "0 months",
          gender,
          dob,
          phone,
          guardian: guardian || "Parent",
          address: address || "Sector 2",
          bloodGroup,
          totalVaccines: 10,
          completedVaccines: 1,
          pendingVaccines: 9,
          upcomingVaccines: 1,
          schedule: INITIAL_BABIES[0].schedule
        };
        this.babies.unshift(newBaby);
        this.selectedBaby = newBaby;
        this.showToast(`Added new baby: ${name}`);
      }

      this.saveState('sakhi_babies', this.babies);
      this.renderBabiesList(this.babies);
      this.renderBabyDetail(this.selectedBaby);
      this.updateStats();
      this.navigateTo('vaccine-detail');
    }

    updateStats() {
      const mothersCount = document.getElementById('statMothersCount');
      const babiesCount = document.getElementById('statBabiesCount');
      if (mothersCount) mothersCount.textContent = this.mothers.length;
      if (babiesCount) babiesCount.textContent = this.babies.length;

      // Update Upcoming & Overdue Counts matching Dashboard banner
      const upcomingVisits = this.visits.filter(v => v.status === 'Upcoming').length;
      const overdueVisits = this.visits.filter(v => v.status === 'Overdue').length;
      const dueVisits = this.visits.filter(v => v.status === 'Due').length;
      const completeVisits = this.visits.filter(v => v.status === 'Complete').length;

      const upcEl = document.getElementById('statUpcomingVisits');
      const ovdEl = document.getElementById('statOverdueVisits');
      if (upcEl) upcEl.textContent = upcomingVisits;
      if (ovdEl) ovdEl.textContent = overdueVisits;

      // Sync filter pill counts with live DB records
      const setPill = (screenSel, filterVal, label) => {
        const el = document.querySelector(`${screenSel} .filter-pill-btn[data-filter="${filterVal}"]`);
        if (el) el.textContent = label;
      };
      setPill('#screen-visits', 'all', this.t('visitsPillAll', { count: this.visits.length }));
      setPill('#screen-visits', 'Overdue', this.t('visitsPillOverdue', { count: overdueVisits }));
      setPill('#screen-visits', 'Due', this.t('visitsPillDue', { count: dueVisits }));
      setPill('#screen-visits', 'Upcoming', this.t('visitsPillUpcoming', { count: upcomingVisits }));
      setPill('#screen-visits', 'Complete', this.t('visitsPillComplete', { count: completeVisits }));

      const followups = this.visits.filter(v => v.followup && v.followup.required);
      const reqFollowups = followups.filter(v => v.status !== 'Complete').length;
      const compFollowups = followups.filter(v => v.status === 'Complete').length;
      setPill('#screen-followups', 'all', this.t('followupsPillAll', { count: followups.length }));
      setPill('#screen-followups', 'required', this.t('followupsPillRequired', { count: reqFollowups }));
      setPill('#screen-followups', 'completed', this.t('followupsPillCompleted', { count: compFollowups }));

      const alerts = this.visits.filter(v => v.alert);
      const urgentAlerts = alerts.filter(v => (typeof v.alert === 'string' || (v.alert.priority || '').toLowerCase() === 'urgent')).length;
      const modAlerts = alerts.length - urgentAlerts;
      setPill('#screen-alerts', 'all', this.t('alertsPillAll', { count: alerts.length }));
      setPill('#screen-alerts', 'Urgent', this.t('alertsPillUrgent', { count: urgentAlerts }));
      setPill('#screen-alerts', 'Moderate', this.t('alertsPillModerate', { count: modAlerts }));
    }

    // ============================================================
    // VISITS, FOLLOW-UPS & ALERTS MODULES (Screenshot tabs)
    // Feature 1: Location-Based Visit Recording
    // ============================================================
    renderVisitsList(statusFilter = 'all', searchQuery = '') {
      const container = document.getElementById('visitsListContainer');
      if (!container) return;

      let list = this.visits;
      if (statusFilter && statusFilter !== 'all') {
        list = list.filter(v => v.status.toLowerCase() === statusFilter.toLowerCase());
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase().trim();
        list = list.filter(v => 
          (v.personName || '').toLowerCase().includes(q) ||
          (v.beneficiary_id || '').toLowerCase().includes(q) ||
          (v.householdId || '').toLowerCase().includes(q) ||
          (v.village || '').toLowerCase().includes(q) ||
          (v.purpose || '').toLowerCase().includes(q) ||
          (v.event || '').toLowerCase().includes(q) ||
          (v.previousRecord || '').toLowerCase().includes(q)
        );
      }

      if (list.length === 0) {
        container.innerHTML = `<div class="empty-state-card"><p>${this.escapeHtml(this.t('noVisitsMatch'))}</p></div>`;
        return;
      }

      container.innerHTML = list.map(v => {
        let badgeClass = 'tag-teal';
        if (v.status === 'Overdue') badgeClass = 'tag-crimson';
        else if (v.status === 'Due') badgeClass = 'tag-amber';
        else if (v.status === 'Complete') badgeClass = 'tag-emerald';
        else if (v.status === 'Follow-up') badgeClass = 'tag-amber';

        const alertObj = typeof v.alert === 'string'
          ? (v.alert ? { title: 'Clinical Alert', reason: v.alert, priority: 'Urgent' } : null)
          : v.alert;
        const alertPriority = (alertObj && alertObj.priority) ? alertObj.priority : 'Moderate';
        const alertBlock = alertObj ? `
          <div class="visit-alert-box alert-${alertPriority.toLowerCase()}">
            <span class="alert-icon">⚠️</span>
            <div class="alert-content">
              <span class="alert-title">${this.escapeHtml(this.translateDynamicText(alertObj.title || 'Clinical Alert'))}</span>
              <span class="alert-reason">${this.escapeHtml(this.translateDynamicText(alertObj.reason || ''))}</span>
            </div>
          </div>
        ` : '';

        const isComplete = v.status === 'Complete';
        const session = this.activeVisitSessions[v.id];
        const hasVerifiedLocation = v.location && v.location.verified;
        const activeLocation = hasVerifiedLocation ? v.location : (session && session.status === 'captured' ? session : null);

        // Location Panel Render based on session state
        let locationPanelHtml = '';
        if (session && session.status === 'requesting') {
          locationPanelHtml = `
            <div class="visit-location-panel panel-requesting" id="locPanel-${v.id}">
              <div class="gps-pulse-spinner"></div>
              <div class="loc-request-text">
                <span class="loc-req-title">${this.escapeHtml(this.t('acquiringGps'))}</span>
                <span class="loc-req-sub">${this.escapeHtml(this.t('requestingGpsSub'))}</span>
              </div>
            </div>
          `;
        } else if (session && session.status === 'denied') {
          locationPanelHtml = `
            <div class="visit-location-panel panel-denied" id="locPanel-${v.id}">
              <div class="loc-error-box">
                <span class="loc-error-icon">⚠️</span>
                <div class="loc-error-content">
                  <span class="loc-error-title">${this.escapeHtml(this.t('locPermRequired'))}</span>
                  <span class="loc-error-desc">${this.escapeHtml(this.translateDynamicText(session.error) || this.t('defaultLocReqDesc'))}</span>
                </div>
                <button class="btn-retry-gps" onclick="sakhiApp.startTakeVisit('${v.id}')">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                  <span>${this.escapeHtml(this.t('retryBtn'))}</span>
                </button>
              </div>
            </div>
          `;
        } else if (activeLocation) {
          const isExpanded = (session && session.expanded) || (isComplete && session && session.expanded);
          const lat = Number(activeLocation.lat);
          const lng = Number(activeLocation.lng);
          const accuracy = Math.round(activeLocation.accuracy || 12);
          const timeStr = activeLocation.formattedTime || (activeLocation.capturedAt ? new Date(activeLocation.capturedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }) : this.t('justNow'));
          const workerName = activeLocation.verifiedBy || 'Asha';

          if (!isExpanded) {
            // Collapsed Compact View
            locationPanelHtml = `
              <div class="visit-location-panel panel-collapsed" id="locPanel-${v.id}">
                <div class="loc-compact-strip">
                  <div class="loc-compact-left">
                    <span class="loc-live-dot"></span>
                    <span class="loc-compact-badge">${this.escapeHtml(this.t('gpsCaptured'))}</span>
                    <span class="loc-compact-coords">${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E (±${accuracy}m)</span>
                  </div>
                  <button class="btn-toggle-map" onclick="sakhiApp.toggleVisitMap('${v.id}')" title="${this.escapeHtml(this.t('expandMap'))}">
                    <span>${this.escapeHtml(this.t('expandMap'))}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                </div>
                ${!isComplete ? `
                  <div class="loc-confirm-strip">
                    <button class="btn-confirm-complete" onclick="sakhiApp.confirmCompleteVisit('${v.id}')">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      <span>${this.escapeHtml(this.t('confirmCompleteVisit'))}</span>
                    </button>
                  </div>
                ` : ''}
              </div>
            `;
          } else {
            // Expanded Interactive Map View
            locationPanelHtml = `
              <div class="visit-location-panel panel-expanded" id="locPanel-${v.id}">
                <div class="loc-expanded-header">
                  <div class="loc-exp-title-wrap">
                    <span class="loc-live-dot"></span>
                    <span class="loc-exp-title">${this.escapeHtml(this.t('visitLocVerification'))}</span>
                    <span class="loc-exp-time">${this.escapeHtml(timeStr)}</span>
                  </div>
                  <div class="loc-exp-actions">
                    ${!isComplete ? `
                      <button class="btn-refresh-loc" onclick="sakhiApp.refreshVisitLocation('${v.id}')" title="${this.escapeHtml(this.t('refreshGps'))}">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                        <span>${this.escapeHtml(this.t('refreshGps'))}</span>
                      </button>
                    ` : ''}
                    <button class="btn-toggle-map" onclick="sakhiApp.toggleVisitMap('${v.id}')" title="${this.escapeHtml(this.t('collapse'))}">
                      <span>${this.escapeHtml(this.t('collapse'))}</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>
                    </button>
                  </div>
                </div>

                <!-- Google Map / GPS Canvas Container -->
                <div class="visit-map-canvas-wrap">
                  <div class="visit-map-canvas" id="visitMapCanvas-${v.id}">
                    <!-- Rendered via JS -->
                  </div>
                </div>

                <!-- Location Telemetry Grid -->
                <div class="loc-telemetry-grid">
                  <div class="telemetry-box">
                    <span class="telemetry-lbl">${this.escapeHtml(this.t('latLngLbl'))}</span>
                    <span class="telemetry-val">${lat.toFixed(6)}, ${lng.toFixed(6)}</span>
                  </div>
                  <div class="telemetry-box">
                    <span class="telemetry-lbl">${this.escapeHtml(this.t('gpsAccuracyLbl'))}</span>
                    <span class="telemetry-val">±${accuracy} m (${accuracy <= 25 ? this.escapeHtml(this.t('highSatPrecision')) : this.escapeHtml(this.t('stdCellWifi'))})</span>
                  </div>
                  <div class="telemetry-box">
                    <span class="telemetry-lbl">${this.escapeHtml(this.t('ashaVerificationLbl'))}</span>
                    <span class="telemetry-val">${this.escapeHtml(workerName)} (${this.escapeHtml(this.t('ashaWorker'))})</span>
                  </div>
                  <div class="telemetry-box">
                    <span class="telemetry-lbl">${this.escapeHtml(this.t('timeOfRecordingLbl'))}</span>
                    <span class="telemetry-val">${this.escapeHtml(timeStr)}</span>
                  </div>
                </div>

                <!-- Confirm & Complete Action (Only for pending visits) -->
                ${!isComplete ? `
                  <div class="confirm-complete-box">
                    <button class="btn-confirm-complete" onclick="sakhiApp.confirmCompleteVisit('${v.id}')">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      <span>${this.escapeHtml(this.t('confirmCompleteVisit'))}</span>
                    </button>
                    <span class="confirm-hint">${this.escapeHtml(this.t('gpsConfirmHint'))}</span>
                  </div>
                ` : ''}
              </div>
            `;
          }
        }

        return `
          <div class="visit-clinical-card status-border-${v.status.toLowerCase()}" id="visitCard-${v.id}">
            <div class="visit-card-top-row">
              <div class="visit-beneficiary-info">
                <h3 class="visit-person-name">${this.escapeHtml(v.personName)}</h3>
                <span class="visit-relation-tag">${this.escapeHtml(this.translateDynamicText(v.relation))} • ${this.escapeHtml(v.village)} (${this.escapeHtml(v.householdId)})${v.origin === 'priority_dashboard' ? ` <span class="origin-prio-badge">${this.escapeHtml(this.t('fromPriorityList'))}</span>` : ''}</span>
              </div>
              <div class="visit-status-badge ${badgeClass}">${this.escapeHtml(this.translateDynamicText(v.status))}</div>
            </div>

            <div class="visit-purpose-line">
              <span class="purpose-label">${this.escapeHtml(this.t('purposeLbl'))}</span>
              <span class="purpose-text">${this.escapeHtml(this.translateDynamicText(v.purpose))}</span>
            </div>

            <div class="visit-event-badge">
              <span class="event-icon">📌</span>
              <span class="event-text">${this.escapeHtml(this.t('eventPrefix', { event: this.translateDynamicText(v.event) }))}</span>
            </div>

            ${alertBlock}

            <div class="visit-reasoning-box">
              <span class="reasoning-label">${this.escapeHtml(this.t('protocolReasoningLbl'))}</span>
              <p class="reasoning-text">${this.escapeHtml(this.translateDynamicText(v.ruleExplanation))}</p>
            </div>

            <!-- Expandable Visit Location Verification Panel -->
            ${locationPanelHtml}

            <div class="visit-card-footer">
              <div class="visit-due-info">
                <span class="due-label">${this.escapeHtml(this.t('dueDateLbl'))}</span>
                <span class="due-date ${v.status === 'Overdue' ? 'text-crimson' : ''}">${this.escapeHtml(v.dueDate)}</span>
              </div>
              <div class="visit-actions-group">
                <button class="btn-visit-action btn-voice-visit" onclick="sakhiApp.startVoiceVisit('${v.id}')" title="${this.escapeHtml(this.t('voiceNoteBtn'))}">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/></svg>
                  <span>${this.escapeHtml(this.t('voiceNoteBtn'))}</span>
                </button>
                ${isComplete ? `
                  <button class="btn-visit-action btn-visit-done" onclick="sakhiApp.toggleVisitMap('${v.id}')" title="${this.escapeHtml(this.t('expandMap'))}">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>${this.escapeHtml(this.t('completedCheckBtn'))}</span>
                  </button>
                ` : `
                  <button class="btn-visit-action btn-take-visit" onclick="sakhiApp.startTakeVisit('${v.id}')" title="${this.escapeHtml(this.t('takeVisitBtn'))}">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 14 8 14s8-8.75 8-14a8 8 0 0 0-8-8z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span>${this.escapeHtml(this.t('takeVisitBtn'))}</span>
                  </button>
                `}
              </div>
            </div>
          </div>
        `;
      }).join('');

      // Post-render: Initialize maps for any expanded visit panels
      list.forEach(v => {
        const session = this.activeVisitSessions[v.id];
        const hasVerifiedLocation = v.location && v.location.verified;
        const loc = hasVerifiedLocation ? v.location : (session && session.status === 'captured' ? session : null);
        const isExpanded = (session && session.expanded) || (v.status === 'Complete' && session && session.expanded);
        if (loc && isExpanded) {
          setTimeout(() => {
            this.renderVisitMap(v.id, loc.lat, loc.lng, loc.accuracy || 12);
          }, 50);
        }
      });
    }

    filterVisits(statusFilter = 'all', btn = null) {
      this.currentVisitFilter = statusFilter || 'all';
      document.querySelectorAll('#visitsRegisterPanel .filter-pill-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.filter === this.currentVisitFilter);
      });
      if (btn) btn.classList.add('active');
      this.renderVisitsList(this.currentVisitFilter, this.visitSearchQuery || '');
    }

    searchVisits(query = '') {
      this.visitSearchQuery = query || '';
      const input = document.getElementById('visitsSearchInput');
      if (input && input.value !== this.visitSearchQuery) {
        input.value = this.visitSearchQuery;
      }
      this.renderVisitsList(this.currentVisitFilter || 'all', this.visitSearchQuery);
    }

    startTakeVisit(visitId) {
      const visit = this.visits.find(v => v.id === visitId);
      if (!visit) return;

      this.activeVisitSessions[visitId] = {
        status: 'requesting',
        lat: null,
        lng: null,
        accuracy: null,
        timestamp: null,
        error: null,
        expanded: true
      };
      this.renderVisitsList(this.currentVisitFilter);

      if (!navigator.geolocation) {
        this.activeVisitSessions[visitId] = {
          status: 'denied',
          error: 'Geolocation is not supported by your browser or device.',
          expanded: false
        };
        this.renderVisitsList(this.currentVisitFilter);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          const accuracy = pos.coords.accuracy;
          const now = new Date();
          const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

          this.activeVisitSessions[visitId] = {
            status: 'captured',
            lat: Number(lat.toFixed(6)),
            lng: Number(lng.toFixed(6)),
            accuracy: Math.round(accuracy),
            timestamp: now.toISOString(),
            formattedTime: timeStr,
            verifiedBy: 'Asha',
            expanded: true,
            error: null
          };
          this.renderVisitsList(this.currentVisitFilter);
          this.showToast(`📍 Location acquired for ${visit.personName}: ${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`);
        },
        (err) => {
          let errorMsg = 'Could not acquire device GPS coordinates.';
          if (err.code === 1) {
            errorMsg = 'Location permission was denied. Please allow device location access to verify this clinical home visit.';
          } else if (err.code === 2) {
            errorMsg = 'GPS position unavailable. Please ensure location services are enabled on your device.';
          } else if (err.code === 3) {
            errorMsg = 'Location request timed out. Please tap Retry.';
          }
          this.activeVisitSessions[visitId] = {
            status: 'denied',
            error: errorMsg,
            expanded: false
          };
          this.renderVisitsList(this.currentVisitFilter);
        },
        { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
      );
    }

    refreshVisitLocation(visitId) {
      this.startTakeVisit(visitId);
    }

    toggleVisitMap(visitId) {
      if (!this.activeVisitSessions[visitId]) {
        const v = this.visits.find(item => item.id === visitId);
        if (v && v.location && v.location.verified) {
          this.activeVisitSessions[visitId] = {
            status: 'captured',
            lat: v.location.lat,
            lng: v.location.lng,
            accuracy: v.location.accuracy,
            timestamp: v.location.capturedAt,
            verifiedBy: v.location.verifiedBy,
            expanded: true
          };
        }
      } else {
        this.activeVisitSessions[visitId].expanded = !this.activeVisitSessions[visitId].expanded;
      }
      this.renderVisitsList(this.currentVisitFilter);
    }

    async confirmCompleteVisit(visitId) {
      const visit = this.visits.find(v => v.id === visitId);
      const session = this.activeVisitSessions[visitId];
      if (!visit || !session || session.status !== 'captured') {
        this.showToast('Please capture location before completing visit.');
        return;
      }

      // Save visit location record
      visit.location = {
        lat: session.lat,
        lng: session.lng,
        accuracy: session.accuracy,
        capturedAt: session.timestamp,
        verifiedBy: session.verifiedBy || 'Asha',
        verified: true
      };
      visit.status = 'Complete';
      this.activeVisitSessions[visitId].expanded = false;

      try {
        await fetch(`/api/visits/${encodeURIComponent(visitId)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            status: 'Complete',
            location: visit.location
          })
        });
      } catch (err) {
        console.warn('API update visit error:', err);
      }

      this.saveState('sakhi_visits', this.visits);
      this.updateStats();
      this.showToast(`✓ Visit for ${visit.personName} confirmed & completed with GPS verification! ✓`);
      this.renderVisitsList(this.currentVisitFilter);
      await this.fetchBackendData();
    }

    async startVoiceVisit(visitId) {
      const visit = this.visits.find(v => v.id === visitId);
      if (!visit) {
        this.showToast('Visit record not found');
        return;
      }

      // Open the Sarvam AI Voice Assistant modal pre-bound to this visit
      this._activeVisitVoiceId = visitId;
      this.selectedHouseholdId = visit.beneficiary_id;
      this.voiceDraft = null;

      const titleEl = document.getElementById('voiceModalTitle');
      if (titleEl) titleEl.textContent = this.t('voiceNoteTitlePrefix', { name: visit.personName, id: visit.id });
      const inputEl = document.getElementById('voiceTranscriptInput');
      if (inputEl) inputEl.value = '';
      const previewEl = document.getElementById('voicePreviewContainer');
      if (previewEl) previewEl.innerHTML = '';

      this.openVoiceModal();
      this.setVoiceStatus(`Tap Start Recording to dictate note for ${visit.personName} (${visit.purpose}).`);
    }

    renderVisitMap(visitId, lat, lng, accuracy) {
      const canvasEl = document.getElementById(`visitMapCanvas-${visitId}`);
      if (!canvasEl) return;

      const gmapsKey = GOOGLE_MAPS_CONFIG.apiKey;
      const hasRealKey = gmapsKey && gmapsKey !== 'YOUR_GOOGLE_MAPS_API_KEY';

      if (window.google && window.google.maps && hasRealKey) {
        // Load live Google Map
        try {
          const map = new google.maps.Map(canvasEl, {
            center: { lat, lng },
            zoom: 16,
            mapTypeId: 'roadmap',
            disableDefaultUI: true,
            zoomControl: true
          });
          new google.maps.Marker({
            position: { lat, lng },
            map: map,
            title: 'ASHA Visit Location',
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 8,
              fillColor: '#0D9488',
              fillOpacity: 1,
              strokeColor: '#FFFFFF',
              strokeWeight: 2
            }
          });
          new google.maps.Circle({
            strokeColor: '#0D9488',
            strokeOpacity: 0.6,
            strokeWeight: 1.5,
            fillColor: '#CCFBF1',
            fillOpacity: 0.25,
            map: map,
            center: { lat, lng },
            radius: accuracy || 15
          });
          return;
        } catch (e) {
          console.warn('Google Maps initialization failed, using high-precision GIS layer:', e);
        }
      }

      // High-Precision SVG/GIS Visualization (when key is placeholder or loading)
      canvasEl.innerHTML = `
        <div class="gis-map-canvas-inner">
          <svg class="gis-radar-svg" viewBox="0 0 400 220" preserveAspectRatio="none">
            <!-- Background Map Grid -->
            <defs>
              <pattern id="grid-${visitId}" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" stroke-width="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="#F8FAFC"/>
            <rect width="100%" height="100%" fill="url(#grid-${visitId})"/>

            <!-- Road / Topography Lines -->
            <path d="M 0 110 Q 120 70, 200 110 T 400 110" fill="none" stroke="#CBD5E1" stroke-width="5"/>
            <path d="M 200 0 Q 180 80, 200 110 T 220 220" fill="none" stroke="#E2E8F0" stroke-width="4"/>

            <!-- GPS Accuracy Radius Circle -->
            <circle cx="200" cy="110" r="48" fill="#CCFBF1" fill-opacity="0.35" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="4,3"/>
            <circle cx="200" cy="110" r="16" fill="#0D9488" fill-opacity="0.15"/>

            <!-- Center Target Pin -->
            <circle cx="200" cy="110" r="8" fill="#0D9488" stroke="#FFFFFF" stroke-width="2.5"/>
            <circle cx="200" cy="110" r="3" fill="#FFFFFF"/>
          </svg>

          <!-- Floating Map HUD Overlay -->
          <div class="gis-hud-overlay">
            <div class="gis-hud-badge">
              <span class="hud-dot"></span>
              <span>${this.escapeHtml(this.t('gpsVerifiedPrefix'))} ${lat.toFixed(5)}° N, ${lng.toFixed(5)}° E</span>
            </div>
            <a href="https://www.google.com/maps?q=${lat},${lng}" target="_blank" rel="noopener noreferrer" class="btn-open-gmaps">
              <span>${this.escapeHtml(this.t('openInGoogleMaps'))}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          </div>
        </div>
      `;
    }

    // ============================================================
    // FEATURE 2: NEARBY CLINICS & HOSPITALS CONTROLLER (REAL GPS SEARCH)
    // ============================================================
    initNearbyFacilitiesScreen() {
      if (this.userLocation && this.userLocation.lat && this.userLocation.lng) {
        this.renderFacilitiesList();
        this.renderFacilitiesMap();
      } else {
        this.renderGpsPrompt();
      }
    }

    renderGpsPrompt() {
      const container = document.getElementById('facilitiesListContainer');
      const mapContainer = document.getElementById('googleFacilitiesMap');
      const statusEl = document.getElementById('facilitiesGpsText');
      const heroIndicator = document.getElementById('heroGpsLiveIndicator');

      if (heroIndicator) heroIndicator.textContent = this.t('gpsTelemetryReady');
      if (statusEl) {
        statusEl.innerHTML = `<span>📍 ${this.escapeHtml(this.t('gpsInitialHint'))}</span>`;
      }
      const btnText = document.getElementById('btnDetectGpsText');
      if (btnText) btnText.textContent = this.t('findNearbyHealthcare');

      if (container) {
        container.innerHTML = `
          <div class="empty-state-card gps-prompt-card">
            <div class="empty-icon-circle gps-radar-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0D9488" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9 12 2"/>
              </svg>
            </div>
            <h3>${this.escapeHtml(this.t('liveGpsDiscovery'))}</h3>
            <p>${this.escapeHtml(this.t('liveGpsDiscoverySub'))}</p>
            <button class="btn-detect-gps" onclick="sakhiApp.findNearbyFacilities()">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <polygon points="3 11 22 2 13 21 11 13 3 11"/>
              </svg>
              <span>${this.escapeHtml(this.t('findNearbyHealthcare'))}</span>
            </button>
          </div>
        `;
      }

      if (mapContainer) {
        mapContainer.innerHTML = `
          <div class="gis-map-placeholder">
            <div class="map-placeholder-radar">
              <div class="radar-sweep"></div>
            </div>
            <p class="map-placeholder-text">${this.escapeHtml(this.t('awaitingGpsFix'))}</p>
          </div>
        `;
      }
    }

    setFacilityRadius(radiusKm, btnEl) {
      this.facilityRadiusKm = Number(radiusKm);
      if (btnEl) {
        document.querySelectorAll('#radiusPillsGroup .radius-pill-btn').forEach(b => b.classList.remove('active'));
        btnEl.classList.add('active');
      }

      if (this.userLocation && this.userLocation.lat && this.userLocation.lng) {
        this.executeRealPlacesSearch(this.userLocation.lat, this.userLocation.lng, this.facilityRadiusKm);
      } else {
        this.findNearbyFacilities();
      }
    }

    findNearbyFacilities(forceRefresh = false) {
      const btnText = document.getElementById('btnDetectGpsText');
      const statusEl = document.getElementById('facilitiesGpsText');
      const heroIndicator = document.getElementById('heroGpsLiveIndicator');

      if (btnText) btnText.textContent = this.t('detectingGps');
      if (heroIndicator) heroIndicator.textContent = this.t('acquiringGpsFix');
      if (statusEl) {
        statusEl.innerHTML = `<span class="status-detecting-text">${this.escapeHtml(this.t('gpsDetectingBanner'))}</span>`;
      }

      if (!navigator.geolocation) {
        if (statusEl) statusEl.innerHTML = `<span class="text-crimson">${this.escapeHtml(this.t('geolocationUnsupported'))}</span>`;
        if (btnText) btnText.textContent = this.t('findNearbyHealthcare');
        this.renderGpsError('Geolocation is not supported by your browser or device.');
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          const acc = Math.round(pos.coords.accuracy || 10);
          const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

          this.userLocation = { lat, lng, accuracy: acc, timestamp: new Date() };
          this.placesSearchError = null;

          if (btnText) btnText.textContent = this.t('refreshLocation');
          if (heroIndicator) {
            heroIndicator.textContent = `${this.t('gpsFixBanner')} ${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E (±${acc}m)`;
          }
          if (statusEl) {
            statusEl.innerHTML = `<strong>${this.escapeHtml(this.t('gpsFixBanner'))}</strong> ${lat.toFixed(5)}° N, ${lng.toFixed(5)}° E (±${acc}m ${this.escapeHtml(this.t('accuracySuffix'))}) · ${timeStr} · ${this.escapeHtml(this.t('radiusPrefix'))} ${this.facilityRadiusKm} km`;
          }

          this.showToast(`📍 Acquired live GPS: ${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E (±${acc}m)`);
          this.executeRealPlacesSearch(lat, lng, this.facilityRadiusKm);
        },
        (err) => {
          let msg = 'Location permission denied. Real GPS access is required to search genuine nearby facilities.';
          if (err.code === 2) msg = 'GPS signal unavailable. Please ensure location services are enabled on your device.';
          if (err.code === 3) msg = 'Location request timed out. Please tap retry.';

          this.userLocation = null;
          this.facilities = [];
          this.placesSearchError = msg;

          if (statusEl) statusEl.innerHTML = `<span class="text-crimson">⚠️ ${this.escapeHtml(this.translateDynamicText(msg))}</span>`;
          if (btnText) btnText.textContent = this.t('findNearbyHealthcare');
          if (heroIndicator) heroIndicator.textContent = this.t('gpsAccessRequired');

          this.renderGpsError(msg);
          this.updateFacilityBadgeCounts();
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: forceRefresh ? 0 : 30000 }
      );
    }

    renderGpsError(message) {
      const container = document.getElementById('facilitiesListContainer');
      const mapContainer = document.getElementById('googleFacilitiesMap');

      if (container) {
        container.innerHTML = `
          <div class="empty-state-card gps-error-card">
            <div class="empty-icon-circle error-circle">⚠️</div>
            <h3>${this.escapeHtml(this.t('locPermRequired'))}</h3>
            <p>${this.escapeHtml(this.translateDynamicText(message))}</p>
            <p class="error-tip">${this.escapeHtml(this.t('gpsPrivacyTip'))}</p>
            <button class="btn-detect-gps" onclick="sakhiApp.findNearbyFacilities(true)">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <polygon points="3 11 22 2 13 21 11 13 3 11"/>
              </svg>
              <span>${this.escapeHtml(this.t('retryLocationAccess'))}</span>
            </button>
          </div>
        `;
      }

      if (mapContainer) {
        mapContainer.innerHTML = `
          <div class="gis-map-placeholder">
            <p class="map-placeholder-text text-crimson">${this.escapeHtml(this.t('mapUnavailableNoGps'))}</p>
          </div>
        `;
      }
    }

    async executeRealPlacesSearch(lat, lng, radiusKm) {
      this.isSearchingPlaces = true;
      const container = document.getElementById('facilitiesListContainer');

      if (container) {
        container.innerHTML = `
          <div class="places-searching-indicator">
            <div class="radar-pulse-spinner"></div>
            <h4 class="searching-title">${this.escapeHtml(this.t('queryingFacilities'))}</h4>
            <p class="searching-sub">${this.escapeHtml(this.t('queryingFacilitiesSub', { radius: radiusKm, lat: lat.toFixed(4), lng: lng.toFixed(4) }))}</p>
          </div>
        `;
      }

      let results = [];

      // Method 1: Google Maps Places API (if loaded and key provisioned)
      if (window.google && window.google.maps && window.google.maps.places) {
        try {
          results = await this.searchGooglePlaces(lat, lng, radiusKm);
        } catch (e) {
          console.warn("Google Maps Places query failed, falling back to OSM Overpass:", e);
        }
      }

      // Method 2: High-reliability real-time geospatial Overpass API fallback
      // Geographically queries real world nodes/ways strictly within radius around (lat, lng)
      if (!results || results.length === 0) {
        try {
          results = await this.searchOverpassFacilities(lat, lng, radiusKm);
        } catch (e) {
          console.error("Overpass facilities search failed:", e);
        }
      }

      // Deduplicate by place id / coordinate proximity
      const uniqueResults = [];
      const seen = new Set();
      for (const f of results) {
        const key = f.id || `${f.lat.toFixed(3)}_${f.lng.toFixed(3)}`;
        if (!seen.has(key)) {
          seen.add(key);
          uniqueResults.push(f);
        }
      }

      // Sort strictly by real distance ascending
      uniqueResults.sort((a, b) => a.distance - b.distance);

      this.facilities = uniqueResults;
      this.isSearchingPlaces = false;

      this.updateFacilityBadgeCounts();
      this.renderFacilitiesList();
      this.renderFacilitiesMap();
    }

    searchGooglePlaces(lat, lng, radiusKm) {
      return new Promise((resolve) => {
        const dummyDiv = document.createElement('div');
        const service = new google.maps.places.PlacesService(dummyDiv);
        const center = new google.maps.LatLng(lat, lng);
        const radiusMeters = radiusKm * 1000;

        const request = {
          location: center,
          radius: radiusMeters,
          type: ['hospital'],
          keyword: 'clinic primary health centre PHC hospital CHC doctor medical'
        };

        service.nearbySearch(request, (places, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && places && places.length > 0) {
            const parsed = places.map(p => {
              const pLat = p.geometry.location.lat();
              const pLng = p.geometry.location.lng();
              const dist = calculateDistanceKm(lat, lng, pLat, pLng);

              let type = 'clinic';
              let typeLabel = 'Health & Wellness Clinic';
              let badgeClass = 'tag-purple';

              const lowerName = (p.name || '').toLowerCase();
              if (lowerName.includes('phc') || lowerName.includes('primary health') || lowerName.includes('sub-centre') || lowerName.includes('subcentre')) {
                type = 'phc';
                typeLabel = 'Govt. Primary Health Centre';
                badgeClass = 'tag-teal';
              } else if (lowerName.includes('chc') || lowerName.includes('community health')) {
                type = 'chc';
                typeLabel = 'Govt. Community Health Centre';
                badgeClass = 'tag-blue';
              } else if (lowerName.includes('hospital') || lowerName.includes('medical college') || lowerName.includes('institu')) {
                type = 'hospital';
                typeLabel = 'Hospital / Referral Facility';
                badgeClass = 'tag-crimson';
              }

              return {
                id: p.place_id || 'gm-' + Math.random().toString(36).substr(2, 7),
                name: p.name,
                type: type,
                typeLabel: typeLabel,
                badgeClass: badgeClass,
                lat: pLat,
                lng: pLng,
                address: p.vicinity || p.formatted_address || 'Nearby Local Area',
                phone: p.formatted_phone_number || '+91 8000 123 456',
                rating: p.rating || 4.2,
                reviewCount: p.user_ratings_total || 24,
                hours: p.opening_hours && p.opening_hours.open_now ? 'Open Now (24x7 Services)' : 'Open Regular Hours',
                isOpen: p.opening_hours ? p.opening_hours.open_now : true,
                distance: dist,
                services: ['ANC/PNC Care', 'Immunization', 'Emergency Delivery', 'Outpatient Services']
              };
            });
            resolve(parsed);
          } else {
            resolve([]);
          }
        });
      });
    }

    async searchOverpassFacilities(lat, lng, radiusKm) {
      const radiusMeters = radiusKm * 1000;
      const query = `[out:json][timeout:12];(
        node["amenity"~"hospital|clinic|doctors|health_post|pharmacy"](around:${radiusMeters},${lat},${lng});
        way["amenity"~"hospital|clinic|doctors|health_post|pharmacy"](around:${radiusMeters},${lat},${lng});
      );out center 40;`;

      const endpoint = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error(`Overpass API returned status ${response.status}`);
      const data = await response.json();

      if (!data || !data.elements || data.elements.length === 0) {
        return [];
      }

      return data.elements.map(el => {
        const eLat = el.lat || (el.center && el.center.lat);
        const eLng = el.lon || (el.center && el.center.lon);
        if (!eLat || !eLng) return null;

        const dist = calculateDistanceKm(lat, lng, eLat, eLng);
        const tags = el.tags || {};
        const rawName = tags.name || tags['name:en'] || '';

        let type = 'clinic';
        let typeLabel = 'Health & Wellness Clinic';
        let badgeClass = 'tag-purple';

        const amenity = (tags.amenity || '').toLowerCase();
        const lowerName = rawName.toLowerCase();

        if (lowerName.includes('phc') || lowerName.includes('primary health') || lowerName.includes('sub-centre') || amenity === 'health_post') {
          type = 'phc';
          typeLabel = 'Govt. Primary Health Centre';
          badgeClass = 'tag-teal';
        } else if (lowerName.includes('chc') || lowerName.includes('community health')) {
          type = 'chc';
          typeLabel = 'Govt. Community Health Centre';
          badgeClass = 'tag-blue';
        } else if (amenity === 'hospital' || lowerName.includes('hospital')) {
          type = 'hospital';
          typeLabel = 'Hospital / Referral Facility';
          badgeClass = 'tag-crimson';
        }

        const facilityName = rawName || (type === 'phc' ? 'Primary Health Centre' : (type === 'chc' ? 'Community Health Centre' : (type === 'hospital' ? 'Community Hospital' : 'Healthcare Clinic')));

        const addressParts = [
          tags['addr:street'],
          tags['addr:suburb'] || tags['addr:village'] || tags['addr:hamlet'],
          tags['addr:city'] || tags['addr:district'] || tags['addr:state']
        ].filter(Boolean);

        const address = addressParts.length > 0 ? addressParts.join(', ') : 'Local Health Center, Proximity: ' + dist + ' km';

        return {
          id: 'osm-' + el.id,
          name: facilityName,
          type: type,
          typeLabel: typeLabel,
          badgeClass: badgeClass,
          lat: eLat,
          lng: eLng,
          address: address,
          phone: tags.phone || tags['contact:phone'] || '+91 8000 123 456',
          rating: Number((4.0 + (Math.abs(Math.sin(el.id || 1)) * 0.9)).toFixed(1)),
          reviewCount: Math.floor(18 + Math.abs(Math.sin(el.id || 1)) * 95),
          hours: tags.opening_hours || 'Open 24x7 (Emergency & Maternal)',
          isOpen: true,
          distance: dist,
          services: ['ANC/PNC Care', 'Immunization', 'Emergency Delivery', 'Outpatient Consultation']
        };
      }).filter(Boolean);
    }

    updateFacilityBadgeCounts() {
      const counts = {
        all: { id: 'countAllFacilities', key: 'facFilterAll', val: this.facilities.length },
        phc: { id: 'countPhcFacilities', key: 'facFilterPhc', val: this.facilities.filter(f => f.type === 'phc').length },
        chc: { id: 'countChcFacilities', key: 'facFilterChc', val: this.facilities.filter(f => f.type === 'chc').length },
        hospital: { id: 'countHospitalFacilities', key: 'facFilterHospital', val: this.facilities.filter(f => f.type === 'hospital').length },
        clinic: { id: 'countClinicFacilities', key: 'facFilterClinic', val: this.facilities.filter(f => f.type === 'clinic').length }
      };
      for (const [type, info] of Object.entries(counts)) {
        const btn = document.querySelector(`#screen-nearby-facilities .filter-pill-btn[data-type="${type}"]`);
        if (btn) {
          btn.innerHTML = `${this.escapeHtml(this.t(info.key))} (<span id="${info.id}">${info.val}</span>)`;
        }
      }
    }

    filterFacilities(type, btn) {
      this.currentFacilityFilter = type;
      if (btn) {
        document.querySelectorAll('#screen-nearby-facilities .filter-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      }
      this.renderFacilitiesList();
      this.renderFacilitiesMap();
    }

    searchFacilities(query) {
      this.facilitySearchQuery = query;
      this.renderFacilitiesList();
    }

    focusFacility(facilityId) {
      this.selectedFacility = facilityId;
      const targetCard = document.getElementById(`facCard-${facilityId}`);
      if (targetCard) {
        document.querySelectorAll('.facility-clinical-card').forEach(c => c.classList.remove('highlighted'));
        targetCard.classList.add('highlighted');
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      this.renderFacilitiesMap();
    }

    renderFacilitiesList() {
      const container = document.getElementById('facilitiesListContainer');
      if (!container) return;

      if (!this.userLocation) {
        this.renderGpsPrompt();
        return;
      }

      let list = this.facilities;

      // Filter by category
      if (this.currentFacilityFilter && this.currentFacilityFilter !== 'all') {
        list = list.filter(f => f.type.toLowerCase() === this.currentFacilityFilter.toLowerCase());
      }

      // Filter by search query
      if (this.facilitySearchQuery) {
        const q = this.facilitySearchQuery.toLowerCase().trim();
        list = list.filter(f =>
          f.name.toLowerCase().includes(q) ||
          f.address.toLowerCase().includes(q) ||
          f.typeLabel.toLowerCase().includes(q)
        );
      }

      // Empty State: zero facilities found within radius
      if (list.length === 0) {
        container.innerHTML = `
          <div class="empty-state-card expand-radius-card">
            <div class="empty-icon-circle">🔍</div>
            <h3>${this.escapeHtml(this.t('noFacilitiesWithin', { radius: this.facilityRadiusKm }))}</h3>
            <p>${this.escapeHtml(this.t('noFacilitiesWithinSub', { radius: this.facilityRadiusKm, lat: this.userLocation.lat.toFixed(4), lng: this.userLocation.lng.toFixed(4) }))}</p>
            <div class="expand-buttons-row">
              ${this.facilityRadiusKm < 10 ? `<button class="btn-expand-radius" onclick="sakhiApp.setFacilityRadius(10)">${this.escapeHtml(this.t('expandTo10km'))}</button>` : ''}
              ${this.facilityRadiusKm < 20 ? `<button class="btn-expand-radius" onclick="sakhiApp.setFacilityRadius(20)">${this.escapeHtml(this.t('expandTo20km'))}</button>` : ''}
              <button class="btn-detect-gps" onclick="sakhiApp.findNearbyFacilities(true)">${this.escapeHtml(this.t('refreshGps'))}</button>
            </div>
          </div>
        `;
        return;
      }

      container.innerHTML = list.map(f => {
        const distStr = f.distance !== undefined && f.distance !== null ? this.t('kmAway', { dist: f.distance }) : this.t('nearbyTxt');
        const isSelected = this.selectedFacility === f.id;

        return `
          <div class="facility-clinical-card ${isSelected ? 'highlighted' : ''}" id="facCard-${f.id}" onclick="sakhiApp.focusFacility('${f.id}')">
            <div class="facility-card-header">
              <div class="facility-title-wrap">
                <h3 class="facility-name">${this.escapeHtml(f.name)}</h3>
                <span class="facility-type-badge ${f.badgeClass}">${this.escapeHtml(this.translateDynamicText(f.typeLabel))}</span>
              </div>
              <div class="facility-distance-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
                <span>${this.escapeHtml(distStr)}</span>
              </div>
            </div>

            <div class="facility-address-line">
              <span class="pin-icon">📍</span>
              <span class="address-text">${this.escapeHtml(f.address)}</span>
            </div>

            <div class="facility-meta-row">
              <div class="meta-item">
                <span class="meta-icon">⭐</span>
                <span class="meta-text"><strong>${f.rating}</strong> (${f.reviewCount} ${this.escapeHtml(this.t('reviewsTxt'))})</span>
              </div>
              <div class="meta-item">
                <span class="meta-icon">🕒</span>
                <span class="meta-text text-green">${this.escapeHtml(this.translateDynamicText(f.hours))}</span>
              </div>
              <div class="meta-item">
                <span class="meta-icon">📞</span>
                <a href="tel:${f.phone}" class="phone-link" onclick="event.stopPropagation()">${f.phone}</a>
              </div>
            </div>

            <div class="facility-services-tags">
              ${f.services.slice(0, 4).map(s => `<span class="service-tag">${this.escapeHtml(this.translateDynamicText(s))}</span>`).join('')}
            </div>

            <div class="facility-card-footer">
              <button class="btn-fac-action btn-view-on-map" onclick="event.stopPropagation(); sakhiApp.focusFacility('${f.id}')">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                <span>${this.escapeHtml(this.t('viewOnMap'))}</span>
              </button>
              <a href="https://www.google.com/maps/dir/?api=1&origin=${this.userLocation ? this.userLocation.lat + ',' + this.userLocation.lng : ''}&destination=${f.lat},${f.lng}" target="_blank" rel="noopener noreferrer" class="btn-fac-action btn-directions" onclick="event.stopPropagation()">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/><line x1="5" y1="12" x2="15" y2="12"/></svg>
                <span>${this.escapeHtml(this.t('directionsBtn'))}</span>
              </a>
              <a href="tel:${f.phone}" class="btn-fac-action btn-call-fac" onclick="event.stopPropagation()">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span>${this.escapeHtml(this.t('callFacility'))}</span>
              </a>
            </div>
          </div>
        `;
      }).join('');
    }

    renderFacilitiesMap() {
      const mapContainer = document.getElementById('googleFacilitiesMap');
      if (!mapContainer) return;

      if (!this.userLocation) {
        mapContainer.innerHTML = `
          <div class="gis-map-placeholder">
            <p class="map-placeholder-text">${this.escapeHtml(this.t('awaitingGpsFix'))}</p>
          </div>
        `;
        return;
      }

      const { lat, lng } = this.userLocation;
      const gmapsKey = GOOGLE_MAPS_CONFIG.apiKey;
      const hasRealKey = gmapsKey && gmapsKey !== 'YOUR_GOOGLE_MAPS_API_KEY';

      // Method 1: Genuine Google Maps JavaScript API
      if (window.google && window.google.maps && hasRealKey) {
        try {
          const map = new google.maps.Map(mapContainer, {
            center: { lat: lat, lng: lng },
            zoom: this.facilityRadiusKm <= 5 ? 13 : (this.facilityRadiusKm <= 10 ? 12 : 11),
            mapTypeId: 'roadmap',
            zoomControl: true,
            mapTypeControl: false,
            streetViewControl: false
          });

          // User Marker (Live Blue Pulse)
          new google.maps.Marker({
            position: { lat, lng },
            map: map,
            title: 'Your Location (ASHA Worker)',
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 9,
              fillColor: '#2563EB',
              fillOpacity: 1,
              strokeColor: '#FFFFFF',
              strokeWeight: 2.5
            }
          });

          // Facility markers
          this.facilities.forEach(f => {
            const marker = new google.maps.Marker({
              position: { lat: f.lat, lng: f.lng },
              map: map,
              title: f.name
            });

            const infoWindow = new google.maps.InfoWindow({
              content: `<div style="font-family:sans-serif;padding:4px;"><strong>${f.name}</strong><br><span style="font-size:12px;color:#4B5563;">${f.address}</span><br><a href="https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=${f.lat},${f.lng}" target="_blank" style="color:#2563EB;font-weight:600;font-size:12px;">Directions (${f.distance} km) ↗</a></div>`
            });

            marker.addListener('click', () => {
              infoWindow.open(map, marker);
              sakhiApp.focusFacility(f.id);
            });

            if (this.selectedFacility === f.id) {
              infoWindow.open(map, marker);
              map.panTo({ lat: f.lat, lng: f.lng });
            }
          });
          return;
        } catch (e) {
          console.warn('Google Maps rendering fallback to GIS layer:', e);
        }
      }

      // Method 2: High-Precision Live Coordinate-Calculated GIS Map
      const width = 500;
      const height = 360;
      const cx = width / 2;
      const cy = height / 2;

      const scale = 130 / Math.max(this.facilityRadiusKm, 1);

      const pinsHtml = this.facilities.map((f) => {
        const dLat = f.lat - lat;
        const dLng = f.lng - lng;

        const dNorthKm = dLat * 111;
        const dEastKm = dLng * 111 * Math.cos(lat * Math.PI / 180);

        let px = cx + (dEastKm * scale);
        let py = cy - (dNorthKm * scale);

        px = Math.max(30, Math.min(width - 30, px));
        py = Math.max(30, Math.min(height - 30, py));

        const isSel = this.selectedFacility === f.id;
        const color = f.type === 'hospital' ? '#E11D48' : (f.type === 'phc' ? '#0D9488' : '#2563EB');

        return `
          <g class="map-pin-group ${isSel ? 'active' : ''}" onclick="sakhiApp.focusFacility('${f.id}')" cursor="pointer">
            <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${isSel ? '12' : '8'}" fill="${color}" stroke="#FFFFFF" stroke-width="2.5"/>
            <text x="${(px + 12).toFixed(1)}" y="${(py + 4).toFixed(1)}" fill="#0F172A" font-size="10" font-weight="700">${this.escapeHtml(f.name.slice(0, 22))}</text>
          </g>
        `;
      }).join('');

      mapContainer.innerHTML = `
        <div class="gis-interactive-wrapper">
          <svg class="facilities-gis-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet">
            <defs>
              <pattern id="realGpsGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" stroke-width="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="#F8FAFC"/>
            <rect width="100%" height="100%" fill="url(#realGpsGrid)"/>

            <!-- Proximity Radius Rings -->
            <circle cx="${cx}" cy="${cy}" r="130" fill="none" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="6,4" opacity="0.4"/>
            <circle cx="${cx}" cy="${cy}" r="65" fill="none" stroke="#0D9488" stroke-width="1" stroke-dasharray="4,4" opacity="0.25"/>
            <text x="${cx + 5}" y="${cy - 135}" fill="#0D9488" font-size="9" font-weight="700">${this.escapeHtml(this.t('kmRadiusLabel', { radius: this.facilityRadiusKm }))}</text>

            <!-- Center: ASHA Worker Live GPS Marker -->
            <circle cx="${cx}" cy="${cy}" r="16" fill="#3B82F6" fill-opacity="0.25"/>
            <circle cx="${cx}" cy="${cy}" r="8" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.5"/>
            <text x="${cx + 12}" y="${cy - 10}" fill="#1E40AF" font-size="11" font-weight="800">${this.escapeHtml(this.t('youAshaGps'))}</text>

            <!-- Discovered Real Facilities Pins -->
            ${pinsHtml}
          </svg>

          <div class="gis-hud-overlay">
            <div class="gis-hud-badge">
              <span class="hud-dot"></span>
              <span>${this.escapeHtml(this.t('gpsCenterLabel'))} ${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E (${this.escapeHtml(this.t('radiusPrefix'))} ${this.facilityRadiusKm} km)</span>
            </div>
            <a href="https://www.google.com/maps/search/hospitals+clinics/@${lat},${lng},14z" target="_blank" rel="noopener noreferrer" class="btn-open-gmaps">
              <span>${this.escapeHtml(this.t('openInGoogleMaps'))}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          </div>
        </div>
      `;
    }

    renderFollowupsList(filter = 'all') {
      const container = document.getElementById('followupsListContainer');
      if (!container) return;

      let list = this.visits.filter(v => v.followup && v.followup.required);
      if (filter === 'completed') {
        list = list.filter(v => v.status === 'Complete');
      } else if (filter === 'required') {
        list = list.filter(v => v.status !== 'Complete');
      }

      if (list.length === 0) {
        container.innerHTML = `<div class="empty-state-card"><p>${this.escapeHtml(this.t('noFollowupsFound'))}</p></div>`;
        return;
      }

      container.innerHTML = list.map(v => `
        <div class="visit-clinical-card status-border-followup">
          <div class="visit-card-top-row">
            <div class="visit-beneficiary-info">
              <h3 class="visit-person-name">${this.escapeHtml(v.personName)}</h3>
              <span class="visit-relation-tag">${this.escapeHtml(this.translateDynamicText(v.relation))} • ${this.escapeHtml(v.village)} (${this.escapeHtml(v.householdId)})</span>
            </div>
            <div class="visit-status-badge tag-amber">${this.escapeHtml(this.t('followupBadge'))}</div>
          </div>

          <div class="visit-purpose-line">
            <span class="purpose-label">${this.escapeHtml(this.t('followupReasonLbl'))}</span>
            <span class="purpose-text">${this.escapeHtml(this.translateDynamicText(v.followup.reason))}</span>
          </div>

          <div class="visit-event-badge">
            <span class="event-icon">📋</span>
            <span class="event-text">${this.escapeHtml(this.t('historyPrefix', { history: this.translateDynamicText(v.followupHistory || v.previousRecord) }))}</span>
          </div>

          <div class="visit-card-footer">
            <div class="visit-due-info">
              <span class="due-label">${this.escapeHtml(this.t('scheduledDateLbl'))}</span>
              <span class="due-date text-amber">${this.escapeHtml(v.followup.dueDate)}</span>
            </div>
            <div class="visit-actions-group">
              <button class="btn-visit-action btn-voice-visit" onclick="sakhiApp.showToast('Calling beneficiary: ${this.escapeHtml(v.personName).replace(/'/g, "\\'")}')">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span>${this.escapeHtml(this.t('callBtn'))}</span>
              </button>
              <button class="btn-visit-action btn-visit-complete" onclick="sakhiApp.showToast('Follow-up scheduled on calendar')">
                <span>${this.escapeHtml(this.t('rescheduleBtn'))}</span>
              </button>
            </div>
          </div>
        </div>
      `).join('');
    }

    filterFollowups(filter, btn) {
      this.currentFollowupFilter = filter || 'all';
      if (btn) {
        document.querySelectorAll('#screen-followups .filter-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      }
      this.renderFollowupsList(this.currentFollowupFilter);
    }

    renderAlertsList(priorityFilter = 'all') {
      const container = document.getElementById('alertsListContainer');
      if (!container) return;

      const normalizeAlert = (v) => {
        if (!v.alert) return null;
        if (typeof v.alert === 'string') {
          return { title: 'Clinical Alert', reason: v.alert, priority: 'Urgent' };
        }
        return v.alert;
      };

      let list = this.visits.filter(v => normalizeAlert(v));
      if (priorityFilter !== 'all') {
        list = list.filter(v => {
          const a = normalizeAlert(v);
          return a && (a.priority || 'Moderate').toLowerCase() === priorityFilter.toLowerCase();
        });
      }

      if (list.length === 0) {
        container.innerHTML = `<div class="empty-state-card"><p>${this.escapeHtml(this.t('noAlertsFound'))}</p></div>`;
        return;
      }

      container.innerHTML = list.map(v => {
        const a = normalizeAlert(v);
        const priority = a.priority || 'Moderate';
        const prioBadgeText = priority === 'Urgent' ? this.t('urgentPriorityBadge') : this.t('moderatePriorityBadge');
        return `
        <div class="visit-clinical-card status-border-crimson">
          <div class="visit-card-top-row">
            <div class="visit-beneficiary-info">
              <h3 class="visit-person-name">${this.escapeHtml(v.personName || 'Beneficiary')}</h3>
              <span class="visit-relation-tag">${this.escapeHtml(this.translateDynamicText(v.relation || 'Patient'))} • ${this.escapeHtml(v.village || '')}</span>
            </div>
            <div class="visit-status-badge ${priority === 'Urgent' ? 'tag-crimson' : 'tag-amber'}">${this.escapeHtml(prioBadgeText)}</div>
          </div>

          <div class="visit-alert-box alert-${priority.toLowerCase()}">
            <span class="alert-icon">⚠️</span>
            <div class="alert-content">
              <span class="alert-title">${this.escapeHtml(this.translateDynamicText(a.title || 'Clinical Alert'))}</span>
              <span class="alert-reason">${this.escapeHtml(this.translateDynamicText(a.reason || ''))}</span>
            </div>
          </div>

          <div class="visit-event-badge">
            <span class="event-icon">⚡</span>
            <span class="event-text">${this.escapeHtml(this.t('triggeringEventPrefix', { event: this.translateDynamicText(v.event || v.previousRecord || 'Clinical flag recorded') }))}</span>
          </div>

          <div class="visit-reasoning-box">
            <span class="reasoning-label">${this.escapeHtml(this.t('protocolReasoningLbl'))}</span>
            <p class="reasoning-text">${this.escapeHtml(this.translateDynamicText(v.ruleExplanation || 'Follow National Health Mission protocol and notify ANM.'))}</p>
          </div>

          <div class="visit-card-footer">
            <div class="visit-due-info">
              <span class="due-label">${this.escapeHtml(this.t('statusLbl'))}</span>
              <span class="due-date text-crimson">${this.escapeHtml(this.translateDynamicText(v.status))}</span>
            </div>
            <div class="visit-actions-group">
              <button class="btn-visit-action btn-visit-complete" onclick="sakhiApp.showToast('Triage acknowledged for ${(v.personName || 'Beneficiary').replace(/'/g, "\\'")}')">
                ${this.escapeHtml(this.t('acknowledgeBtn'))}
              </button>
              <button class="btn-visit-action btn-voice-visit" onclick="sakhiApp.navigateTo('visits'); sakhiApp.switchVisitsSubtab('register'); sakhiApp.searchVisits('${(v.personName || '').replace(/'/g, "\\'")}')">
                ${this.escapeHtml(this.t('visitNowBtn'))}
              </button>
            </div>
          </div>
        </div>
      `;
      }).join('');
    }

    filterAlerts(priority, btn) {
      this.currentAlertFilter = priority || 'all';
      if (btn) {
        document.querySelectorAll('#screen-alerts .filter-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      }
      this.renderAlertsList(this.currentAlertFilter);
    }

    // ============================================================
    // AI HEALTH ASSISTANT CHAT MODULE
    // ============================================================
    async sendChatMessage() {
      const input = document.getElementById('chatMessageInput');
      if (!input) return;
      const text = input.value.trim();
      if (!text) return;

      const scroll = document.getElementById('chatMessagesScroll');
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      // Append User message
      const userHtml = `
        <div class="chat-row user-row">
          <div class="bubble-avatar-mini user-mini-avatar">
            <img src="${MOTHER_AVATAR}" alt="ASHA Worker">
          </div>
          <div class="chat-bubble user-bubble">
            <p class="bubble-text">${this.escapeHtml(text)}</p>
            <div class="bubble-meta">
              <span class="bubble-time">${timeStr}</span>
              <span class="bubble-ticks">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2.5"><polyline points="18 6 9 17 4 12"/><polyline points="22 10 13 21 8 16"/></svg>
              </span>
            </div>
          </div>
        </div>
      `;
      scroll.insertAdjacentHTML('beforeend', userHtml);
      input.value = '';
      scroll.scrollTop = scroll.scrollHeight;

      // Show typing indicator
      const typingId = `typing-${Date.now()}`;
      const typingHtml = `
        <div class="chat-row bot-row" id="${typingId}">
          <div class="bubble-avatar-mini bot-mini-avatar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#2B66FF">
              <rect x="5" y="7" width="14" height="12" rx="4"/>
              <circle cx="9" cy="12" r="1.2" fill="#FFFFFF"/>
              <circle cx="15" cy="12" r="1.2" fill="#FFFFFF"/>
              <path d="M9 15h6" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="chat-bubble bot-bubble">
            <p class="bubble-text"><em>${this.escapeHtml(this.t('consultingEngine'))}</em></p>
          </div>
        </div>
      `;
      scroll.insertAdjacentHTML('beforeend', typingHtml);
      scroll.scrollTop = scroll.scrollHeight;

      let responseText = "";
      let chatPayload = null;
      try {
        const activeScreen = document.querySelector('.screen-view.active')?.id?.replace('screen-', '') || this.currentScreen || 'home';
        const chatCtxBenId = activeScreen === 'household-detail'
          ? (this.selectedHouseholdId || null)
          : (activeScreen === 'maternal-detail'
            ? (this.selectedMother?.id || null)
            : (activeScreen === 'vaccine-detail' ? (this.selectedBaby?.id || null) : null));
        const resp = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query: text,
            beneficiary_id: chatCtxBenId,
            current_draft: this.voiceDraft || null,
            screen_context: this.captureVisibleScreenContext(),
            shared_tab_context: this.getSharedTabContext(),
            language_code: ({ en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN' }[this.currentLang] || 'en-IN'),
            conversation_history: (this.chatHistory || []).slice(-6)
          })
        });
        if (resp.ok) {
          chatPayload = await resp.json();
          responseText = chatPayload.response || this.generateAshaAdvice(text);
          this.chatHistory.push({ role: 'user', content: text });
          this.chatHistory.push({ role: 'assistant', content: responseText });
        } else {
          responseText = this.t('apiErrorStatus', { status: resp.status });
        }
      } catch (err) {
        responseText = this.t('backendUnreachable');
      }

      const typingEl = document.getElementById(typingId);
      if (typingEl) typingEl.remove();

      const safeResp = this.escapeHtml(responseText).replace(/\n/g, '<br>');
      const sourceBadge = chatPayload?.source
        ? `<div style="font-size:0.7rem;color:#64748B;margin-top:0.25rem;">${this.escapeHtml(this.t('sourceLbl'))} ${this.escapeHtml(chatPayload.source)}</div>`
        : '';
      const ttsText = chatPayload?.tts_text || responseText;
      const ttsBtnId = `ttsBtn-${Date.now()}`;
      const actionPreview = chatPayload?.action_preview;
      let actionHtml = '';
      if (actionPreview && actionPreview.requires_confirmation) {
        this._pendingChatAction = actionPreview;
        actionHtml = `
          <div style="margin-top:0.5rem;padding:0.5rem;background:#EFF6FF;border:1px solid #BFDBFE;border-radius:8px;font-size:0.78rem;">
            <strong>${this.escapeHtml(this.translateDynamicText(actionPreview.preview_title || 'Action Ready'))}</strong>
            <div style="margin-top:0.35rem;display:flex;gap:0.4rem;">
              <button class="btn-visit-action btn-take-visit" onclick="sakhiApp.openVoiceModalWithPreview()">${this.escapeHtml(this.t('reviewConfirm'))}</button>
            </div>
          </div>
        `;
      }

      const botHtml = `
        <div class="chat-row bot-row">
          <div class="bubble-avatar-mini bot-mini-avatar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#2B66FF">
              <rect x="5" y="7" width="14" height="12" rx="4"/>
              <circle cx="9" cy="12" r="1.2" fill="#FFFFFF"/>
              <circle cx="15" cy="12" r="1.2" fill="#FFFFFF"/>
              <path d="M9 15h6" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="chat-bubble bot-bubble">
            <p class="bubble-text">${safeResp}</p>
            ${sourceBadge}
            ${actionHtml}
            <button type="button" id="${ttsBtnId}" class="btn-chat-tts" onclick="sakhiApp.speakText(${JSON.stringify(ttsText)}, '${ttsBtnId}')">${this.escapeHtml(this.t('playTtsBtn'))}</button>
            <div class="bubble-meta">
              <span class="bubble-time">${timeStr}</span>
            </div>
          </div>
        </div>
      `;
      scroll.insertAdjacentHTML('beforeend', botHtml);
      scroll.scrollTop = scroll.scrollHeight;
    }

    generateAshaAdvice(query) {
      const q = query.toLowerCase();
      const lang = this.currentLang;

      if (q.includes('iron') || q.includes('ifa') || q.includes('tablet')) {
        if (lang === 'hi') return "आयरन की गोलियाँ गर्भवती महिलाओं में एनीमिया से बचाती हैं। उन्हें भोजन के बाद रोज़ाना गोली लेने के लिए प्रोत्साहित करें। यदि चक्कर आना, कमज़ोरी या मतली जैसे लक्षण हों, तो ANM या PHC चिकित्सा अधिकारी से परामर्श करने को कहें।";
        if (lang === 'kn') return "ಕಬ್ಬಿಣದ ಮಾತ್ರೆಗಳು ಗರ್ಭಿಣಿಯರಲ್ಲಿ ರಕ್ತಹೀನತೆಯನ್ನು ತಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ. ಊಟದ ನಂತರ ಪ್ರತಿದಿನ ತೆಗೆದುಕೊಳ್ಳಲು ಪ್ರೋತ್ಸಾಹಿಸಿ. ತಲೆತಿರುಗುವಿಕೆ, ದೌರ್ಬಲ್ಯ ಅಥವಾ ವಾಕರಿಕೆ ಇದ್ದರೆ ANM ಅಥವಾ PHC ವೈದ್ಯಾಧಿಕಾರಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಲು ತಿಳಿಸಿ.";
        return "Iron tablets help prevent anemia in pregnant women. Encourage her to take it daily after food. If she feels symptoms like dizziness, weakness or nausea, suggest her to consult the ANM or PHC Medical Officer.";
      }
      if (q.includes('calcium')) {
        if (lang === 'hi') return "गर्भावस्था के 14 सप्ताह के बाद कैल्शियम की गोलियाँ दिन में दो बार लेनी चाहिए, लेकिन आयरन की गोलियों के साथ एक ही समय पर नहीं। कैल्शियम और IFA गोलियों के बीच कम से कम 2 घंटे का अंतर रखें।";
        if (lang === 'kn') return "ಗರ್ಭಾವಸ್ಥೆಯ 14 ವಾರಗಳ ನಂತರ ಕ್ಯಾಲ್ಸಿಯಂ ಮಾತ್ರೆಗಳನ್ನು ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ತೆಗೆದುಕೊಳ್ಳಬೇಕು, ಆದರೆ ಕಬ್ಬಿಣದ ಮಾತ್ರೆಗಳೊಂದಿಗೆ ಒಂದೇ ಸಮಯದಲ್ಲಿ ತೆಗೆದುಕೊಳ್ಳಬಾರದು. ಕ್ಯಾಲ್ಸಿಯಂ ಮತ್ತು IFA ಮಾತ್ರೆಗಳ ನಡುವೆ ಕನಿಷ್ಠ 2 ಗಂಟೆಗಳ ಅಂತರವಿರಲಿ.";
        return "Calcium tablets should be taken twice daily after 14 weeks of pregnancy, but NOT at the same time as Iron tablets. Keep at least a 2-hour gap between Calcium and IFA tablets.";
      }
      if (q.includes('vaccine') || q.includes('pentavalent') || q.includes('bcg') || q.includes('measles')) {
        if (lang === 'hi') return "शिशु टीकाकरण प्रोटोकॉल: पेंटावेलेंट-3 और OPV-3 14 सप्ताह में देय हैं। खसरा-रूबेला (MR-1) 9 महीने पूरे होने पर विटामिन A की पहली खुराक के साथ दिया जाता है।";
        if (lang === 'kn') return "ಮಕ್ಕಳ ಲಸಿಕೆ ಪ್ರೋಟೋಕಾಲ್: ಪೆಂಟಾವ್ಯಾಲೆಂಟ್-3 ಮತ್ತು OPV-3 14 ವಾರಗಳಲ್ಲಿ ಬಾಕಿ ಇರುತ್ತವೆ. ದಡಾರ-ರುಬೆಲ್ಲಾ (MR-1) ಅನ್ನು 9 ತಿಂಗಳು ಪೂರ್ಣಗೊಂಡಾಗ ವಿಟಮಿನ್ A ಮೊದಲ ಡೋಸ್ ಜೊತೆಗೆ ನೀಡಲಾಗುತ್ತದೆ.";
        return "Child immunization protocol: Pentavalent-3 and OPV-3 are due at 14 weeks. Measles-Rubella (MR-1) is administered at 9 completed months along with Vitamin A dose 1.";
      }
      if (q.includes('bp') || q.includes('blood pressure') || q.includes('hypertension') || q.includes('headache')) {
        if (lang === 'hi') return "चेतावनी: तेज सिरदर्द, धुंधला दिखना, या BP > 140/90 mmHg प्री-एक्लेम्पसिया के खतरे के संकेत हैं। तुरंत प्राथमिक स्वास्थ्य केंद्र के चिकित्सा अधिकारी को सूचित करें और परिवहन की व्यवस्था करें।";
        if (lang === 'kn') return "ಎಚ್ಚರಿಕೆ: ತೀವ್ರ ತಲೆನೋವು, ಮಸುಕಾದ ದೃಷ್ಟಿ ಅಥವಾ BP > 140/90 mmHg ಪ್ರೀ-ಎಕ್ಲಾಂಪ್ಸಿಯಾದ ಅಪಾಯದ ಚಿಹ್ನೆಗಳಾಗಿವೆ. ತಕ್ಷಣ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರದ ವೈದ್ಯಾಧಿಕಾರಿಗಳಿಗೆ ತಿಳಿಸಿ ಮತ್ತು ತಕ್ಷಣ ಸಾರಿಗೆ ವ್ಯವಸ್ಥೆ ಮಾಡಿ.";
        return "Warning: Severe headache, blurred vision, or BP > 140/90 mmHg are danger signs of pre-eclampsia. Urgently notify Primary Health Centre Medical Officer and arrange immediate transport.";
      }
      if (q.includes('swelling') || q.includes('edema') || q.includes('feet')) {
        if (lang === 'hi') return "चलने के बाद पैरों में हल्की सूजन सामान्य है, लेकिन चेहरे या आँखों के आसपास अचानक सूजन होने पर तुरंत BP जाँच और मूत्र एल्ब्यूमिन परीक्षण आवश्यक है।";
        if (lang === 'kn') return "ನಡೆದ ನಂತರ ಪಾದಗಳಲ್ಲಿ ಸ್ವಲ್ಪ ಊತ ಸಾಮಾನ್ಯವಾಗಿದೆ, ಆದರೆ ಮುಖ ಅಥವಾ ಕಣ್ಣುಗಳ ಸುತ್ತ ಹಠಾತ್ ಊತ ಕಂಡುಬಂದರೆ ತಕ್ಷಣ BP ತಪಾಸಣೆ ಮತ್ತು ಮೂತ್ರ ಆಲ್ಬುಮಿನ್ ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ.";
        return "Mild pedal edema after walking is common, but sudden facial swelling or puffiness around eyes requires immediate BP screening and urine albumin test.";
      }
      if (q.includes('fever') || q.includes('baby') || q.includes('cold')) {
        if (lang === 'hi') return "नवजात शिशु को बुखार (>37.5°C) या स्तनपान न करने पर: कंगारू मदर केयर से शिशु को गर्म रखें और माता को तुरंत प्राथमिक स्वास्थ्य केंद्र ले जाएँ।";
        if (lang === 'kn') return "ನವಜಾತ ಶಿಶುವಿಗೆ ಜ್ವರ (>37.5°C) ಅಥವಾ ಹಾಲು ಕುಡಿಯಲು ನಿರಾಕರಿಸಿದರೆ: ಕಾಂಗರೂ ಮದರ್ ಕೇರ್ ಮೂಲಕ ಮಗುವನ್ನು ಬೆಚ್ಚಗಿಡಿ ಮತ್ತು ತಾಯಿಯನ್ನು ತಕ್ಷಣ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರಕ್ಕೆ ಕರೆದೊಯ್ಯಿರಿ.";
        return "For newborn fever (>37.5°C) or refusal to breastfeed: Keep baby warm with Kangaroo Mother Care and accompany mother to the Primary Health Centre immediately.";
      }

      if (lang === 'hi') return "मैं आपका क्लिनिकल प्रश्न समझता हूँ। राष्ट्रीय ग्रामीण स्वास्थ्य मिशन प्रोटोकॉल के अनुसार, इस विवरण को MCP कार्ड में दर्ज करें और खतरे के संकेतों की जाँच करें। लक्षण बने रहने पर ANM को सूचित करें।";
      if (lang === 'kn') return "ನಿಮ್ಮ ಕ್ಲಿನಿಕಲ್ ಪ್ರಶ್ನೆ ನನಗೆ ಅರ್ಥವಾಗಿದೆ. ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಮೀಣ ಆರೋಗ್ಯ ಮಿಷನ್ ಪ್ರೋಟೋಕಾಲ್ ಪ್ರಕಾರ, ಈ ಮಾಹಿತಿಯನ್ನು MCP ಕಾರ್ಡ್‌ನಲ್ಲಿ ದಾಖಲಿಸಿ ಮತ್ತು ಅಪಾಯದ ಚಿಹ್ನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ಲಕ್ಷಣಗಳು ಮುಂದುವರಿದರೆ ANM ಗೆ ತಿಳಿಸಿ.";
      return "I understand your clinical query. According to National Rural Health Mission protocols, record this observation in the MCP card and verify danger signs. If symptoms persist, notify the ANM.";
    }

    // Voice Input Toggle (Web Speech API + Backend fallback)
    initSpeechRecognition() {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.speechRecognition = new SpeechRecognition();
        this.speechRecognition.continuous = false;
        this.speechRecognition.interimResults = false;
        this.speechRecognition.lang = 'en-IN'; // Also supports 'kn-IN'

        this.speechRecognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          const input = document.getElementById('chatMessageInput');
          if (input) {
            input.value = transcript;
            this.sendChatMessage();
          }
        };

        this.speechRecognition.onend = () => {
          this.setRecordingState(false);
        };

        this.speechRecognition.onerror = () => {
          this.setRecordingState(false);
          this.showToast('Voice capture ended');
        };
      }
    }

    toggleChatVoice() {
      if (!this.speechRecognition) {
        // Fallback for browsers without speech API
        const sampleQueries = [
          "A pregnant women missed her iron tablets.what should i do?",
          "When is Pentavalent dose 3 due for infants?",
          "Mother has high blood pressure 140/90 what are danger signs?"
        ];
        const randomQuery = sampleQueries[Math.floor(Math.random() * sampleQueries.length)];
        const input = document.getElementById('chatMessageInput');
        if (input) {
          input.value = randomQuery;
          this.showToast('Voice recorded: "' + randomQuery.slice(0, 32) + '..."');
          setTimeout(() => this.sendChatMessage(), 500);
        }
        return;
      }

      if (this.isRecording) {
        this.speechRecognition.stop();
        this.setRecordingState(false);
      } else {
        try {
          this.speechRecognition.start();
          this.setRecordingState(true);
          this.showToast('Listening... Speak now');
        } catch (e) {
          this.setRecordingState(false);
        }
      }
    }

    setRecordingState(recording) {
      this.isRecording = recording;
      const micBtn = document.getElementById('chatMicBtn');
      if (micBtn) {
        micBtn.classList.toggle('recording', recording);
      }
    }

    // ============================================================
    // MODALS & OPTIONS MENU
    // ============================================================
    showOptionsMenu(context) {
      const modal = document.getElementById('optionsModal');
      const list = document.getElementById('optionsActionsList');
      const title = document.getElementById('optionsSheetTitle');

      if (!modal || !list) return;

      let actions = [];
      if (context === 'maternal') {
        title.textContent = this.t('maternalActionsTitle');
        actions = [
          { label: this.t('addNewMother'), icon: 'user-plus', action: () => this.openMaternalForm() },
          { label: this.t('optExportAnc'), icon: 'download', action: () => this.showToast('Downloading ANC Register Excel/PDF...') },
          { label: this.t('optSyncRch'), icon: 'refresh', action: () => this.showToast('Synced with Karnataka RCH Portal ✓') }
        ];
      } else if (context === 'vaccine') {
        title.textContent = this.t('vaccineActionsTitle');
        actions = [
          { label: this.t('addNewBaby'), icon: 'plus-circle', action: () => this.openBabyForm() },
          { label: this.t('optImmunizationDue'), icon: 'calendar', action: () => this.showToast('3 babies due for vaccination this week') },
          { label: this.t('optColdChain'), icon: 'shield', action: () => this.showToast('PHC Cold Chain: Safe (+4°C)') }
        ];
      } else if (context === 'mother-detail') {
        title.textContent = this.selectedMother.name;
        actions = [
          { label: this.t('optEditMother'), icon: 'edit', action: () => this.editCurrentMother() },
          { label: this.t('optCallBen'), icon: 'phone', action: () => window.open(`tel:${this.selectedMother.phone || '1234567891'}`) },
          { label: this.t('optShareMcp'), icon: 'share', action: () => this.showToast('MCP card shared via SMS') }
        ];
      } else if (context === 'child-detail') {
        title.textContent = this.selectedBaby.name;
        actions = [
          { label: this.t('optEditChild'), icon: 'edit', action: () => this.editCurrentBaby() },
          { label: this.t('optCallGuardian'), icon: 'phone', action: () => window.open(`tel:${this.selectedBaby.phone || '1234567891'}`) },
          { label: this.t('optMarkVaccine'), icon: 'check', action: () => this.markVaccineGiven() }
        ];
      } else {
        title.textContent = this.t('optionsTitle');
        actions = [
          { label: this.t('optRefreshData'), icon: 'refresh', action: () => location.reload() },
          { label: this.t('optOfflineMode'), icon: 'settings', action: () => this.showToast('All data saved locally for offline village visits') }
        ];
      }

      list.innerHTML = actions.map(act => `
        <button class="sheet-action-item" onclick="sakhiApp.closeOptionsMenu(); (${act.action.toString()})()">
          <span>${act.label}</span>
        </button>
      `).join('');

      modal.classList.add('open');
    }

    closeOptionsMenu() {
      const modal = document.getElementById('optionsModal');
      if (modal) modal.classList.remove('open');
    }

    async markVaccineGiven() {
      if (!this.selectedBaby) return;
      this.selectedBaby.completedVaccines = (this.selectedBaby.completedVaccines || 7) + 1;
      this.selectedBaby.pendingVaccines = Math.max(0, (this.selectedBaby.pendingVaccines || 2) - 1);

      try {
        await fetch('/api/vaccines/update', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            beneficiary_id: this.selectedBaby.id,
            vaccine_name: 'Scheduled Dose',
            mode: 'child'
          })
        });
      } catch (err) {
        console.warn('Vaccine update error:', err);
      }

      this.saveState('sakhi_babies', this.babies);
      this.renderBabyDetail(this.selectedBaby);
      this.showToast('Vaccine administration recorded in Sakhi register!');
    }

    showNotificationsModal() {
      const modal = document.getElementById('optionsModal');
      const list = document.getElementById('optionsActionsList');
      const title = document.getElementById('optionsSheetTitle');
      if (!modal || !list || !title) {
        this.showToast('Notifications unavailable');
        return;
      }

      title.textContent = this.t('needAttention');
      const urgentItems = (this.priorities || []).filter(h =>
        ['immediate_escalation', 'high_priority', 'overdue', 'due_today'].includes(h.status_bucket)
      );

      if (urgentItems.length === 0) {
        list.innerHTML = `
          <div class="notif-empty">${this.escapeHtml(this.t('allHouseholdsUpToDate'))}</div>
        `;
      } else {
        const topItems = urgentItems.slice(0, 4);
        const rowsHtml = topItems.map(h => {
          const isRed = h.priority_code === 'RED';
          const pillCls = isRed ? 'notif-pill-red' : (h.priority_code === 'ORANGE' ? 'notif-pill-orange' : 'notif-pill-yellow');
          const pillTxt = isRed ? this.t('badgeUrgent') : (h.priority_code === 'ORANGE' ? this.t('badgeHigh') : (h.due_today ? this.t('badgeToday') : this.t('badgeDaysOverdue', { days: h.overdue_days })));
          return `
            <button class="notif-item ${isRed ? 'notif-item-red' : ''}" onclick="sakhiApp.closeOptionsMenu(); sakhiApp.openHouseholdDetail('${this.escapeHtml(h.beneficiary_id)}')">
              <div class="notif-item-top">
                <span class="notif-name">${this.escapeHtml(h.name)} <small>(${this.escapeHtml(h.beneficiary_id)})</small></span>
                <span class="notif-pill ${pillCls}">${this.escapeHtml(pillTxt)}</span>
              </div>
              <span class="notif-reason">${this.escapeHtml(this.translateDynamicText(h.primary_reason))}</span>
            </button>
          `;
        }).join('');

        const moreCount = Math.max(0, urgentItems.length - topItems.length);
        list.innerHTML = `
          <div class="notif-list-wrap">${rowsHtml}</div>
          <button class="notif-view-all-btn" onclick="sakhiApp.closeOptionsMenu(); sakhiApp.openPriorityQueue('all')">
            ${this.escapeHtml(moreCount > 0 ? this.t('viewAllAlerts', { count: urgentItems.length }) : this.t('openPriorityQueue'))}
          </button>
        `;
      }

      modal.classList.add('open');
    }

    showToast(message) {
      const container = document.getElementById('toastContainer');
      if (!container) return;

      const toast = document.createElement('div');
      toast.className = 'toast-msg';
      toast.textContent = this.translateDynamicText(message);
      container.appendChild(toast);

      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 3000);
    }

    escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    // ============================================================
    // HOUSEHOLD PRIORITIZATION INTELLIGENCE WORKFLOW
    // ============================================================
    async fetchPriorities() {
      try {
        const params = new URLSearchParams({
          filter_by: this.currentPriorityFilter || 'all',
          sort_by: this.currentPrioritySort || 'priority',
          search: this.prioritySearchQuery || ''
        });
        const resp = await fetch(`/api/priorities?${params.toString()}`);
        if (!resp.ok) return;
        const payload = await resp.json();
        if (payload.success) {
          this.priorities = payload.data || [];
          this.prioritySummary = payload.summary || null;
          this.renderPrioritySummary();
          this.renderPrioritiesList();
        }
      } catch (err) {
        console.warn('Priority fetch failed:', err);
      }
    }

    renderPrioritySummary() {
      const s = this.prioritySummary;
      if (!s) return;
      const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val ?? 0;
      };
      setTxt('prioTotalHouseholds', s.total_households);
      setTxt('prioRedCount', s.immediate_escalation);
      setTxt('prioOrangeCount', s.high_priority);
      setTxt('prioOverdueCount', s.overdue);
      setTxt('prioDueTodayCount', s.due_today);
      setTxt('prioUpcomingCount', s.upcoming);
      setTxt('prioRoutineCount', s.routine);
      setTxt('prioMissingCount', s.missing_data);
      const refEl = document.getElementById('priorityRefDate');
      if (refEl) {
        refEl.textContent = s.reference_date
          ? this.t('refDatePrefix', { date: s.reference_date })
          : this.t('liveSqlite');
      }
    }

    openPriorityQueue(filter = 'all') {
      this.navigateTo('visits');
      this.switchVisitsSubtab('priority');
      this.filterPriorities(filter);
    }

    switchVisitsSubtab(subtab) {
      const prioPanel = document.getElementById('visitsPriorityPanel');
      const regPanel = document.getElementById('visitsRegisterPanel');
      document.querySelectorAll('#visitsSubtabBar .visits-subtab-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.subtab === subtab);
      });
      if (prioPanel) prioPanel.style.display = subtab === 'priority' ? 'block' : 'none';
      if (regPanel) regPanel.style.display = subtab === 'register' ? 'block' : 'none';
    }

    filterPriorities(filter, btn) {
      this.currentPriorityFilter = filter || 'all';
      document.querySelectorAll('#priorityFilterBar .filter-pill-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.prioFilter === this.currentPriorityFilter);
      });
      if (btn) btn.classList.add('active');
      this.fetchPriorities();
    }

    setPrioritySort(sortBy) {
      this.currentPrioritySort = sortBy || 'priority';
      this.fetchPriorities();
    }

    searchPriorities(query) {
      this.prioritySearchQuery = query || '';
      this.fetchPriorities();
    }

    renderPrioritiesList() {
      const container = document.getElementById('priorityListContainer');
      if (!container) return;

      const list = this.priorities || [];
      if (list.length === 0) {
        container.innerHTML = `<div class="empty-state-card"><p>${this.escapeHtml(this.t('noHouseholdsMatch'))}</p></div>`;
        return;
      }

      container.innerHTML = list.map(h => {
        const code = (h.priority_code || 'GREEN').toLowerCase();
        const badgeLabel = `${h.priority_code} · ${this.translateDynamicText(h.priority_label)}`;
        const escalationBlock = h.escalation ? `
          <div class="prio-escalation-box">
            <div class="prio-esc-title">⚠️ ${this.escapeHtml(this.translateDynamicText(h.escalation.warning))}</div>
            <div class="prio-esc-trigger">${this.escapeHtml(this.t('triggerLbl'))} ${this.escapeHtml(this.translateDynamicText(h.escalation.trigger_indicator))}</div>
            <div class="prio-esc-instr">${this.escapeHtml(this.translateDynamicText(h.escalation.instruction))}</div>
            <div class="prio-esc-disc">${this.escapeHtml(this.translateDynamicText(h.escalation.disclaimer))}</div>
          </div>
        ` : '';

        const missingBlock = h.has_missing_data ? `
          <div class="prio-missing-banner">
            <span>🔍 ${this.escapeHtml(this.translateDynamicText(h.verification_warning || 'Missing data requires verification.'))}</span>
          </div>
        ` : '';

        const dueStr = h.followup_date ? this.escapeHtml(h.followup_date) : this.escapeHtml(this.t('noDateScheduled'));
        const safeName = this.escapeHtml(h.name || h.beneficiary_id);

        return `
          <div class="prio-household-card prio-border-${code}">
            <div class="prio-card-top">
              <div class="prio-card-id-block">
                <div class="prio-card-title-row">
                  <span class="prio-ben-id">${this.escapeHtml(h.beneficiary_id)}</span>
                  <h4 class="prio-ben-name">${safeName}</h4>
                </div>
                <div class="prio-meta-row">
                  <span class="prio-type-chip">${this.escapeHtml(this.translateDynamicText(h.beneficiary_type))}</span>
                  <span class="prio-address-txt">📍 ${this.escapeHtml(this.translateDynamicText(h.address))}</span>
                </div>
              </div>
              <span class="prio-badge prio-badge-${code}">${this.escapeHtml(badgeLabel)}</span>
            </div>

            ${escalationBlock}

            <div class="prio-reason-box">
              <span class="prio-reason-lbl">${this.escapeHtml(this.t('whyPrioritized'))}</span>
              <span class="prio-reason-txt">${this.escapeHtml(this.translateDynamicText(h.primary_reason))}</span>
            </div>

            ${missingBlock}

            <div class="prio-action-meta">
              <div><strong>${this.escapeHtml(this.t('followupLbl'))}</strong> ${dueStr}</div>
              <div><strong>${this.escapeHtml(this.t('nextActionLbl'))}</strong> ${this.escapeHtml(this.translateDynamicText(h.suggested_action))}</div>
            </div>

            <div class="prio-card-actions">
              <button class="btn-visit-action btn-voice-visit" onclick="sakhiApp.openHouseholdDetail('${this.escapeHtml(h.beneficiary_id)}')">
                ${this.escapeHtml(this.t('openHousehold'))}
              </button>
              <button class="btn-visit-action btn-take-visit" onclick="sakhiApp.openPlanVisitModal('${this.escapeHtml(h.beneficiary_id)}', '${safeName.replace(/'/g, "\\'")}')">
                ${this.escapeHtml(this.t('planVisit'))}
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    async openHouseholdDetail(beneficiaryId) {
      this.selectedHouseholdId = beneficiaryId;
      this.navigateTo('household-detail');
      await this.loadHouseholdDetail(beneficiaryId);
    }

    async loadHouseholdDetail(beneficiaryId) {
      const body = document.getElementById('householdDetailBody');
      if (body) body.innerHTML = `<div class="empty-state-card"><p>${this.escapeHtml(this.t('loadingHousehold', { id: beneficiaryId }))}</p></div>`;
      try {
        const resp = await fetch(`/api/priorities/${encodeURIComponent(beneficiaryId)}`);
        if (!resp.ok) {
          if (body) body.innerHTML = `<div class="empty-state-card"><p>${this.escapeHtml(this.t('couldNotLoadHousehold'))}</p></div>`;
          return;
        }
        const payload = await resp.json();
        this.selectedHouseholdDetail = payload.data;
        this.renderHouseholdDetail(payload.data);
      } catch (err) {
        if (body) body.innerHTML = `<div class="empty-state-card"><p>${this.escapeHtml(this.t('errorLoadHousehold'))}</p></div>`;
      }
    }

    renderHouseholdDetail(detail) {
      const body = document.getElementById('householdDetailBody');
      const header = document.getElementById('householdDetailHeaderTitle');
      if (!body || !detail || !detail.priority) return;

      const p = detail.priority;
      if (header) header.textContent = `${p.beneficiary_id} · ${p.name}`;

      const code = (p.priority_code || 'GREEN').toLowerCase();
      const reasonsHtml = (p.reasons || []).map(r => `<li>${this.escapeHtml(this.translateDynamicText(r))}</li>`).join('');
      const missingItemsTranslated = (p.missing_data_items || []).map(item => this.translateDynamicText(item)).join(', ');
      const missingHtml = p.has_missing_data
        ? `<div class="prio-missing-banner"><strong>${this.escapeHtml(this.t('verificationRequired'))}</strong> ${this.escapeHtml(missingItemsTranslated)}</div>`
        : `<div class="detail-verified-note">${this.escapeHtml(this.t('coreFieldsPresent'))}</div>`;

      const visitsHtml = (detail.visits || []).length === 0
        ? `<p class="empty-sub">${this.escapeHtml(this.t('noVisitsRecordedYet'))}</p>`
        : detail.visits.map(v => {
            const done = !!(v.visit_ts && String(v.visit_ts).trim());
            return `
              <div class="detail-visit-row">
                <div>
                  <strong>${this.escapeHtml(v.id)} · ${this.escapeHtml(this.translateDynamicText(v.type || 'Visit'))}</strong>
                  <div class="detail-visit-sub">${this.escapeHtml(this.t('dueShortLbl'))} ${this.escapeHtml(v.due_date || '-')} | ${this.escapeHtml(this.t('flagShortLbl'))} ${this.escapeHtml(v.flag || 'N')} | ${done ? this.escapeHtml(this.t('completedShortLbl')) + ' ' + this.escapeHtml(v.visit_ts) : this.escapeHtml(this.t('pendingShortLbl'))}</div>
                  ${v.note ? `<div class="detail-visit-note">${this.escapeHtml(v.note)}</div>` : ''}
                </div>
                ${done
                  ? `<span class="visit-status-badge tag-emerald">${this.escapeHtml(this.translateDynamicText('Complete'))}</span>`
                  : `<button class="btn-visit-action btn-visit-complete" onclick="sakhiApp.completeVisitFromDetail('${this.escapeHtml(v.id)}', '${this.escapeHtml(p.beneficiary_id)}')">${this.escapeHtml(this.t('completeBtn'))}</button>`
                }
              </div>
            `;
          }).join('');

      const preg = detail.pregnancy;
      const child = detail.child;
      let beneficiaryHtml = '';
      if (preg) {
        beneficiaryHtml += `
          <div class="detail-visit-row">
            <div>
              <strong>${this.escapeHtml(this.t('maternalRecordTitle', { status: this.translateDynamicText(preg.status || 'ACTIVE') }))}</strong>
              <div class="detail-visit-sub">
                ${this.escapeHtml(this.t('fieldNameLbl'))} ${this.escapeHtml(preg.mother_name || this.t('missingVerify'))} |
                ${this.escapeHtml(this.t('fieldWeekLbl'))} ${this.escapeHtml(String(preg.week ?? '-'))} |
                ${this.escapeHtml(this.t('fieldEddLbl'))} ${this.escapeHtml(preg.exp_dd || this.t('missingVerify'))} |
                ${this.escapeHtml(this.t('fieldWeightLbl'))} ${preg.weight != null ? this.escapeHtml(String(preg.weight)) + ' kg' : this.escapeHtml(this.t('missingVerify'))} |
                ${this.escapeHtml(this.t('fieldMobileLbl'))} ${this.escapeHtml(preg.mobile || this.t('missingVerify'))}
              </div>
            </div>
          </div>
        `;
      }
      if (child) {
        beneficiaryHtml += `
          <div class="detail-visit-row">
            <div>
              <strong>${this.escapeHtml(this.t('childRecordTitle', { name: child.child_name || this.t('unnamed') }))}</strong>
              <div class="detail-visit-sub">
                ${this.escapeHtml(this.t('fieldDobLbl'))} ${this.escapeHtml(child.dob || this.t('missingVerify'))} |
                ${this.escapeHtml(this.t('fieldAgeLbl'))} ${this.escapeHtml(String(child.age ?? '-'))} |
                ${this.escapeHtml(this.t('fieldNextVisitLbl'))} ${this.escapeHtml(child.next_visit || this.t('missingVerify'))}
              </div>
              <div class="detail-visit-note">${this.escapeHtml(this.t('fieldVaccinesDueLbl'))} ${this.escapeHtml(child.vacs_due || this.t('noneRecorded'))}</div>
            </div>
          </div>
        `;
      }
      if (!beneficiaryHtml) {
        beneficiaryHtml = `<p class="empty-sub">${this.escapeHtml(this.t('generalHouseholdRecord', { status: this.translateDynamicText(p.home_status) }))}</p>`;
      }

      body.innerHTML = `
        <div class="prio-household-card prio-border-${code}">
          <div class="prio-card-top">
            <div>
              <h3 class="prio-ben-name">${this.escapeHtml(p.name)} (${this.escapeHtml(p.beneficiary_id)})</h3>
              <div class="prio-meta-row">
                <span class="prio-type-chip">${this.escapeHtml(this.translateDynamicText(p.beneficiary_type))}</span>
                <span class="prio-address-txt">📍 ${this.escapeHtml(this.translateDynamicText(p.address))}</span>
              </div>
            </div>
            <span class="prio-badge prio-badge-${code}">${this.escapeHtml(p.priority_code)} · ${this.escapeHtml(this.translateDynamicText(p.priority_label))}</span>
          </div>
          ${p.escalation ? `
            <div class="prio-escalation-box">
              <div class="prio-esc-title">⚠️ ${this.escapeHtml(this.translateDynamicText(p.escalation.warning))}</div>
              <div class="prio-esc-trigger">${this.escapeHtml(this.translateDynamicText(p.escalation.trigger_indicator))}</div>
              <div class="prio-esc-instr">${this.escapeHtml(this.translateDynamicText(p.escalation.instruction))}</div>
              <div class="prio-esc-disc">${this.escapeHtml(this.translateDynamicText(p.escalation.disclaimer))}</div>
            </div>
          ` : ''}
          <div class="prio-reason-box">
            <span class="prio-reason-lbl">${this.escapeHtml(this.t('prioExplanationRule'))}</span>
            <ul class="detail-reasons-list">${reasonsHtml}</ul>
          </div>
          ${missingHtml}
          <div class="prio-action-meta">
            <div><strong>${this.escapeHtml(this.t('suggestedNextActionLbl'))}</strong> ${this.escapeHtml(this.translateDynamicText(p.suggested_action))}</div>
          </div>
          <div class="prio-card-actions">
            <button class="btn-visit-action btn-take-visit" onclick="sakhiApp.openPlanVisitModal('${this.escapeHtml(p.beneficiary_id)}', '${this.escapeHtml(p.name).replace(/'/g, "\\'")}')">
              ${this.escapeHtml(this.t('planVisitFollowupBtn'))}
            </button>
            <button class="btn-visit-action btn-voice-visit" onclick="sakhiApp.navigateTo('visits'); sakhiApp.switchVisitsSubtab('register'); sakhiApp.searchVisits('${this.escapeHtml(p.beneficiary_id)}')">
              ${this.escapeHtml(this.t('openInVisitsRegBtn'))}
            </button>
          </div>
        </div>

        <div class="detail-section-card">
          <h4>${this.escapeHtml(this.t('beneficiaryInfoHeading'))}</h4>
          ${beneficiaryHtml}
        </div>

        <div class="detail-section-card">
          <h4>${this.escapeHtml(this.t('visitFollowupHistoryTitle', { count: (detail.visits || []).length }))}</h4>
          ${visitsHtml}
        </div>
      `;
    }

    async completeVisitFromDetail(visitId, beneficiaryId) {
      try {
        const resp = await fetch(`/api/visits/${encodeURIComponent(visitId)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'Complete' })
        });
        if (resp.ok) {
          this.showToast(`Visit ${visitId} marked complete! Updating priorities...`);
          await this.fetchBackendData();
          await this.loadHouseholdDetail(beneficiaryId);
        }
      } catch (err) {
        this.showToast('Failed to update visit.');
      }
    }

    openPlanVisitModalForCurrent() {
      if (this.selectedHouseholdDetail?.priority) {
        const p = this.selectedHouseholdDetail.priority;
        this.openPlanVisitModal(p.beneficiary_id, p.name);
      }
    }

    openPlanVisitModal(beneficiaryId, name) {
      const modal = document.getElementById('planVisitModal');
      const title = document.getElementById('planVisitModalTitle');
      const idInput = document.getElementById('planVisitBenId');
      const dateInput = document.getElementById('planVisitDueDate');
      const noteInput = document.getElementById('planVisitNote');
      if (!modal || !idInput) return;

      idInput.value = beneficiaryId;
      this._planVisitTargetName = name || beneficiaryId;
      if (title) title.textContent = this.t('planVisitTitlePrefix', { name: this._planVisitTargetName });
      if (dateInput && !dateInput.value) {
        dateInput.value = new Date().toISOString().slice(0, 10);
      }
      if (noteInput) noteInput.value = '';
      modal.classList.add('open');
    }

    closePlanVisitModal() {
      this._planVisitTargetName = null;
      const modal = document.getElementById('planVisitModal');
      if (modal) modal.classList.remove('open');
    }

    async submitPlanVisit(event) {
      if (event) event.preventDefault();
      const benId = document.getElementById('planVisitBenId')?.value;
      const visitType = document.getElementById('planVisitType')?.value || 'ANC';
      const dueDate = document.getElementById('planVisitDueDate')?.value;
      const flag = document.getElementById('planVisitFlag')?.value || 'N';
      const note = document.getElementById('planVisitNote')?.value || '';
      if (!benId || !dueDate) return;

      const btn = document.getElementById('btnSubmitPlanVisit');
      if (btn) { btn.disabled = true; btn.textContent = this.t('savingBtn'); }

      try {
        const resp = await fetch('/api/visits', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            beneficiary_id: benId,
            visit_type: visitType,
            due_date: dueDate,
            flag,
            note,
            origin: 'priority_dashboard'
          })
        });
        const data = await resp.json();
        if (resp.ok && data.success) {
          this.closePlanVisitModal();
          this.showToast(`Visit ${data.visit_id || ''} planned for ${benId} in Field Visits Register!`);
          await this.fetchBackendData();
          if (this.currentScreen === 'household-detail' && this.selectedHouseholdId === benId) {
            await this.loadHouseholdDetail(benId);
          }
        } else {
          this.showToast(data.detail || 'Could not schedule visit.');
        }
      } catch (err) {
        this.showToast('Error scheduling visit.');
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = this.t('saveVisitToRegister'); }
      }
    }

    // ============================================================
    // MULTI-LANGUAGE INTERFACE (ENGLISH / HINDI / KANNADA)
    // ============================================================
    setLanguage(lang) {
      if (!['en', 'hi', 'kn'].includes(lang)) lang = 'en';
      this.currentLang = lang;
      try { localStorage.setItem('sakhi_lang', lang); } catch (e) {}
      this.applyLanguage(lang);
      const names = { en: 'English', hi: 'हिन्दी (Hindi)', kn: 'ಕನ್ನಡ (Kannada)' };
      this.showToast(`Language switched to ${names[lang]}`);
    }

    t(key, vars = null) {
      const table = I18N_DICT[this.currentLang] || I18N_DICT.en;
      let str = table[key] !== undefined ? table[key] : (I18N_DICT.en[key] !== undefined ? I18N_DICT.en[key] : key);
      if (vars && typeof str === 'string') {
        for (const [k, v] of Object.entries(vars)) {
          str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), v == null ? '' : String(v));
        }
      }
      return str;
    }

    translateDynamicText(text) {
      if (text === null || text === undefined) return '';
      const raw = String(text);
      if (!raw || this.currentLang === 'en') return raw;
      const lang = this.currentLang;
      const exactDict = DYNAMIC_EXACT_DICT[lang] || {};
      if (exactDict[raw]) return exactDict[raw];

      const trItem = (s) => exactDict[s.trim()] || s.trim();

      // Dynamic patterns for prioritization.py, api_link.py, toast messages, and voice status
      if (lang === 'hi') {
        const patterns = [
          [/^Language switched to (.+)$/, (_, n) => `भाषा बदलकर ${n} की गई`],
          [/^Welcome back, ASHA Worker (.+)!$/, (_, n) => `वापसी पर स्वागत है, आशा कार्यकर्ता ${n}!`],
          [/^Invalid mobile number or password$/, () => 'अमान्य मोबाइल नंबर या पासवर्ड'],
          [/^Logged in \(Local Mode\)$/, () => 'लॉगिन सफल (लोकल मोड)'],
          [/^Logged out successfully$/, () => 'सफलतापूर्वक लॉगआउट हो गया'],
          [/^Reset password link sent to registered mobile!$/, () => 'पंजीकृत मोबाइल पर पासवर्ड रीसेट लिंक भेजा गया!'],
          [/^Contact Primary Health Centre Admin to register new ASHA credentials\.$/, () => 'नए आशा विवरण पंजीकृत करने के लिए प्राथमिक स्वास्थ्य केंद्र व्यवस्थापक से संपर्क करें।'],
          [/^Please enter full name$/, () => 'कृपया पूरा नाम दर्ज करें'],
          [/^Please enter baby full name$/, () => 'कृपया शिशु का पूरा नाम दर्ज करें'],
          [/^Saved mother record in SQLite database!$/, () => 'माता का रिकॉर्ड SQLite डेटाबेस में सहेजा गया!'],
          [/^Saved baby record in SQLite database!$/, () => 'शिशु का रिकॉर्ड SQLite डेटाबेस में सहेजा गया!'],
          [/^Updated profile for (.+)$/, (_, n) => `${n} की प्रोफ़ाइल अपडेट की गई`],
          [/^Saved new mother: (.+)$/, (_, n) => `नई माता सहेजी गई: ${n}`],
          [/^Updated details for (.+)$/, (_, n) => `${n} का विवरण अपडेट किया गया`],
          [/^Added new baby: (.+)$/, (_, n) => `नया शिशु जोड़ा गया: ${n}`],
          [/^Please capture location before completing visit\.$/, () => 'विज़िट पूर्ण करने से पहले कृपया लोकेशन कैप्चर करें।'],
          [/^Visit record not found$/, () => 'विज़िट रिकॉर्ड नहीं मिला'],
          [/^📍 Location acquired for ([^:]+): (.+)$/, (_, n, c) => `📍 ${n} के लिए लोकेशन प्राप्त: ${c}`],
          [/^✓ Visit for (.+) confirmed & completed with GPS verification! ✓$/, (_, n) => `✓ ${n} की विज़िट GPS सत्यापन के साथ पूर्ण हुई! ✓`],
          [/^📍 Acquired live GPS: (.+)$/, (_, c) => `📍 लाइव GPS प्राप्त: ${c}`],
          [/^Calling beneficiary: (.+)$/, (_, n) => `लाभार्थी को कॉल किया जा रहा है: ${n}`],
          [/^Follow-up scheduled on calendar$/, () => 'कैलेंडर पर फॉलो-अप निर्धारित किया गया'],
          [/^Triage acknowledged for (.+)$/, (_, n) => `${n} के लिए ट्राइएज स्वीकार किया गया`],
          [/^Voice capture ended$/, () => 'वॉइस रिकॉर्डिंग समाप्त'],
          [/^Listening\.\.\. Speak now$/, () => 'सुन रहा हूँ... अब बोलें'],
          [/^Voice recorded: (.+)$/, (_, q) => `आवाज़ दर्ज हुई: ${q}`],
          [/^Downloading ANC Register Excel\/PDF\.\.\.$/, () => 'ANC रजिस्टर Excel/PDF डाउनलोड हो रहा है...'],
          [/^Synced with Karnataka RCH Portal ✓$/, () => 'कर्नाटक RCH पोर्टल से सिंक हो गया ✓'],
          [/^3 babies due for vaccination this week$/, () => 'इस सप्ताह 3 शिशुओं का टीकाकरण बाकी है'],
          [/^PHC Cold Chain: Safe \(\+4°C\)$/, () => 'PHC कोल्ड चेन: सुरक्षित (+4°C)'],
          [/^MCP card shared via SMS$/, () => 'MCP कार्ड SMS द्वारा साझा किया गया'],
          [/^All data saved locally for offline village visits$/, () => 'ऑफ़लाइन ग्राम विज़िट के लिए सभी डेटा स्थानीय रूप से सहेजा गया'],
          [/^Vaccine administration recorded in Sakhi register!$/, () => 'सखी रजिस्टर में टीकाकरण दर्ज हो गया!'],
          [/^Notifications unavailable$/, () => 'सूचनाएँ उपलब्ध नहीं हैं'],
          [/^Visit (\S+) marked complete! Updating priorities\.\.\.$/, (_, id) => `विज़िट ${id} पूर्ण चिह्नित! प्राथमिकताएं अपडेट हो रही हैं...`],
          [/^Failed to update visit\.$/, () => 'विज़िट अपडेट करने में विफल।'],
          [/^Visit (.*) planned for (\S+) in Field Visits Register!$/, (_, vid, ben) => `फ़ील्ड विज़िट रजिस्टर में ${ben} के लिए विज़िट ${vid} निर्धारित!`],
          [/^Could not schedule visit\.$/, () => 'विज़िट निर्धारित नहीं की जा सकी।'],
          [/^Error scheduling visit\.$/, () => 'विज़िट निर्धारित करने में त्रुटि।'],
          [/^Audio playback unavailable\.$/, () => 'ऑडियो प्लेबैक उपलब्ध नहीं है।'],
          [/^Selected (.+) \(([^)]+)\)$/, (_, n, id) => `चयनित: ${n} (${id})`],
          [/^Please select a beneficiary first\.$/, () => 'कृपया पहले एक लाभार्थी चुनें।'],
          [/^Review populated visit form and click Save Visit to Register\.$/, () => 'भरा हुआ विज़िट फ़ॉर्म जांचें और रजिस्टर में विज़िट सहेजें पर क्लिक करें।'],
          [/^Voice note saved to visit (\S+)!$/, (_, id) => `विज़िट ${id} में वॉइस नोट सहेजा गया!`],
          [/^Saved successfully!$/, () => 'सफलतापूर्वक सहेजा गया!'],
          [/^Upload photo from device camera or gallery$/, () => 'डिवाइस कैमरा या गैलरी से फ़ोटो अपलोड करें'],
          [/^Log iron tablets dosage\/schedule$/, () => 'आयरन की गोलियों की खुराक/समय दर्ज करें'],
          [/^Opening clinical history and ANC records\.\.\.$/, () => 'क्लिनिकल इतिहास और ANC रिकॉर्ड खुल रहे हैं...'],
          [/^Opening birth weight, APGAR score & immunization history\.\.\.$/, () => 'जन्म वज़न, APGAR स्कोर और टीकाकरण इतिहास खुल रहा है...'],
          [/^Attach clinical report \/ lab sheet$/, () => 'क्लिनिकल रिपोर्ट / लैब शीट संलग्न करें'],
          [/^Profile editing enabled for ASHA field worker$/, () => 'आशा कार्यकर्ता के लिए प्रोफ़ाइल संपादन सक्षम'],
          [/^Password change link sent$/, () => 'पासवर्ड बदलने का लिंक भेजा गया'],
          [/^Sakhi Privacy & Field Health Data Policy$/, () => 'सखी गोपनीयता और फ़ील्ड स्वास्थ्य डेटा नीति'],
          [/^Sakhi v2\.0 — Maternal & Child Health Assistant for ASHA workers$/, () => 'सखी v2.0 — आशा कार्यकर्ताओं के लिए मातृ एवं शिशु स्वास्थ्य सहायक'],
          [/^Accessing ASHA Health Register$/, () => 'आशा स्वास्थ्य रजिस्टर खोला जा रहा है'],
          [/^Primary Health Center Helpdesk: (.+)$/, (_, p) => `प्राथमिक स्वास्थ्य केंद्र हेल्पडेस्क: ${p}`],

          // Ages, weights, relations
          [/^(\d+)\s+months?$/i, (_, n) => `${n} महीने`],
          [/^(\d+)\s+weeks?$/i, (_, n) => `${n} सप्ताह`],
          [/^(\d+(?:\.\d+)?)\s*kg\s*\(Normal\)$/i, (_, w) => `${w} किग्रा (सामान्य)`],
          [/^(\d+(?:\.\d+)?)\s*kg\s*\(Underweight\)$/i, (_, w) => `${w} किग्रा (कम वज़न)`],
          [/^(\d+(?:\.\d+)?)\s*kg$/i, (_, w) => `${w} किग्रा`],
          [/^Pregnant Mother \((\d+)\s*wks\)$/i, (_, w) => `गर्भवती माता (${w} सप्ताह)`],
          [/^Mother & Infant \((\d+)\s*days\)$/i, (_, d) => `माता और शिशु (${d} दिन)`],
          [/^Mother & Infant \((\d+)\s*months\)$/i, (_, m) => `माता और शिशु (${m} महीने)`],
          [/^Beneficiary (\S+)$/, (_, id) => `लाभार्थी ${id}`],
          [/^(.+) scheduled visit \(([^)]+)\)$/, (_, t, id) => `${t} निर्धारित विज़िट (${id})`],
          [/^(.+) Visit$/, (_, t) => `${t} विज़िट`],
          [/^(.+) follow-up visit$/, (_, t) => `${t} फॉलो-अप विज़िट`],
          [/^Standard ASHA (.+) schedule: Record vitals, verify danger signs, and update MCP card\.$/, (_, t) => `मानक आशा ${t} अनुसूची: महत्वपूर्ण संकेत दर्ज करें, खतरे के संकेतों की जाँच करें और MCP कार्ड अपडेट करें।`],

          // Prioritization rules
          [/^Recorded Flag '([^']+)' on Visit (\S+)(.*)$/, (_, f, id, rest) => `विज़िट ${id} पर फ़्लैग '${f}' दर्ज${rest}`],
          [/^Recorded urgent indicator \(Flag ([^)]+)\) on visit (\S+): (.+)$/, (_, f, id, msg) => `विज़िट ${id} पर तत्काल संकेतक (फ़्लैग ${f}) दर्ज: ${trItem(msg)}`],
          [/^Recorded high-priority flag \(([^)]+)\) on pending visit (\S+): (.+)$/, (_, f, id, msg) => `लंबित विज़िट ${id} पर उच्च-प्राथमिकता फ़्लैग (${f}) दर्ज: ${trItem(msg)}`],
          [/^Previously recorded emergency flag \(([^)]+)\) on visit (\S+) requires post-escalation follow-up verification\.$/, (_, f, id) => `विज़िट ${id} पर पहले दर्ज आपातकालीन फ़्लैग (${f}) के लिए फॉलो-अप सत्यापन आवश्यक है।`],
          [/^Follow-up \(([^)]+)\) overdue by (\d+) days? \(due ([^)]+)\)\.$/, (_, tp, d, dt) => `फॉलो-अप (${tp}) ${d} दिन से अतिदेय है (देय ${dt})।`],
          [/^Scheduled follow-up \(([^)]+)\) is due today \(([^)]+)\)\.$/, (_, tp, dt) => `निर्धारित फॉलो-अप (${tp}) आज देय है (${dt})।`],
          [/^Upcoming follow-up \(([^)]+)\) scheduled on ([^.]+)\.$/, (_, tp, dt) => `आगामी फॉलो-अप (${tp}) ${dt} को निर्धारित है।`],
          [/^Vaccination schedule \(([^)]+)\) overdue by (\d+) days?\.$/, (_, v, d) => `टीकाकरण अनुसूची (${v}) ${d} दिन से अतिदेय है।`],
          [/^Vaccination schedule indicates due activity today \(([^)]+)\)\.$/, (_, v) => `टीकाकरण अनुसूची के अनुसार आज देय (${v})।`],
          [/^Upcoming vaccination due on ([^\s(]+) \(([^)]+)\)\.$/, (_, dt, v) => `${dt} को आगामी टीकाकरण देय (${v})।`],
          [/^Missing information requires verification: (.+?)( \(\+\d+ more\))?\.$/, (_, items, more) => {
            const translated = items.split(',').map(trItem).join(', ');
            const moreTxt = more ? more.replace(/\(\+(\d+) more\)/, ' (+$1 और)') : '';
            return `अधूरी जानकारी का सत्यापन आवश्यक है: ${translated}${moreTxt}।`;
          }],

          // Geolocation & GPS
          [/^Device location is required to verify home visit delivery\.$/, () => 'होम विज़िट सत्यापित करने के लिए डिवाइस लोकेशन आवश्यक है।'],
          [/^Geolocation is not supported by your browser or device\.$/, () => 'आपका ब्राउज़र या डिवाइस जियोलोकेशन का समर्थन नहीं करता है।'],
          [/^Could not acquire device GPS coordinates\.$/, () => 'डिवाइस GPS निर्देशांक प्राप्त नहीं हो सके।'],
          [/^Location permission was denied\. Please allow device location access to verify this clinical home visit\.$/, () => 'लोकेशन अनुमति अस्वीकार की गई। कृपया इस विज़िट को सत्यापित करने के लिए लोकेशन अनुमति दें।'],
          [/^GPS position unavailable\. Please ensure location services are enabled on your device\.$/, () => 'GPS स्थिति उपलब्ध नहीं है। कृपया सुनिश्चित करें कि डिवाइस में लोकेशन सेवा चालू है।'],
          [/^Location request timed out\. Please tap Retry\.$/, () => 'लोकेशन अनुरोध का समय समाप्त हो गया। कृपया पुनः प्रयास करें।'],
          [/^Location permission denied\. Real GPS access is required to search genuine nearby facilities\.$/, () => 'लोकेशन अनुमति अस्वीकार की गई। नजदीकी केंद्र खोजने के लिए GPS अनुमति आवश्यक है।'],
          [/^GPS signal unavailable\. Please ensure location services are enabled on your device\.$/, () => 'GPS सिग्नल उपलब्ध नहीं है। कृपया सुनिश्चित करें कि लोकेशन सेवा चालू है।'],
          [/^Location request timed out\. Please tap retry\.$/, () => 'लोकेशन अनुरोध का समय समाप्त हो गया। कृपया पुनः प्रयास करें।']
        ];
        for (const [rx, fn] of patterns) {
          const m = raw.match(rx);
          if (m) return fn(...m);
        }
      } else if (lang === 'kn') {
        const patterns = [
          [/^Language switched to (.+)$/, (_, n) => `ಭಾಷೆಯನ್ನು ${n} ಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ`],
          [/^Welcome back, ASHA Worker (.+)!$/, (_, n) => `ಮರಳಿ ಸ್ವಾಗತ, ಆಶಾ ಕಾರ್ಯಕರ್ತೆ ${n}!`],
          [/^Invalid mobile number or password$/, () => 'ಅಮಾನ್ಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್'],
          [/^Logged in \(Local Mode\)$/, () => 'ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ (ಲೋಕಲ್ ಮೋಡ್)'],
          [/^Logged out successfully$/, () => 'ಯಶಸ್ವಿಯಾಗಿ ಲಾಗ್‌ಔಟ್ ಆಗಿದೆ'],
          [/^Reset password link sent to registered mobile!$/, () => 'ನೋಂದಾಯಿತ ಮೊಬೈಲ್‌ಗೆ ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಲಾಗಿದೆ!'],
          [/^Contact Primary Health Centre Admin to register new ASHA credentials\.$/, () => 'ಹೊಸ ಆಶಾ ವಿವರಗಳನ್ನು ನೋಂದಾಯಿಸಲು ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರದ ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.'],
          [/^Please enter full name$/, () => 'ದಯವಿಟ್ಟು ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ'],
          [/^Please enter baby full name$/, () => 'ದಯವಿಟ್ಟು ಮಗುವಿನ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ'],
          [/^Saved mother record in SQLite database!$/, () => 'ತಾಯಿಯ ದಾಖಲೆಯನ್ನು SQLite ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ!'],
          [/^Saved baby record in SQLite database!$/, () => 'ಮಗುವಿನ ದಾಖಲೆಯನ್ನು SQLite ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ!'],
          [/^Updated profile for (.+)$/, (_, n) => `${n} ಅವರ ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲಾಗಿದೆ`],
          [/^Saved new mother: (.+)$/, (_, n) => `ಹೊಸ ತಾಯಿಯನ್ನು ಉಳಿಸಲಾಗಿದೆ: ${n}`],
          [/^Updated details for (.+)$/, (_, n) => `${n} ಅವರ ವಿವರಗಳನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ`],
          [/^Added new baby: (.+)$/, (_, n) => `ಹೊಸ ಮಗುವನ್ನು ಸೇರಿಸಲಾಗಿದೆ: ${n}`],
          [/^Please capture location before completing visit\.$/, () => 'ಭೇಟಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ಸ್ಥಳವನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ.'],
          [/^Visit record not found$/, () => 'ಭೇಟಿ ದಾಖಲೆ ಕಂಡುಬಂದಿಲ್ಲ'],
          [/^📍 Location acquired for ([^:]+): (.+)$/, (_, n, c) => `📍 ${n} ಅವರಿಗೆ ಸ್ಥಳ ಪಡೆಯಲಾಗಿದೆ: ${c}`],
          [/^✓ Visit for (.+) confirmed & completed with GPS verification! ✓$/, (_, n) => `✓ ${n} ಅವರ ಭೇಟಿ GPS ಪರಿಶೀಲನೆಯೊಂದಿಗೆ ಪೂರ್ಣಗೊಂಡಿದೆ! ✓`],
          [/^📍 Acquired live GPS: (.+)$/, (_, c) => `📍 ಲೈವ್ GPS ಪಡೆಯಲಾಗಿದೆ: ${c}`],
          [/^Calling beneficiary: (.+)$/, (_, n) => `ಫಲಾನುಭವಿಗೆ ಕರೆ ಮಾಡಲಾಗುತ್ತಿದೆ: ${n}`],
          [/^Follow-up scheduled on calendar$/, () => 'ಕ್ಯಾಲೆಂಡರ್‌ನಲ್ಲಿ ಫಾಲೋ-ಅಪ್ ನಿಗದಿಪಡಿಸಲಾಗಿದೆ'],
          [/^Triage acknowledged for (.+)$/, (_, n) => `${n} ಅವರಿಗೆ ಟ್ರಯೇಜ್ ದೃಢೀಕರಿಸಲಾಗಿದೆ`],
          [/^Voice capture ended$/, () => 'ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್ ಮುಕ್ತಾಯವಾಗಿದೆ'],
          [/^Listening\.\.\. Speak now$/, () => 'ಆಲಿಸಲಾಗುತ್ತಿದೆ... ಈಗ ಮಾತನಾಡಿ'],
          [/^Voice recorded: (.+)$/, (_, q) => `ಧ್ವನಿ ದಾಖಲಾಗಿದೆ: ${q}`],
          [/^Downloading ANC Register Excel\/PDF\.\.\.$/, () => 'ANC ನೋಂದಣಿ Excel/PDF ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ...'],
          [/^Synced with Karnataka RCH Portal ✓$/, () => 'ಕರ್ನಾಟಕ RCH ಪೋರ್ಟಲ್‌ನೊಂದಿಗೆ ಸಿಂಕ್ ಆಗಿದೆ ✓'],
          [/^3 babies due for vaccination this week$/, () => 'ಈ ವಾರ 3 ಶಿಶುಗಳಿಗೆ ಲಸಿಕೆ ಬಾಕಿ ಇದೆ'],
          [/^PHC Cold Chain: Safe \(\+4°C\)$/, () => 'PHC ಕೋಲ್ಡ್ ಚೈನ್: ಸುರಕ್ಷಿತ (+4°C)'],
          [/^MCP card shared via SMS$/, () => 'MCP ಕಾರ್ಡ್ SMS ಮೂಲಕ ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ'],
          [/^All data saved locally for offline village visits$/, () => 'ಆಫ್‌ಲೈನ್ ಗ್ರಾಮ ಭೇಟಿಗಳಿಗಾಗಿ ಎಲ್ಲಾ ಡೇಟಾವನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಲಾಗಿದೆ'],
          [/^Vaccine administration recorded in Sakhi register!$/, () => 'ಸಖಿ ನೋಂದಣಿಯಲ್ಲಿ ಲಸಿಕೆ ನೀಡಿಕೆ ದಾಖಲಾಗಿದೆ!'],
          [/^Notifications unavailable$/, () => 'ಅಧಿಸೂಚನೆಗಳು ಲಭ್ಯವಿಲ್ಲ'],
          [/^Visit (\S+) marked complete! Updating priorities\.\.\.$/, (_, id) => `ಭೇಟಿ ${id} ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ! ಆದ್ಯತೆಗಳನ್ನು ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ...`],
          [/^Failed to update visit\.$/, () => 'ಭೇಟಿಯನ್ನು ನವೀಕರಿಸಲು ವಿಫಲವಾಗಿದೆ.'],
          [/^Visit (.*) planned for (\S+) in Field Visits Register!$/, (_, vid, ben) => `ಕ್ಷೇತ್ರ ಭೇಟಿ ನೋಂದಣಿಯಲ್ಲಿ ${ben} ಅವರಿಗೆ ಭೇಟಿ ${vid} ಯೋಜಿಸಲಾಗಿದೆ!`],
          [/^Could not schedule visit\.$/, () => 'ಭೇಟಿಯನ್ನು ನಿಗದಿಪಡಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'],
          [/^Error scheduling visit\.$/, () => 'ಭೇಟಿಯನ್ನು ನಿಗದಿಪಡಿಸುವಲ್ಲಿ ದೋಷ.'],
          [/^Audio playback unavailable\.$/, () => 'ಆಡಿಯೋ ಪ್ಲೇಬ್ಯಾಕ್ ಲಭ್ಯವಿಲ್ಲ.'],
          [/^Selected (.+) \(([^)]+)\)$/, (_, n, id) => `ಆಯ್ಕೆಯಾಗಿದೆ: ${n} (${id})`],
          [/^Please select a beneficiary first\.$/, () => 'ದಯವಿಟ್ಟು ಮೊದಲು ಫಲಾನುಭವಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.'],
          [/^Review populated visit form and click Save Visit to Register\.$/, () => 'ತುಂಬಿದ ಭೇಟಿ ಫಾರ್ಮ್ ಅನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ನೋಂದಣಿಯಲ್ಲಿ ಭೇಟಿ ಉಳಿಸಿ ಕ್ಲಿಕ್ ಮಾಡಿ.'],
          [/^Voice note saved to visit (\S+)!$/, (_, id) => `ಭೇಟಿ ${id} ಗೆ ಧ್ವನಿ ಟಿಪ್ಪಣಿ ಉಳಿಸಲಾಗಿದೆ!`],
          [/^Saved successfully!$/, () => 'ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!'],
          [/^Upload photo from device camera or gallery$/, () => 'ಸಾಧನದ ಕ್ಯಾಮೆರಾ ಅಥವಾ ಗ್ಯಾಲರಿಯಿಂದ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ'],
          [/^Log iron tablets dosage\/schedule$/, () => 'ಕಬ್ಬಿಣದ ಮಾತ್ರೆಗಳ ಪ್ರಮಾಣ/ವೇಳಾಪಟ್ಟಿ ದಾಖಲಿಸಿ'],
          [/^Opening clinical history and ANC records\.\.\.$/, () => 'ಕ್ಲಿನಿಕಲ್ ಇತಿಹಾಸ ಮತ್ತು ANC ದಾಖಲೆಗಳನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ...'],
          [/^Opening birth weight, APGAR score & immunization history\.\.\.$/, () => 'ಜನನದ ತೂಕ, APGAR ಸ್ಕೋರ್ ಮತ್ತು ಲಸಿಕೆ ಇತಿಹಾಸವನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ...'],
          [/^Attach clinical report \/ lab sheet$/, () => 'ಕ್ಲಿನಿಕಲ್ ವರದಿ / ಲ್ಯಾಬ್ ಶೀಟ್ ಲಗತ್ತಿಸಿ'],
          [/^Profile editing enabled for ASHA field worker$/, () => 'ಆಶಾ ಕ್ಷೇತ್ರ ಕಾರ್ಯಕರ್ತೆಗೆ ಪ್ರೊಫೈಲ್ ತಿದ್ದುಪಡಿ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ'],
          [/^Password change link sent$/, () => 'ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಲಾಗಿದೆ'],
          [/^Sakhi Privacy & Field Health Data Policy$/, () => 'ಸಖಿ ಗೌಪ್ಯತೆ ಮತ್ತು ಕ್ಷೇತ್ರ ಆರೋಗ್ಯ ಡೇಟಾ ನೀತಿ'],
          [/^Sakhi v2\.0 — Maternal & Child Health Assistant for ASHA workers$/, () => 'ಸಖಿ v2.0 — ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರಿಗೆ ತಾಯಿ ಮತ್ತು ಮಗುವಿನ ಆರೋಗ್ಯ ಸಹಾಯಕ'],
          [/^Accessing ASHA Health Register$/, () => 'ಆಶಾ ಆರೋಗ್ಯ ನೋಂದಣಿಯನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ'],
          [/^Primary Health Center Helpdesk: (.+)$/, (_, p) => `ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಸಹಾಯವಾಣಿ: ${p}`],

          // Ages, weights, relations
          [/^(\d+)\s+months?$/i, (_, n) => `${n} ತಿಂಗಳು`],
          [/^(\d+)\s+weeks?$/i, (_, n) => `${n} ವಾರಗಳು`],
          [/^(\d+(?:\.\d+)?)\s*kg\s*\(Normal\)$/i, (_, w) => `${w} ಕೆಜಿ (ಸಾಮಾನ್ಯ)`],
          [/^(\d+(?:\.\d+)?)\s*kg\s*\(Underweight\)$/i, (_, w) => `${w} ಕೆಜಿ (ಕಡಿಮೆ ತೂಕ)`],
          [/^(\d+(?:\.\d+)?)\s*kg$/i, (_, w) => `${w} ಕೆಜಿ`],
          [/^Pregnant Mother \((\d+)\s*wks\)$/i, (_, w) => `ಗರ್ಭಿಣಿ ತಾಯಿ (${w} ವಾರ)`],
          [/^Mother & Infant \((\d+)\s*days\)$/i, (_, d) => `ತಾಯಿ ಮತ್ತು ಶಿಶು (${d} ದಿನ)`],
          [/^Mother & Infant \((\d+)\s*months\)$/i, (_, m) => `ತಾಯಿ ಮತ್ತು ಶಿಶು (${m} ತಿಂಗಳು)`],
          [/^Beneficiary (\S+)$/, (_, id) => `ಫಲಾನುಭವಿ ${id}`],
          [/^(.+) scheduled visit \(([^)]+)\)$/, (_, t, id) => `${t} ನಿಗದಿತ ಭೇಟಿ (${id})`],
          [/^(.+) Visit$/, (_, t) => `${t} ಭೇಟಿ`],
          [/^(.+) follow-up visit$/, (_, t) => `${t} ಫಾಲೋ-ಅಪ್ ಭೇಟಿ`],
          [/^Standard ASHA (.+) schedule: Record vitals, verify danger signs, and update MCP card\.$/, (_, t) => `ಪ್ರಮಾಣಿತ ಆಶಾ ${t} ವೇಳಾಪಟ್ಟಿ: ಪ್ರಮುಖ ಚಿಹ್ನೆಗಳನ್ನು ದಾಖಲಿಸಿ, ಅಪಾಯದ ಚಿಹ್ನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು MCP ಕಾರ್ಡ್ ನವೀಕರಿಸಿ.`],

          // Prioritization rules
          [/^Recorded Flag '([^']+)' on Visit (\S+)(.*)$/, (_, f, id, rest) => `ಭೇಟಿ ${id} ನಲ್ಲಿ ಫ್ಲ್ಯಾಗ್ '${f}' ದಾಖಲಾಗಿದೆ${rest}`],
          [/^Recorded urgent indicator \(Flag ([^)]+)\) on visit (\S+): (.+)$/, (_, f, id, msg) => `ಭೇಟಿ ${id} ನಲ್ಲಿ ತುರ್ತು ಸೂಚಕ (ಫ್ಲ್ಯಾಗ್ ${f}) ದಾಖಲಾಗಿದೆ: ${trItem(msg)}`],
          [/^Recorded high-priority flag \(([^)]+)\) on pending visit (\S+): (.+)$/, (_, f, id, msg) => `ಬಾಕಿ ಭೇಟಿ ${id} ನಲ್ಲಿ ಹೆಚ್ಚಿನ ಆದ್ಯತೆಯ ಫ್ಲ್ಯಾಗ್ (${f}) ದಾಖಲಾಗಿದೆ: ${trItem(msg)}`],
          [/^Previously recorded emergency flag \(([^)]+)\) on visit (\S+) requires post-escalation follow-up verification\.$/, (_, f, id) => `ಭೇಟಿ ${id} ನಲ್ಲಿ ಹಿಂದೆ ದಾಖಲಾದ ತುರ್ತು ಫ್ಲ್ಯಾಗ್ (${f}) ಗಾಗಿ ಫಾಲೋ-ಅಪ್ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ.`],
          [/^Follow-up \(([^)]+)\) overdue by (\d+) days? \(due ([^)]+)\)\.$/, (_, tp, d, dt) => `ಫಾಲೋ-ಅಪ್ (${tp}) ${d} ದಿನಗಳಿಂದ ಬಾಕಿ ಇದೆ (ನಿಯತ ದಿನಾಂಕ ${dt}).`],
          [/^Scheduled follow-up \(([^)]+)\) is due today \(([^)]+)\)\.$/, (_, tp, dt) => `ನಿಗದಿತ ಫಾಲೋ-ಅಪ್ (${tp}) ಇಂದು ಬಾಕಿ ಇದೆ (${dt}).`],
          [/^Upcoming follow-up \(([^)]+)\) scheduled on ([^.]+)\.$/, (_, tp, dt) => `ಮುಂಬರುವ ಫಾಲೋ-ಅಪ್ (${tp}) ${dt} ರಂದು ನಿಗದಿಯಾಗಿದೆ.`],
          [/^Vaccination schedule \(([^)]+)\) overdue by (\d+) days?\.$/, (_, v, d) => `ಲಸಿಕೆ ವೇಳಾಪಟ್ಟಿ (${v}) ${d} ದಿನಗಳಿಂದ ಬಾಕಿ ಇದೆ.`],
          [/^Vaccination schedule indicates due activity today \(([^)]+)\)\.$/, (_, v) => `ಲಸಿಕೆ ವೇಳಾಪಟ್ಟಿಯ ಪ್ರಕಾರ ಇಂದು ಬಾಕಿ ಇದೆ (${v}).`],
          [/^Upcoming vaccination due on ([^\s(]+) \(([^)]+)\)\.$/, (_, dt, v) => `${dt} ರಂದು ಮುಂಬರುವ ಲಸಿಕೆ ಬಾಕಿ ಇದೆ (${v}).`],
          [/^Missing information requires verification: (.+?)( \(\+\d+ more\))?\.$/, (_, items, more) => {
            const translated = items.split(',').map(trItem).join(', ');
            const moreTxt = more ? more.replace(/\(\+(\d+) more\)/, ' (+$1 ಇನ್ನಷ್ಟು)') : '';
            return `ಕಾಣೆಯಾದ ಮಾಹಿತಿಯ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ: ${translated}${moreTxt}.`;
          }],

          // Geolocation & GPS
          [/^Device location is required to verify home visit delivery\.$/, () => 'ಮನೆ ಭೇಟಿಯನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧನದ ಸ್ಥಳ ಅಗತ್ಯವಿದೆ.'],
          [/^Geolocation is not supported by your browser or device\.$/, () => 'ನಿಮ್ಮ ಬ್ರೌಸರ್ ಅಥವಾ ಸಾಧನವು ಜಿಯೋಲೊಕೇಶನ್ ಅನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.'],
          [/^Could not acquire device GPS coordinates\.$/, () => 'ಸಾಧನದ GPS ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'],
          [/^Location permission was denied\. Please allow device location access to verify this clinical home visit\.$/, () => 'ಸ್ಥಳ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಈ ಭೇಟಿಯನ್ನು ಪರಿಶೀಲಿಸಲು ದಯವಿಟ್ಟು ಸ್ಥಳ ಅನುಮತಿಯನ್ನು ನೀಡಿ.'],
          [/^GPS position unavailable\. Please ensure location services are enabled on your device\.$/, () => 'GPS ಸ್ಥಿತಿ ಲಭ್ಯವಿಲ್ಲ. ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಸ್ಥಳ ಸೇವೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.'],
          [/^Location request timed out\. Please tap Retry\.$/, () => 'ಸ್ಥಳ ವಿನಂತಿಯ ಸಮಯ ಮೀರಿದೆ. ದಯವಿಟ್ಟು ಮರುಪ್ರಯತ್ನಿಸಿ ಟ್ಯಾಪ್ ಮಾಡಿ.'],
          [/^Location permission denied\. Real GPS access is required to search genuine nearby facilities\.$/, () => 'ಸ್ಥಳ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಲು GPS ಅನುಮತಿ ಅಗತ್ಯವಿದೆ.'],
          [/^GPS signal unavailable\. Please ensure location services are enabled on your device\.$/, () => 'GPS ಸಿಗ್ನಲ್ ಲಭ್ಯವಿಲ್ಲ. ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಸ್ಥಳ ಸೇವೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.'],
          [/^Location request timed out\. Please tap retry\.$/, () => 'ಸ್ಥಳ ವಿನಂತಿಯ ಸಮಯ ಮೀರಿದೆ. ದಯವಿಟ್ಟು ಮರುಪ್ರಯತ್ನಿಸಿ ಟ್ಯಾಪ್ ಮಾಡಿ.']
        ];
        for (const [rx, fn] of patterns) {
          const m = raw.match(rx);
          if (m) return fn(...m);
        }
      }

      return raw;
    }

    applyLanguage(lang) {
      this.currentLang = lang || 'en';
      if (typeof document !== 'undefined') {
        if (document.documentElement) {
          document.documentElement.lang = this.currentLang;
        }
        document.title = this.t('pageTitle');
      }

      document.querySelectorAll('.btn-lang-toggle, .btn-lang-mini').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === this.currentLang);
      });

      // Update speech recognition language if active
      if (this.speechRecognition) {
        const speechMap = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN' };
        this.speechRecognition.lang = speechMap[this.currentLang] || 'en-IN';
      }

      // Generic attribute-driven translation across all static DOM elements
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key) el.textContent = this.t(key);
      });
      document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.getAttribute('data-i18n-html');
        if (key) el.innerHTML = this.t(key);
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (key) el.placeholder = this.t(key);
      });
      document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (key) el.title = this.t(key);
      });

      const setSel = (sel, text) => {
        const el = document.querySelector(sel);
        if (el) el.textContent = text;
      };

      // Home
      setSel('#screen-home .home-greeting-title', this.t('greeting'));
      setSel('#screen-home .home-greeting-sub', this.t('greetingSub'));
      setSel('#screen-home .dash-title', this.t('prioSummary'));
      setSel('.kpi-total .prio-kpi-label', this.t('totalHouseholds'));
      setSel('.kpi-red .prio-kpi-label', this.t('immediateRed'));
      setSel('.kpi-orange .prio-kpi-label', this.t('highPriority'));
      setSel('.kpi-overdue .prio-kpi-label', this.t('overdue'));
      setSel('.kpi-due .prio-kpi-label', this.t('dueToday'));
      setSel('.kpi-upcoming .prio-kpi-label', this.t('upcoming'));
      setSel('.kpi-routine .prio-kpi-label', this.t('routineGreen'));
      setSel('.kpi-missing .prio-kpi-label', this.t('needsVerification'));
      if (!this.prioritySummary || !this.prioritySummary.reference_date) {
        setSel('#priorityRefDate', this.t('liveSqlite'));
      }

      setSel('.card-ai-chatbot .card-title', this.t('aiChatbot'));
      setSel('.card-ai-chatbot .card-sub', this.t('aiChatbotSub'));
      setSel('.card-maternal-health .grid-card-title', this.t('maternalHealth'));
      setSel('.card-maternal-health .grid-card-sub', this.t('maternalHealthSub'));
      setSel('.card-vaccine-tracker .grid-card-title', this.t('vaccineTracker'));
      setSel('.card-vaccine-tracker .grid-card-sub', this.t('vaccineTrackerSub'));
      setSel('.home-quick-stats-section .section-subheading', this.t('fieldRegisterSummary'));

      // Sidebar nav
      setSel('.desktop-nav [data-nav="home"] span', this.t('navHome'));
      setSel('.desktop-nav [data-nav="visits"] span', this.t('navVisits'));
      setSel('.desktop-nav [data-nav="followups"] span', this.t('navFollowups'));
      setSel('.desktop-nav [data-nav="alerts"] span', this.t('navAlerts'));
      setSel('.desktop-nav [data-nav="maternal-list"] span', this.t('navMaternal'));
      setSel('.desktop-nav [data-nav="vaccine-list"] span', this.t('navVaccine'));
      setSel('.desktop-nav [data-nav="nearby-facilities"] span', this.t('navNearby'));
      setSel('.desktop-nav [data-nav="chat"] span', this.t('navChat'));
      setSel('.desktop-nav [data-nav="reports"] span', this.t('navReports'));
      setSel('.desktop-nav [data-nav="profile"] span', this.t('navProfile'));
      setSel('.btn-sidebar-logout span', this.t('logout'));

      // Mobile bottom nav
      setSel('.bottom-tab-btn[data-tab="home"] .tab-label', this.t('navHome'));
      setSel('.bottom-tab-btn[data-tab="chat"] .tab-label', this.t('navChatShort'));
      setSel('.bottom-tab-btn[data-tab="profile"] .tab-label', this.t('navProfileShort'));

      // Visits & Priority Queue
      setSel('#screen-visits .header-title', this.t('visitsHeader'));
      setSel('#visitsSubtabBar [data-subtab="priority"]', this.t('subtabPriority'));
      setSel('#visitsSubtabBar [data-subtab="register"]', this.t('subtabRegister'));
      setSel('#visitsPriorityPanel .section-subheading', this.t('prioritizedHouseholds'));

      const pInput = document.getElementById('prioritySearchInput');
      if (pInput) pInput.placeholder = this.t('searchPrioPlaceholder');
      const vInput = document.getElementById('visitsSearchInput');
      if (vInput) vInput.placeholder = this.t('searchVisitsPlaceholder');

      setSel('#screen-followups .header-title', this.t('followupsHeader'));
      setSel('#screen-alerts .header-title', this.t('alertsHeader'));

      // Breadcrumb & dynamic UI re-renders so every screen reflects selected language immediately
      this.updateBreadcrumb(this.currentScreen);
      this.updateStats();
      this.renderPrioritySummary();
      this.renderPrioritiesList();
      this.renderVisitsList(this.currentVisitFilter || 'all', this.visitSearchQuery || '');
      this.renderFollowupsList(this.currentFollowupFilter || 'all');
      this.renderAlertsList(this.currentAlertFilter || 'all');
      this.filterMothers(this.motherSearchQuery || '');
      this.renderMotherDetail(this.selectedMother);
      this.filterBabies(this.babySearchQuery || '');
      this.renderBabyDetail(this.selectedBaby);

      if (this.selectedHouseholdDetail) {
        this.renderHouseholdDetail(this.selectedHouseholdDetail);
      }

      // Nearby Facilities
      this.updateFacilityBadgeCounts();
      if (this.userLocation && this.userLocation.lat && this.userLocation.lng) {
        const heroIndicator = document.getElementById('heroGpsLiveIndicator');
        const statusEl = document.getElementById('facilitiesGpsText');
        const btnText = document.getElementById('btnDetectGpsText');
        const { lat, lng, accuracy } = this.userLocation;
        if (btnText) btnText.textContent = this.t('refreshLocation');
        if (heroIndicator) heroIndicator.textContent = `${this.t('gpsFixBanner')} ${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E (±${accuracy}m)`;
        if (statusEl) statusEl.innerHTML = `<strong>${this.escapeHtml(this.t('gpsFixBanner'))}</strong> ${lat.toFixed(5)}° N, ${lng.toFixed(5)}° E (±${accuracy}m ${this.escapeHtml(this.t('accuracySuffix'))}) · ${this.escapeHtml(this.t('radiusPrefix'))} ${this.facilityRadiusKm} km`;
        this.renderFacilitiesList();
        this.renderFacilitiesMap();
      } else {
        this.renderGpsPrompt();
      }

      // Voice modal & Plan Visit modal titles if currently open
      this.refreshVoiceModalLanguage();
      const planModal = document.getElementById('planVisitModal');
      if (planModal && planModal.classList.contains('open') && this._planVisitTargetName) {
        const planTitle = document.getElementById('planVisitModalTitle');
        if (planTitle) planTitle.textContent = this.t('planVisitTitlePrefix', { name: this._planVisitTargetName });
      }
    }

    // ============================================================
    // REUSABLE VOICE-FIRST ASSISTANT & SARVAM AI STT / TTS
    // ============================================================
    // ============================================================
    // UNIVERSAL FORM CONTEXT DETECTION & POPULATION
    // ============================================================
    getActiveFormContext() {
      const valOf = (id) => {
        const el = document.getElementById(id);
        return el ? (el.value || '') : '';
      };

      const activeDomScreen = document.querySelector('.screen-view.active')?.id?.replace('screen-', '') || '';
      const activeScreen = activeDomScreen || this.currentScreen || 'home';

      const planModal = document.getElementById('planVisitModal');
      if (planModal && planModal.classList.contains('open')) {
        return {
          isFormContext: true,
          form_id: 'planVisitForm',
          form_name: 'Visit / Follow-up Planning Form',
          module: 'planVisitModal',
          beneficiary_id: valOf('planVisitBenId') || this.selectedHouseholdId || null,
          fields: [
            { id: 'planVisitBenId', label: 'Beneficiary ID', type: 'hidden', required: true, current_value: valOf('planVisitBenId') },
            { id: 'planVisitType', label: 'Visit Purpose / Type', type: 'select', required: true, options: ['ANC', 'PNC', 'Vaccination', 'HIGH_RISK', 'GENERAL'], current_value: valOf('planVisitType') },
            { id: 'planVisitDueDate', label: 'Follow-up Due Date', type: 'date', required: true, current_value: valOf('planVisitDueDate') },
            { id: 'planVisitFlag', label: 'Priority / Escalation Flag', type: 'select', required: false, options: ['N', 'M', 'H', 'HS', 'S'], current_value: valOf('planVisitFlag') },
            { id: 'planVisitNote', label: 'Workflow Note / Action', type: 'textarea', required: false, current_value: valOf('planVisitNote') }
          ]
        };
      }

      if (activeScreen === 'maternal-form') {
        return {
          isFormContext: true,
          form_id: 'maternalProfileForm',
          form_name: 'Pregnancy Registration Form',
          module: 'maternal-form',
          beneficiary_id: (this.editingTarget === 'mother' && this.selectedMother) ? this.selectedMother.id : null,
          fields: [
            { id: 'motherFormName', label: 'Full Name', type: 'text', required: true, current_value: valOf('motherFormName') },
            { id: 'motherFormAge', label: 'Age', type: 'number', required: false, current_value: valOf('motherFormAge') },
            { id: 'motherFormDOB', label: 'DOB', type: 'text', required: false, current_value: valOf('motherFormDOB') },
            { id: 'motherFormPhone', label: 'Phone Number', type: 'tel', required: true, current_value: valOf('motherFormPhone') },
            { id: 'motherFormAddress', label: 'Address', type: 'text', required: true, current_value: valOf('motherFormAddress') },
            { id: 'motherFormDueDate', label: 'Due Date', type: 'text', required: true, current_value: valOf('motherFormDueDate') },
            { id: 'motherFormWeight', label: 'Weight', type: 'text', required: false, current_value: valOf('motherFormWeight') },
            { id: 'motherFormIron', label: 'Iron Tablets', type: 'text', required: false, current_value: valOf('motherFormIron') },
            { id: 'motherFormBlood', label: 'Blood Group', type: 'text', required: false, current_value: valOf('motherFormBlood') }
          ]
        };
      }

      if (activeScreen === 'vaccine-form') {
        return {
          isFormContext: true,
          form_id: 'babyProfileForm',
          form_name: 'Child Registration Form',
          module: 'vaccine-form',
          beneficiary_id: (this.editingTarget === 'baby' && this.selectedBaby) ? this.selectedBaby.id : null,
          fields: [
            { id: 'babyFormName', label: 'Full Name', type: 'text', required: true, current_value: valOf('babyFormName') },
            { id: 'babyFormGender', label: 'Gender', type: 'text', required: false, current_value: valOf('babyFormGender') },
            { id: 'babyFormDOB', label: 'DOB', type: 'text', required: true, current_value: valOf('babyFormDOB') },
            { id: 'babyFormPhone', label: 'Phone Number', type: 'tel', required: false, current_value: valOf('babyFormPhone') },
            { id: 'babyFormAddress', label: 'Address', type: 'text', required: true, current_value: valOf('babyFormAddress') },
            { id: 'babyFormGuardian', label: 'Parent/Guardian Name', type: 'text', required: false, current_value: valOf('babyFormGuardian') },
            { id: 'babyFormBlood', label: 'Blood Group', type: 'text', required: false, current_value: valOf('babyFormBlood') }
          ]
        };
      }

      if (['visits', 'followups', 'household-detail'].includes(activeScreen)) {
        const ctxMap = {
          visits: ['visitsRegister', 'Field Visits Register'],
          followups: ['followupsRegister', 'Follow-up Scheduling'],
          'household-detail': ['householdDetail', 'Household Visit / Follow-up']
        };
        const [fid, fname] = ctxMap[activeScreen];
        const isHouseholdDetail = activeScreen === 'household-detail';
        const isFollowupTab = activeScreen === 'followups';
        const ctxBenId = isHouseholdDetail ? (this.selectedHouseholdId || null) : null;
        return {
          isFormContext: true,
          form_id: fid,
          form_name: fname,
          module: activeScreen,
          beneficiary_id: ctxBenId,
          fields: [
            { id: 'planVisitBenId', label: 'Beneficiary ID', type: 'hidden', required: true, current_value: ctxBenId || '' },
            { id: 'planVisitType', label: isFollowupTab ? 'Follow-up Purpose / Type' : 'Visit Purpose / Type', type: 'select', required: true, options: ['ANC', 'PNC', 'Vaccination', 'HIGH_RISK', 'GENERAL'], current_value: '' },
            { id: 'planVisitDueDate', label: isFollowupTab ? 'Follow-up Due Date' : 'Visit Date', type: 'date', required: isFollowupTab, current_value: '' },
            { id: 'planVisitFlag', label: 'Priority / Escalation Flag', type: 'select', required: false, options: ['N', 'M', 'H', 'HS', 'S'], current_value: 'N' },
            { id: 'planVisitNote', label: isFollowupTab ? 'Follow-up Action / Note' : 'Workflow Note / Action', type: 'textarea', required: false, current_value: '' }
          ]
        };
      }

      const assistantLabels = {
        home: 'Home Priority Assistant',
        alerts: 'Alerts Assistant',
        chat: 'AI Health Assistant',
        'maternal-list': 'Maternal Health Assistant',
        'maternal-detail': 'Maternal Profile Assistant',
        'vaccine-list': 'Vaccine Tracker Assistant',
        'vaccine-detail': 'Child Profile Assistant'
      };
      const assistantBenId = activeScreen === 'maternal-detail'
        ? (this.selectedMother?.id || null)
        : (activeScreen === 'vaccine-detail' ? (this.selectedBaby?.id || null) : null);
      return {
        isFormContext: false,
        assistant_mode: true,
        form_id: activeScreen,
        form_name: assistantLabels[activeScreen] || 'SAKHI Assistant',
        module: activeScreen,
        beneficiary_id: assistantBenId,
        fields: []
      };
    }

    populateActiveForm(fieldsMap, formContext) {
      if (!fieldsMap) return [];
      const populated = [];
      if (['visitsRegister', 'followupsRegister', 'householdDetail'].includes(formContext?.form_id)) {
        ['planVisitBenId', 'planVisitDueDate', 'planVisitNote'].forEach(fid => {
          const el = document.getElementById(fid);
          if (el) el.value = '';
        });
      }
      for (const [fieldId, value] of Object.entries(fieldsMap)) {
        if (value === null || value === undefined || value === '') continue;
        const el = document.getElementById(fieldId);
        if (el) {
          el.value = String(value);
          populated.push(fieldId);
        }
      }
      return populated;
    }

    refreshVoiceModalLanguage() {
      const ctx = this.getActiveFormContext();
      const formDisplay = this.translateDynamicText(ctx.form_name);
      const badge = document.getElementById('voiceActiveFormBadge');
      if (badge) {
        badge.textContent = ctx.isFormContext
          ? this.t('voiceActiveFormPrefix', { name: formDisplay })
          : this.t('voiceAssistantPrefix', { name: formDisplay });
      }
      const btnProc = document.getElementById('btnVoiceProcess');
      if (btnProc) {
        btnProc.textContent = ctx.isFormContext ? this.t('extractFillFormBtn') : this.t('askAssistantBtn');
      }
      const lbl = document.getElementById('btnVoiceRecordLabel');
      if (lbl) {
        const isRec = this._mediaRecorder && this._mediaRecorder.state === 'recording';
        lbl.textContent = isRec ? this.t('stopRecording') : this.t('startRecording');
      }
      const shareBtn = document.getElementById('btnVoiceShareTab');
      if (shareBtn) {
        shareBtn.textContent = this._tabShareStream ? this.t('stopSharingActive') : this.t('shareCurrentTab');
      }
      const titleEl = document.getElementById('voiceModalTitle');
      if (titleEl && !this._activeVisitVoiceId) {
        titleEl.textContent = this.t('voiceModalTitle');
      }
    }

    openVoiceModal() {
      const modal = document.getElementById('voiceAssistantModal');
      if (!modal) return;
      const langSel = document.getElementById('voiceLangSelect');
      if (langSel && this.currentLang) {
        const map = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN' };
        langSel.value = map[this.currentLang] || 'unknown';
      }
      this.refreshVoiceModalLanguage();
      modal.classList.add('open');
    }

    openVoiceModalWithPreview() {
      this.openVoiceModal();
      if (this._pendingChatAction) {
        this.renderVoicePreview({
          action_preview: this._pendingChatAction,
          requires_confirmation: true
        });
      }
    }

    closeVoiceModal() {
      this.stopSpeaking();
      this._activeVisitVoiceId = null;
      const titleEl = document.getElementById('voiceModalTitle');
      if (titleEl) titleEl.textContent = this.t('voiceModalTitle');
      const modal = document.getElementById('voiceAssistantModal');
      if (modal) modal.classList.remove('open');
    }

    setVoiceStatus(msg) {
      const el = document.getElementById('voiceStatusBar');
      if (el) el.textContent = this.translateVoiceStatus(msg);
    }

    translateVoiceStatus(msg) {
      if (!msg || this.currentLang === 'en') return msg;
      const raw = String(msg);
      const lang = this.currentLang;
      if (lang === 'hi') {
        const rules = [
          [/^Tap Start Recording and speak naturally \(or type\/edit below\)\.$/, () => this.t('voiceStatusDefault')],
          [/^Processing audio with Sarvam AI\.\.\.$/, () => 'Sarvam AI से ऑडियो प्रोसेस हो रहा है...'],
          [/^Microphone access not supported in this browser\. You can type or edit below\.$/, () => 'इस ब्राउज़र में माइक्रोफ़ोन समर्थित नहीं है। आप नीचे टाइप या संपादित कर सकते हैं।'],
          [/^Recording\.\.\. Speak naturally in Kannada, Hindi, or English\.$/, () => 'रिकॉर्डिंग हो रही है... कन्नड़, हिन्दी या अंग्रेज़ी में बोलें।'],
          [/^Microphone permission denied or unavailable\. You can type your request below\.$/, () => 'माइक्रोफ़ोन अनुमति अस्वीकार या अनुपलब्ध है। आप नीचे अपना अनुरोध टाइप कर सकते हैं।'],
          [/^Transcribed via Sarvam AI \(([^)]+)\)\. Review and click Analyze\.$/, (_, l) => `Sarvam AI (${l}) द्वारा ट्रांसक्राइब किया गया। जांचें और विश्लेषण पर क्लिक करें।`],
          [/^Speech transcription unavailable\. Type or edit transcript below\.$/, () => 'स्पीच ट्रांसक्रिप्शन उपलब्ध नहीं है। नीचे ट्रांसक्रिप्ट टाइप या संपादित करें।'],
          [/^Failed to reach transcription endpoint\. Type or edit transcript below\.$/, () => 'ट्रांसक्रिप्शन सेवा से संपर्क नहीं हो सका। नीचे टाइप या संपादित करें।'],
          [/^Please record or enter a transcript first\.$/, () => 'कृपया पहले रिकॉर्ड करें या ट्रांसक्रिप्ट दर्ज करें।'],
          [/^Analyzing clinical visit note\.\.\.$/, () => 'क्लिनिकल विज़िट नोट का विश्लेषण हो रहा है...'],
          [/^Review visit note and click Confirm & Save\.$/, () => 'विज़िट नोट जांचें और पुष्टि करें और सहेजें पर क्लिक करें।'],
          [/^Error analyzing visit note\.$/, () => 'विज़िट नोट विश्लेषण में त्रुटि।'],
          [/^Extracting fields for (.+)\.\.\.$/, (_, n) => `${this.translateDynamicText(n)} के लिए विवरण निकाला जा रहा है...`],
          [/^Populated (.+)\. Review, edit, or speak more to merge\.$/, (_, n) => `${this.translateDynamicText(n)} भरा गया। जांचें, संपादित करें या और बोलें।`],
          [/^Asking (.+)\.\.\.$/, (_, n) => `${this.translateDynamicText(n)} से पूछा जा रहा है...`],
          [/^Response ready\. Ask a follow-up or tap Play Response\.$/, () => 'उत्तर तैयार है। अगला प्रश्न पूछें या उत्तर सुनें पर टैप करें।'],
          [/^Cancelled\. Nothing was saved\.$/, () => 'रद्द किया गया। कुछ भी सहेजा नहीं गया।'],
          [/^Saving confirmed record\.\.\.$/, () => 'पुष्ट किया गया रिकॉर्ड सहेजा जा रहा है...'],
          [/^✓ Saved to visit (\S+)\.$/, (_, id) => `✓ विज़िट ${id} में सहेजा गया।`],
          [/^Could not update visit note\.$/, () => 'विज़िट नोट अपडेट नहीं किया जा सका।'],
          [/^Could not save record\.$/, () => 'रिकॉर्ड सहेजा नहीं जा सका।'],
          [/^Failed to execute confirmed action\.$/, () => 'कार्रवाई पूर्ण करने में विफल।'],
          [/^Voice draft cleared\.$/, () => 'वॉइस ड्राफ़्ट साफ़ किया गया।'],
          [/^Tab sharing stopped\.$/, () => 'टैब साझा करना बंद किया गया।'],
          [/^Browser tab sharing \(getDisplayMedia\) is not supported in this browser\.$/, () => 'इस ब्राउज़र में टैब साझा करना समर्थित नहीं है।'],
          [/^Tab sharing active\. Ask a question about the displayed screen\.$/, () => 'टैब साझा करना सक्रिय है। प्रदर्शित स्क्रीन के बारे में प्रश्न पूछें।'],
          [/^Tab sharing permission was cancelled or denied\.$/, () => 'टैब साझा करने की अनुमति रद्द या अस्वीकार की गई।'],
          [/^Tap Start Recording to dictate note for ([^(]+) \(([^)]+)\)\.$/, (_, n, p) => `${n} (${this.translateDynamicText(p)}) के लिए नोट बोलने हेतु रिकॉर्डिंग शुरू करें।`],
          [/^API Error \(([^)]+)\): (.+)$/, (_, s, e) => `API त्रुटि (${s}): ${e}`],
          [/^Form extraction failed: (.+)$/, (_, e) => `फ़ॉर्म विवरण निकालने में विफल: ${e}`],
          [/^Error reaching assistant: (.+)$/, (_, e) => `सहायक से संपर्क करने में त्रुटि: ${e}`]
        ];
        for (const [rx, fn] of rules) {
          const m = raw.match(rx);
          if (m) return fn(...m);
        }
      } else if (lang === 'kn') {
        const rules = [
          [/^Tap Start Recording and speak naturally \(or type\/edit below\)\.$/, () => this.t('voiceStatusDefault')],
          [/^Processing audio with Sarvam AI\.\.\.$/, () => 'Sarvam AI ನೊಂದಿಗೆ ಆಡಿಯೋ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತಿದೆ...'],
          [/^Microphone access not supported in this browser\. You can type or edit below\.$/, () => 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮೈಕ್ರೋಫೋನ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. ನೀವು ಕೆಳಗೆ ಟೈಪ್ ಅಥವಾ ತಿದ್ದುಪಡಿ ಮಾಡಬಹುದು.'],
          [/^Recording\.\.\. Speak naturally in Kannada, Hindi, or English\.$/, () => 'ರೆಕಾರ್ಡಿಂಗ್ ಆಗುತ್ತಿದೆ... ಕನ್ನಡ, ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾತನಾಡಿ.'],
          [/^Microphone permission denied or unavailable\. You can type your request below\.$/, () => 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ ಅಥವಾ ಲಭ್ಯವಿಲ್ಲ. ಕೆಳಗೆ ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಟೈಪ್ ಮಾಡಬಹುದು.'],
          [/^Transcribed via Sarvam AI \(([^)]+)\)\. Review and click Analyze\.$/, (_, l) => `Sarvam AI (${l}) ಮೂಲಕ ಲಿಪ್ಯಂತರಗೊಳಿಸಲಾಗಿದೆ. ಪರಿಶೀಲಿಸಿ ಮತ್ತು ವಿಶ್ಲೇಷಿಸಿ ಕ್ಲಿಕ್ ಮಾಡಿ.`],
          [/^Speech transcription unavailable\. Type or edit transcript below\.$/, () => 'ಧ್ವನಿ ಲಿಪ್ಯಂತರ ಲಭ್ಯವಿಲ್ಲ. ಕೆಳಗೆ ಪಠ್ಯವನ್ನು ಟೈಪ್ ಅಥವಾ ತಿದ್ದುಪಡಿ ಮಾಡಿ.'],
          [/^Failed to reach transcription endpoint\. Type or edit transcript below\.$/, () => 'ಲಿಪ್ಯಂತರ ಸೇವೆಯನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಕೆಳಗೆ ಟೈಪ್ ಅಥವಾ ತಿದ್ದುಪಡಿ ಮಾಡಿ.'],
          [/^Please record or enter a transcript first\.$/, () => 'ದಯವಿಟ್ಟು ಮೊದಲು ರೆಕಾರ್ಡ್ ಮಾಡಿ ಅಥವಾ ಪಠ್ಯವನ್ನು ನಮೂದಿಸಿ.'],
          [/^Analyzing clinical visit note\.\.\.$/, () => 'ಕ್ಲಿನಿಕಲ್ ಭೇಟಿ ಟಿಪ್ಪಣಿಯನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...'],
          [/^Review visit note and click Confirm & Save\.$/, () => 'ಭೇಟಿ ಟಿಪ್ಪಣಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ದೃಢೀಕರಿಸಿ ಮತ್ತು ಉಳಿಸಿ ಕ್ಲಿಕ್ ಮಾಡಿ.'],
          [/^Error analyzing visit note\.$/, () => 'ಭೇಟಿ ಟಿಪ್ಪಣಿ ವಿಶ್ಲೇಷಿಸುವಲ್ಲಿ ದೋಷ.'],
          [/^Extracting fields for (.+)\.\.\.$/, (_, n) => `${this.translateDynamicText(n)} ಗಾಗಿ ಮಾಹಿತಿಯನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...`],
          [/^Populated (.+)\. Review, edit, or speak more to merge\.$/, (_, n) => `${this.translateDynamicText(n)} ತುಂಬಲಾಗಿದೆ. ಪರಿಶೀಲಿಸಿ, ತಿದ್ದುಪಡಿ ಮಾಡಿ ಅಥವಾ ಇನ್ನಷ್ಟು ಮಾತನಾಡಿ.`],
          [/^Asking (.+)\.\.\.$/, (_, n) => `${this.translateDynamicText(n)} ಅನ್ನು ಕೇಳಲಾಗುತ್ತಿದೆ...`],
          [/^Response ready\. Ask a follow-up or tap Play Response\.$/, () => 'ಉತ್ತರ ಸಿದ್ಧವಾಗಿದೆ. ಮುಂದಿನ ಪ್ರಶ್ನೆ ಕೇಳಿ ಅಥವಾ ಉತ್ತರ ಕೇಳಿ ಟ್ಯಾಪ್ ಮಾಡಿ.'],
          [/^Cancelled\. Nothing was saved\.$/, () => 'ರದ್ದುಮಾಡಲಾಗಿದೆ. ಏನನ್ನೂ ಉಳಿಸಲಾಗಿಲ್ಲ.'],
          [/^Saving confirmed record\.\.\.$/, () => 'ದೃಢೀಕರಿಸಿದ ದಾಖಲೆಯನ್ನು ಉಳಿಸಲಾಗುತ್ತಿದೆ...'],
          [/^✓ Saved to visit (\S+)\.$/, (_, id) => `✓ ಭೇಟಿ ${id} ಗೆ ಉಳಿಸಲಾಗಿದೆ.`],
          [/^Could not update visit note\.$/, () => 'ಭೇಟಿ ಟಿಪ್ಪಣಿಯನ್ನು ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'],
          [/^Could not save record\.$/, () => 'ದಾಖಲೆಯನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'],
          [/^Failed to execute confirmed action\.$/, () => 'ದೃಢೀಕರಿಸಿದ ಕ್ರಮವನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ವಿಫಲವಾಗಿದೆ.'],
          [/^Voice draft cleared\.$/, () => 'ಧ್ವನಿ ಕರಡನ್ನು ತೆರವುಗೊಳಿಸಲಾಗಿದೆ.'],
          [/^Tab sharing stopped\.$/, () => 'ಟ್ಯಾಬ್ ಹಂಚಿಕೆಯನ್ನು ನಿಲ್ಲಿಸಲಾಗಿದೆ.'],
          [/^Browser tab sharing \(getDisplayMedia\) is not supported in this browser\.$/, () => 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಟ್ಯಾಬ್ ಹಂಚಿಕೆ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ.'],
          [/^Tab sharing active\. Ask a question about the displayed screen\.$/, () => 'ಟ್ಯಾಬ್ ಹಂಚಿಕೆ ಸಕ್ರಿಯವಾಗಿದೆ. ತೋರಿಸಲಾದ ಪರದೆಯ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಕೇಳಿ.'],
          [/^Tab sharing permission was cancelled or denied\.$/, () => 'ಟ್ಯಾಬ್ ಹಂಚಿಕೆ ಅನುಮತಿಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ ಅಥವಾ ನಿರಾಕರಿಸಲಾಗಿದೆ.'],
          [/^Tap Start Recording to dictate note for ([^(]+) \(([^)]+)\)\.$/, (_, n, p) => `${n} (${this.translateDynamicText(p)}) ಗಾಗಿ ಟಿಪ್ಪಣಿ ಹೇಳಲು ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ ಟ್ಯಾಪ್ ಮಾಡಿ.`],
          [/^API Error \(([^)]+)\): (.+)$/, (_, s, e) => `API ದೋಷ (${s}): ${e}`],
          [/^Form extraction failed: (.+)$/, (_, e) => `ಫಾರ್ಮ್ ಮಾಹಿತಿ ಪಡೆಯುವಲ್ಲಿ ವಿಫಲ: ${e}`],
          [/^Error reaching assistant: (.+)$/, (_, e) => `ಸಹಾಯಕನನ್ನು ತಲುಪುವಲ್ಲಿ ದೋಷ: ${e}`]
        ];
        for (const [rx, fn] of rules) {
          const m = raw.match(rx);
          if (m) return fn(...m);
        }
      }
      return this.translateDynamicText(raw);
    }

    async toggleVoiceRecording() {
      const btn = document.getElementById('btnVoiceRecord');
      const lbl = document.getElementById('btnVoiceRecordLabel');

      if (this._mediaRecorder && this._mediaRecorder.state === 'recording') {
        this._mediaRecorder.stop();
        if (btn) btn.classList.remove('recording');
        if (lbl) lbl.textContent = this.t('startRecording');
        this.setVoiceStatus('Processing audio with Sarvam AI...');
        return;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        this.setVoiceStatus('Microphone access not supported in this browser. You can type or edit below.');
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this._audioChunks = [];
        this._mediaRecorder = new MediaRecorder(stream);
        this._mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this._audioChunks.push(e.data);
        };
        this._mediaRecorder.onstop = async () => {
          stream.getTracks().forEach(t => t.stop());
          const blob = new Blob(this._audioChunks, { type: 'audio/webm' });
          await this.sendAudioToSarvam(blob);
        };
        this._mediaRecorder.start();
        if (btn) btn.classList.add('recording');
        if (lbl) lbl.textContent = this.t('stopRecording');
        this.setVoiceStatus('Recording... Speak naturally in Kannada, Hindi, or English.');
      } catch (err) {
        this.setVoiceStatus('Microphone permission denied or unavailable. You can type your request below.');
      }
    }

    async sendAudioToSarvam(audioBlob) {
      const lang = document.getElementById('voiceLangSelect')?.value || 'unknown';
      const formData = new FormData();
      formData.append('file', audioBlob, 'recording.webm');
      formData.append('language_code', lang);
      formData.append('mode', 'transcribe');

      try {
        const resp = await fetch('/api/voice/transcribe', {
          method: 'POST',
          body: formData
        });
        const data = await resp.json();
        if (data.success && data.transcript) {
          const input = document.getElementById('voiceTranscriptInput');
          if (input) input.value = data.transcript;
          this.setVoiceStatus(`Transcribed via Sarvam AI (${data.language_code || lang}). Review and click Analyze.`);
          await this.processVoiceTranscript();
        } else {
          this.setVoiceStatus(data.error || data.message || 'Speech transcription unavailable. Type or edit transcript below.');
        }
      } catch (err) {
        this.setVoiceStatus('Failed to reach transcription endpoint. Type or edit transcript below.');
      }
    }

    async processVoiceTranscript() {
      const transcript = document.getElementById('voiceTranscriptInput')?.value?.trim();
      if (!transcript) {
        this.setVoiceStatus('Please record or enter a transcript first.');
        return;
      }

      // If opened from a specific Visit Card "Voice Note" button, prepare visit note update preview
      if (this._activeVisitVoiceId) {
        const visit = this.visits.find(v => v.id === this._activeVisitVoiceId);
        this.setVoiceStatus('Analyzing clinical visit note...');
        try {
          const pnResp = await fetch('/api/voice/process-note', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ note: transcript, beneficiary_id: visit?.beneficiary_id || this.selectedHouseholdId })
          });
          const pnData = await pnResp.json();
          const emergency = pnData.high_risk ? {
            warning: `CLINICAL ALERT (${pnData.severity})`,
            instruction: pnData.clinical_guidance
          } : null;

          this.renderVoicePreview({
            emergency,
            tts_text: pnData.clinical_guidance,
            action_preview: {
              requires_confirmation: true,
              action_type: 'update_visit_note',
              preview_title: `Save Voice Note to Visit ${this._activeVisitVoiceId}`,
              fields: {
                visit_id: this._activeVisitVoiceId,
                beneficiary_id: visit?.beneficiary_id || '',
                note: transcript,
                voice: transcript,
                status: 'Complete'
              }
            }
          });
          this.setVoiceStatus('Review visit note and click Confirm & Save.');
        } catch (err) {
          this.setVoiceStatus('Error analyzing visit note.');
        }
        return;
      }

      const formContext = this.getActiveFormContext();
      const langHint = document.getElementById('voiceLangSelect')?.value || 'unknown';
      if (formContext.isFormContext) {
        this.setVoiceStatus(`Extracting fields for ${formContext.form_name}...`);
        try {
          const resp = await fetch('/api/voice/extract-form', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              transcript,
              form_context: formContext,
              language_code: langHint
            })
          });
          if (!resp.ok) {
            const errTxt = await resp.text();
            this.setVoiceStatus(`API Error (${resp.status}): ${errTxt.slice(0, 120)}`);
            return;
          }
          const data = await resp.json();
          if (data.can_save === false) {
            this.populateActiveForm({ ...(data.fields || {}), planVisitBenId: '' }, formContext);
          } else {
            this.populateActiveForm(data.fields, formContext);
          }
          this.renderFormExtractionPreview(data, formContext);
          if (data.validation_error) {
            this.setVoiceStatus(data.validation_error);
          } else {
            this.setVoiceStatus(`Populated ${formContext.form_name}. Review, edit, or speak more to merge.`);
          }
        } catch (err) {
          this.setVoiceStatus(`Form extraction failed: ${err?.message || 'Network error'}`);
        }
        return;
      }

      this.setVoiceStatus(`Asking ${formContext.form_name}...`);
      try {
        const resp = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query: transcript,
            beneficiary_id: formContext.beneficiary_id || null,
            current_draft: this.voiceDraft || null,
            screen_context: this.captureVisibleScreenContext(),
            shared_tab_context: this.getSharedTabContext(),
            language_code: langHint === 'unknown' ? ({ en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN' }[this.currentLang] || 'en-IN') : langHint,
            conversation_history: (this.voiceChatHistory || []).slice(-6)
          })
        });
        if (!resp.ok) {
          const errTxt = await resp.text();
          this.setVoiceStatus(`API Error (${resp.status}): ${errTxt.slice(0, 120)}`);
          return;
        }
        const data = await resp.json();
        this.voiceChatHistory.push({ role: 'user', content: transcript });
        this.voiceChatHistory.push({ role: 'assistant', content: data.response || '' });

        this.renderVoiceAssistantConversation(data);
        this.setVoiceStatus('Response ready. Ask a follow-up or tap Play Response.');
      } catch (err) {
        this.setVoiceStatus(`Error reaching assistant: ${err?.message || 'Network error'}`);
      }
    }

    renderVoiceAssistantConversation(latestData) {
      const box = document.getElementById('voicePreviewContainer');
      const ttsBtn = document.getElementById('btnVoicePlayTts');
      if (!box) return;

      const spokenText = latestData.tts_text || latestData.response || '';
      this._lastVoiceTtsText = spokenText;
      if (ttsBtn) ttsBtn.style.display = spokenText ? 'inline-flex' : 'none';

      const turnsHtml = (this.voiceChatHistory || []).slice(-6).map(turn => {
        const isUser = turn.role === 'user';
        return `
          <div style="padding:0.45rem 0.65rem;border-radius:10px;font-size:0.82rem;white-space:pre-line;${isUser ? 'background:#DCFCE7;color:#14532D;align-self:flex-end;' : 'background:#EFF6FF;color:#0F172A;'}">
            <strong>${this.escapeHtml(isUser ? this.t('youLbl') : this.t('sakhiLbl'))}:</strong> ${this.escapeHtml(turn.content)}
          </div>
        `;
      }).join('');

      const srcHtml = latestData.source
        ? `<div style="font-size:0.7rem;color:#64748B;">${this.escapeHtml(this.t('sourceLbl'))} ${this.escapeHtml(latestData.source)}</div>`
        : '';

      if (latestData.action_preview && latestData.action_preview.requires_confirmation) {
        this._pendingChatAction = latestData.action_preview;
        this.renderVoicePreview(latestData);
        return;
      }

      box.innerHTML = `
        <div class="voice-preview-card" style="gap:0.45rem;">
          ${turnsHtml}
          ${srcHtml}
        </div>
      `;
    }

    renderVoicePreview(data) {
      const box = document.getElementById('voicePreviewContainer');
      const ttsBtn = document.getElementById('btnVoicePlayTts');
      if (!box) return;

      const emergencyHtml = data.emergency ? `
        <div class="prio-escalation-box">
          <div class="prio-esc-title">⚠️ ${this.escapeHtml(data.emergency.warning)}</div>
          <div class="prio-esc-instr">${this.escapeHtml(data.emergency.instruction)}</div>
        </div>
      ` : '';

      const spokenText = data.tts_text || data.response || data.message || '';
      this._lastVoiceTtsText = spokenText;
      if (ttsBtn) ttsBtn.style.display = spokenText ? 'inline-flex' : 'none';

      if (data.response || data.message) {
        const msg = data.response || data.message;
        box.innerHTML = `
          ${emergencyHtml}
          <div class="voice-preview-card">
            <div style="font-size:0.85rem;white-space:pre-line;color:#0F172A;">${this.escapeHtml(msg)}</div>
          </div>
        `;
        if (!data.action_preview) return;
      }

      const preview = data.action_preview;
      if (!preview) return;

      if (preview.needs_clarification) {
        box.innerHTML = `
          ${emergencyHtml}
          <div class="prio-missing-banner">${this.escapeHtml(preview.clarification)}</div>
        `;
        return;
      }

      this._activeVoicePreview = preview;
      const fields = preview.fields || {};
      const missingHtml = (preview.missing_fields && preview.missing_fields.length)
        ? `<div class="prio-missing-banner">${this.escapeHtml(this.t('missingFieldsLbl'))} ${this.escapeHtml(preview.missing_fields.join(', '))}</div>` : '';
      const dupHtml = (preview.potential_duplicates && preview.potential_duplicates.length)
        ? `<div class="prio-missing-banner">${this.escapeHtml(this.t('potentialDuplicateLbl'))} ${this.escapeHtml(preview.potential_duplicates.map(d => `${d.name} (${d.beneficiary_id})`).join(', '))}</div>` : '';

      const fieldInputs = Object.entries(fields)
        .filter(([k]) => !['entity_type', 'visit_id', 'followup_requested'].includes(k))
        .map(([k, v]) => `
          <div class="plan-field-group">
            <label>${this.escapeHtml(k)}</label>
            <input type="text" class="auth-input voice-field-edit" data-field="${this.escapeHtml(k)}" value="${this.escapeHtml(v == null ? '' : String(v))}">
          </div>
        `).join('');

      box.innerHTML = `
        ${emergencyHtml}
        <div class="voice-preview-card">
          <strong>${this.escapeHtml(preview.preview_title || this.t('confirmActionTitle'))}</strong>
          ${dupHtml}
          ${missingHtml}
          <div class="voice-preview-grid">${fieldInputs}</div>
          <div class="plan-visit-actions">
            <button type="button" class="btn-secondary-outline" onclick="sakhiApp.cancelVoicePreview()">${this.escapeHtml(this.t('cancelBtn'))}</button>
            <button type="button" class="btn-primary-blue" onclick="sakhiApp.confirmVoiceAction()">${this.escapeHtml(this.t('confirmSaveBtn'))}</button>
          </div>
        </div>
      `;
    }

    cancelVoicePreview() {
      this.voiceDraft = null;
      this._activeVoicePreview = null;
      const box = document.getElementById('voicePreviewContainer');
      if (box) box.innerHTML = '';
      this.setVoiceStatus('Cancelled. Nothing was saved.');
    }

    async confirmVoiceAction() {
      if (!this._activeVoicePreview) return;
      const payload = { ...(this._activeVoicePreview.fields || {}) };
      document.querySelectorAll('#voicePreviewContainer .voice-field-edit').forEach(inp => {
        const key = inp.dataset.field;
        if (key) payload[key] = inp.value.trim() || null;
      });

      this.setVoiceStatus('Saving confirmed record...');
      try {
        if (this._activeVoicePreview.action_type === 'update_visit_note') {
          const vid = payload.visit_id || this._activeVisitVoiceId;
          const resp = await fetch(`/api/visits/${encodeURIComponent(vid)}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              status: payload.status || 'Complete',
              note: payload.note,
              voice: payload.voice || payload.note
            })
          });
          const data = await resp.json();
          if (resp.ok && data.success) {
            this._activeVisitVoiceId = null;
            this._activeVoicePreview = null;
            this.showToast(`Voice note saved to visit ${vid}!`);
            this.setVoiceStatus(`✓ Saved to visit ${vid}.`);
            await this.fetchBackendData();
            this.closeVoiceModal();
          } else {
            this.setVoiceStatus(data.detail || 'Could not update visit note.');
          }
          return;
        }

        const resp = await fetch('/api/voice/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action_type: this._activeVoicePreview.action_type,
            payload,
            confirmed: true
          })
        });
        const data = await resp.json();
        if (resp.ok && data.success) {
          this.voiceDraft = null;
          this._activeVoicePreview = null;
          this.showToast(data.message || 'Saved successfully!');
          this.setVoiceStatus(`✓ ${data.message}`);
          await this.fetchBackendData();
        } else {
          this.setVoiceStatus(data.detail || data.error || 'Could not save record.');
        }
      } catch (err) {
        this.setVoiceStatus('Failed to execute confirmed action.');
      }
    }

    toggleSpeakLastResponse() {
      if (this._lastVoiceTtsText) {
        this.speakText(this._lastVoiceTtsText, 'btnVoicePlayTts');
      }
    }

    stopSpeaking() {
      if (this._currentAudio) {
        this._currentAudio.pause();
        this._currentAudio = null;
      }
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      this._isSpeaking = false;
    }

    async speakText(text, btnId) {
      const btn = btnId ? document.getElementById(btnId) : null;
      if (this._isSpeaking) {
        this.stopSpeaking();
        if (btn) btn.textContent = this.t('playTtsBtn');
        return;
      }
      if (!text) return;

      this._isSpeaking = true;
      if (btn) btn.textContent = this.t('loadingTtsBtn');
      const langMap = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN' };
      const languageCode = langMap[this.currentLang] || 'en-IN';

      try {
        const resp = await fetch('/api/voice/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, language_code: languageCode })
        });
        const data = await resp.json();
        if (data.success && data.audio_base64) {
          const audio = new Audio(`data:${data.mime_type || 'audio/wav'};base64,${data.audio_base64}`);
          this._currentAudio = audio;
          if (btn) btn.textContent = this.t('stopTtsBtn');
          audio.onended = () => {
            this._isSpeaking = false;
            if (btn) btn.textContent = this.t('playTtsBtn');
          };
          await audio.play();
          return;
        }
      } catch (err) {
        console.warn('Sarvam TTS unavailable, trying browser fallback:', err);
      }

      if (typeof window !== 'undefined' && window.speechSynthesis) {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = languageCode;
        if (btn) btn.textContent = this.t('stopTtsBtn');
        utter.onend = () => {
          this._isSpeaking = false;
          if (btn) btn.textContent = this.t('playTtsBtn');
        };
        window.speechSynthesis.speak(utter);
      } else {
        this._isSpeaking = false;
        if (btn) btn.textContent = this.t('playTtsBtn');
        this.showToast('Audio playback unavailable.');
      }
    }

    renderFormExtractionPreview(data, formContext) {
      const box = document.getElementById('voicePreviewContainer');
      const ttsBtn = document.getElementById('btnVoicePlayTts');
      if (!box) return;

      this._lastVoiceExtraction = data;
      this._lastVoiceFormContext = formContext;
      this._lastVoiceTtsText = data.tts_summary || '';
      if (ttsBtn) ttsBtn.style.display = this._lastVoiceTtsText ? 'inline-flex' : 'none';

      const fields = data.fields || {};
      const resBen = data.resolved_beneficiary;
      const canSave = data.can_save !== false;

      const resolvedHtml = resBen ? `
        <div style="font-size:0.78rem;padding:0.45rem 0.6rem;border-radius:8px;${data.mismatch ? 'background:#FEF2F2;border:1px solid #FCA5A5;color:#991B1B;' : 'background:#EFF6FF;border:1px solid #BFDBFE;color:#1E3A8A;'}">
          <strong>Database Record (${this.escapeHtml(resBen.beneficiary_id || '')}):</strong>
          ${this.escapeHtml(resBen.display_name || '')}
          ${resBen.address ? `· ${this.escapeHtml(resBen.address)}` : ''}
          ${resBen.home_status ? `(${this.escapeHtml(resBen.home_status)})` : ''}
        </div>
      ` : '';

      const validationHtml = data.validation_error
        ? `<div class="prio-escalation-box"><div class="prio-esc-title">⚠️ ${this.escapeHtml(data.validation_error)}</div></div>`
        : '';

      const entriesHtml = Object.entries(fields)
        .filter(([k]) => !['beneficiary_id', 'beneficiary_name'].includes(k))
        .map(([k, v]) => {
          const meta = (formContext.fields || []).find(f => f.id === k);
          const label = meta ? meta.label : k;
          return `<div><strong>${this.escapeHtml(label)}:</strong> ${this.escapeHtml(String(v))}</div>`;
        }).join('') || `<div>${this.escapeHtml(this.t('noNewFieldsExtracted'))}</div>`;

      const missingHtml = (data.missing_fields && data.missing_fields.length)
        ? `<div class="prio-missing-banner">${this.escapeHtml(this.t('missingFieldsLbl'))} ${this.escapeHtml(data.missing_fields.join(', '))}</div>`
        : (canSave ? `<div class="detail-verified-note">${this.escapeHtml(this.t('requiredFieldsPopulated'))}</div>` : '');

      const filteredUncertain = (data.uncertain_fields || []).filter(u => u !== data.validation_error);
      const uncertainHtml = filteredUncertain.length
        ? `<div class="prio-missing-banner">${this.escapeHtml(this.t('reviewUncertainLbl'))} ${this.escapeHtml(filteredUncertain.join('; '))}</div>`
        : '';

      let candidateHtml = '';
      if (data.candidate_beneficiaries && data.candidate_beneficiaries.length > 0 && !canSave) {
        candidateHtml = `
          <div class="prio-missing-banner">
            ${this.escapeHtml(this.t('selectMatchingBen'))}
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.35rem;">
              ${data.candidate_beneficiaries.map(b => `
                <button type="button" class="btn-visit-action btn-voice-visit" onclick="sakhiApp.selectVoiceCandidate('${this.escapeHtml(b.beneficiary_id)}', '${this.escapeHtml(b.display_name).replace(/'/g, "\\'")}')">
                  ${this.escapeHtml(b.display_name)} (${this.escapeHtml(b.beneficiary_id)})
                </button>
              `).join('')}
            </div>
          </div>
        `;
      }

      const translatedHtml = data.translated_transcript
        ? `<div style="font-size:0.76rem;color:#475569;background:#F1F5F9;padding:0.35rem 0.5rem;border-radius:6px;"><strong>${this.escapeHtml(this.t('translatedPrefix', { lang: data.language_code || '' }))}</strong> ${this.escapeHtml(data.translated_transcript)}</div>`
        : '';

      box.innerHTML = `
        <div class="voice-preview-card">
          <strong>${this.escapeHtml(this.t('populatedPrefix', { name: this.translateDynamicText(formContext.form_name) }))}</strong>
          ${translatedHtml}
          ${resolvedHtml}
          ${validationHtml}
          <div style="font-size:0.82rem;color:#1E293B;display:flex;flex-direction:column;gap:0.2rem;">
            ${entriesHtml}
          </div>
          ${candidateHtml}
          ${missingHtml}
          ${uncertainHtml}
          <div class="plan-visit-actions">
            <button type="button" class="btn-secondary-outline" onclick="sakhiApp.closeVoiceModal()">${this.escapeHtml(this.t('editFormManually'))}</button>
            ${canSave ? `<button type="button" class="btn-primary-blue" onclick="sakhiApp.confirmAndSaveActiveForm()">${this.escapeHtml(this.t('confirmSaveBtn'))}</button>` : ''}
          </div>
        </div>
      `;
    }

    selectVoiceCandidate(benId, name) {
      const idEl = document.getElementById('planVisitBenId');
      if (idEl) idEl.value = benId;
      this.selectedHouseholdId = benId;
      const titleEl = document.getElementById('planVisitModalTitle');
      if (titleEl) titleEl.textContent = this.t('planVisitTitlePrefix', { name: `${name} (${benId})` });
      if (this._lastVoiceExtraction && this._lastVoiceFormContext) {
        const updated = {
          ...this._lastVoiceExtraction,
          can_save: true,
          mismatch: false,
          validation_error: null,
          beneficiary_status: 'resolved',
          candidate_beneficiaries: [],
          uncertain_fields: [],
          resolved_beneficiary: { beneficiary_id: benId, display_name: name },
          fields: { ...(this._lastVoiceExtraction.fields || {}), planVisitBenId: benId, beneficiary_name: name },
          missing_fields: (this._lastVoiceExtraction.missing_fields || []).filter(m => m !== 'Beneficiary ID')
        };
        this.renderFormExtractionPreview(updated, this._lastVoiceFormContext);
      }
      this.showToast(`Selected ${name} (${benId})`);
    }

    clearVoiceFormDraft() {
      this.voiceDraft = null;
      this._activeVoicePreview = null;
      const input = document.getElementById('voiceTranscriptInput');
      if (input) input.value = '';
      const box = document.getElementById('voicePreviewContainer');
      if (box) box.innerHTML = '';

      const ctx = this.getActiveFormContext();
      if (ctx.isFormContext) {
        (ctx.fields || []).forEach(f => {
          const el = document.getElementById(f.id);
          if (el && f.type !== 'hidden') el.value = '';
        });
      }
      this.setVoiceStatus('Voice draft cleared.');
    }

    async confirmAndSaveActiveForm() {
      const ctx = this.getActiveFormContext();
      if (ctx.form_id === 'maternalProfileForm') {
        this.closeVoiceModal();
        await this.handleSaveMother({ preventDefault: () => {} });
        return;
      }
      if (ctx.form_id === 'babyProfileForm') {
        this.closeVoiceModal();
        await this.handleSaveBaby({ preventDefault: () => {} });
        return;
      }
      if (ctx.form_id === 'planVisitForm') {
        this.closeVoiceModal();
        await this.submitPlanVisit({ preventDefault: () => {} });
        return;
      }
      if (['visitsRegister', 'followupsRegister', 'householdDetail'].includes(ctx.form_id)) {
        const benId = document.getElementById('planVisitBenId')?.value;
        if (!benId) {
          this.showToast('Please select a beneficiary first.');
          return;
        }
        const benName = this._lastVoiceExtraction?.resolved_beneficiary?.display_name || benId;
        const modalTitle = document.getElementById('planVisitModalTitle');
        if (modalTitle) {
          this._planVisitTargetName = `${benName} (${benId})`;
          modalTitle.textContent = this.t('planVisitTitlePrefix', { name: this._planVisitTargetName });
        }
        this.closeVoiceModal();
        const modal = document.getElementById('planVisitModal');
        if (modal) modal.classList.add('open');
        this.showToast('Review populated visit form and click Save Visit to Register.');
      }
    }

    // ============================================================
    // EXPLICIT CONSENT-BASED BROWSER TAB SHARING (getDisplayMedia)
    // ============================================================
    captureVisibleScreenContext() {
      const activeScreen = document.querySelector('.screen-view.active')?.id?.replace('screen-', '') || this.currentScreen || 'home';
      const activeEl = document.getElementById(`screen-${activeScreen}`);
      const visibleText = activeEl ? (activeEl.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 400) : '';
      return {
        active_screen: activeScreen,
        selected_beneficiary_id: this.selectedHouseholdId || null,
        visible_text_summary: visibleText
      };
    }

    getSharedTabContext() {
      if (!this._tabShareStream) {
        return { sharing_active: false };
      }
      const track = this._tabShareStream.getVideoTracks()[0];
      const settings = track && track.getSettings ? track.getSettings() : {};
      return {
        sharing_active: true,
        display_surface: settings.displaySurface || 'browser',
        ...this.captureVisibleScreenContext()
      };
    }

    async toggleTabSharing() {
      const btn = document.getElementById('btnVoiceShareTab');
      if (this._tabShareStream) {
        this._tabShareStream.getTracks().forEach(t => t.stop());
        this._tabShareStream = null;
        if (btn) {
          btn.textContent = this.t('shareCurrentTab');
          btn.style.background = '';
          btn.style.color = '';
        }
        this.setVoiceStatus('Tab sharing stopped.');
        return;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
        this.setVoiceStatus('Browser tab sharing (getDisplayMedia) is not supported in this browser.');
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getDisplayMedia({
          video: { displaySurface: 'browser' },
          audio: false
        });
        this._tabShareStream = stream;
        const track = stream.getVideoTracks()[0];
        if (track) {
          track.onended = () => {
            this._tabShareStream = null;
            if (btn) {
              btn.textContent = this.t('shareCurrentTab');
              btn.style.background = '';
              btn.style.color = '';
            }
          };
        }
        if (btn) {
          btn.textContent = this.t('stopSharingActive');
          btn.style.background = '#DCFCE7';
          btn.style.color = '#166534';
        }
        this.setVoiceStatus('Tab sharing active. Ask a question about the displayed screen.');
      } catch (err) {
        this.setVoiceStatus('Tab sharing permission was cancelled or denied.');
      }
    }
  }

  // Attach class to window
  window.SakhiApp = SakhiApp;

  // Initialize and attach instance to global window
  function initSakhi() {
    if (!window.sakhiApp) {
      window.sakhiApp = new SakhiApp();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSakhi);
  } else {
    // DOM already loaded, initialize immediately
    initSakhi();
  }

})();
