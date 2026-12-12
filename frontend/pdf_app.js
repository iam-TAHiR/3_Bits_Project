(() => {
  "use strict";

  const PDF_I18N = {
    en: {
      pageTitle: "ASHA Sakhi | Reports",
      brandName: "ASHA Sakhi",
      brandSubtitle: "Reports workspace",
      navIndividual: "Individual reports",
      navRegisters: "Full registers",
      navVaccination: "Vaccination reports",
      navSpecial: "Special reports",
      connNotChecked: "API connection not checked",
      eyebrowCenter: "REPORT CENTER",
      pageHeading: "Generate reports",
      pageIntro: "Choose a report, enter the required details, and download the PDF.",
      backendApiLbl: "Backend API",
      testBtn: "Test",
      apiStatusDefault: "Set this to the address where FastAPI is running.",
      eyebrowLookup: "LOOK UP A RECORD",
      lookupIntro: "Enter the exact ID from your records.",
      childProfileTitle: "Child profile",
      childProfileDesc: "Profile, parent details, vaccination information and next visit.",
      motherProfileTitle: "Mother profile",
      motherProfileDesc: "Pregnancy details, status and maternal vaccination information.",
      hhProfileTitle: "Household consolidated profile",
      hhProfileDesc: "Household, children, pregnancy records and visit history together.",
      visitReportTitle: "Individual visit",
      visitReportDesc: "Complete details and flag information for one visit.",
      beneficiaryIdLbl: "Beneficiary ID",
      hhBenIdLbl: "Household beneficiary ID",
      visitIdLbl: "Visit ID",
      phBenId: "e.g. B_001",
      phVisitId: "e.g. V011",
      dlChildBtn: "Download child PDF",
      dlMotherBtn: "Download mother PDF",
      dlHhBtn: "Download household PDF",
      dlVisitBtn: "Download visit PDF",
      eyebrowDatasets: "COMPLETE DATASETS",
      registersIntro: "Generate a PDF containing all records in a register.",
      childrenRegTitle: "Children register",
      childrenRegDesc: "All child records.",
      hhRegTitle: "Household register",
      hhRegDesc: "All household records.",
      pregRegTitle: "Pregnancy register",
      pregRegDesc: "All pregnancy records.",
      visitsRegTitle: "Visits register",
      visitsRegDesc: "All visit records.",
      dlPdfBtn: "Download PDF",
      eyebrowImmunisation: "IMMUNISATION TRACKING",
      vacIntro: "View recorded, due and upcoming vaccinations.",
      childVacTitle: "Children vaccination report",
      childVacDesc: "Vaccinations taken, due and next vaccination for children.",
      motherVacTitle: "Mother vaccination report",
      motherVacDesc: "Maternal vaccinations taken, due and next vaccination.",
      eyebrowFiltered: "FILTERED REPORTS",
      specialIntro: "Filter records by pregnancy status or visit flag.",
      pregStatusTitle: "Pregnancy status report",
      pregStatusDesc: "Generate the pregnancy register for a selected status.",
      visitFlagTitle: "Visit flag report",
      visitFlagDesc: "Generate visits filtered by the assigned flag.",
      statusLbl: "Status",
      flagLbl: "Flag",
      optAll: "ALL",
      optActive: "ACTIVE",
      optCompleted: "COMPLETED",
      optHighRisk: "HIGH_RISK",
      optAllFlags: "ALL flags",
      optNone: "NONE",
      footerText: "ASHA Sakhi · PDF Report Center",
      reqChild: "child beneficiary ID",
      reqMother: "mother beneficiary ID",
      reqHousehold: "household beneficiary ID",
      reqVisit: "visit ID",
      pleaseEnter: "Please enter {label}.",
      noApiRoute: "This report has no configured API route.",
      enterFastApi: "Enter the FastAPI address first.",
      generatingPdf: "Generating PDF…",
      emptyFile: "The API returned an empty file.",
      invalidPdf: "The response is not a valid PDF. Check the FastAPI route and server console.",
      downloadedMsg: "{filename} downloaded.",
      couldNotGenerate: "Could not generate PDF: {error}",
      enterBaseUrl: "Enter the FastAPI base URL first.",
      checkingBackend: "Checking backend…",
      dbNotFound: "API is running, but database was not found: {path}",
      connectedDbFound: "Connected · Database found",
      apiDbConnected: "API and database connected",
      backendSuccess: "Backend and database connection successful.",
      connIssue: "Connection issue: {error}",
      apiConnIssue: "API connection issue",
      backendCheckFailed: "Backend check failed: {error}. Confirm Uvicorn is running and the API URL is correct."
    },
    hi: {
      pageTitle: "आशा सखी | रिपोर्ट",
      brandName: "आशा सखी",
      brandSubtitle: "रिपोर्ट कार्यक्षेत्र",
      navIndividual: "व्यक्तिगत रिपोर्ट",
      navRegisters: "पूर्ण रजिस्टर",
      navVaccination: "टीकाकरण रिपोर्ट",
      navSpecial: "विशेष रिपोर्ट",
      connNotChecked: "API कनेक्शन जाँचा नहीं गया",
      eyebrowCenter: "रिपोर्ट केंद्र",
      pageHeading: "रिपोर्ट बनाएँ",
      pageIntro: "रिपोर्ट चुनें, आवश्यक विवरण दर्ज करें और PDF डाउनलोड करें।",
      backendApiLbl: "बैकएंड API",
      testBtn: "जाँचें",
      apiStatusDefault: "यहाँ वह पता दर्ज करें जहाँ FastAPI चल रहा है।",
      eyebrowLookup: "रिकॉर्ड खोजें",
      lookupIntro: "अपने रिकॉर्ड से सटीक ID दर्ज करें।",
      childProfileTitle: "शिशु प्रोफ़ाइल",
      childProfileDesc: "प्रोफ़ाइल, माता-पिता का विवरण, टीकाकरण जानकारी और अगली विज़िट।",
      motherProfileTitle: "माता प्रोफ़ाइल",
      motherProfileDesc: "गर्भावस्था विवरण, स्थिति और मातृ टीकाकरण जानकारी।",
      hhProfileTitle: "परिवार समेकित प्रोफ़ाइल",
      hhProfileDesc: "परिवार, बच्चे, गर्भावस्था रिकॉर्ड और विज़िट इतिहास एक साथ।",
      visitReportTitle: "व्यक्तिगत विज़िट",
      visitReportDesc: "एक विज़िट का पूरा विवरण और फ़्लैग जानकारी।",
      beneficiaryIdLbl: "लाभार्थी ID",
      hhBenIdLbl: "परिवार लाभार्थी ID",
      visitIdLbl: "विज़िट ID",
      phBenId: "जैसे B_001",
      phVisitId: "जैसे V011",
      dlChildBtn: "शिशु PDF डाउनलोड करें",
      dlMotherBtn: "माता PDF डाउनलोड करें",
      dlHhBtn: "परिवार PDF डाउनलोड करें",
      dlVisitBtn: "विज़िट PDF डाउनलोड करें",
      eyebrowDatasets: "पूर्ण डेटासेट",
      registersIntro: "किसी रजिस्टर के सभी रिकॉर्ड की PDF बनाएँ।",
      childrenRegTitle: "शिशु रजिस्टर",
      childrenRegDesc: "सभी शिशु रिकॉर्ड।",
      hhRegTitle: "परिवार रजिस्टर",
      hhRegDesc: "सभी परिवार रिकॉर्ड।",
      pregRegTitle: "गर्भावस्था रजिस्टर",
      pregRegDesc: "सभी गर्भावस्था रिकॉर्ड।",
      visitsRegTitle: "विज़िट रजिस्टर",
      visitsRegDesc: "सभी विज़िट रिकॉर्ड।",
      dlPdfBtn: "PDF डाउनलोड करें",
      eyebrowImmunisation: "टीकाकरण ट्रैकिंग",
      vacIntro: "दर्ज, देय और आगामी टीकाकरण देखें।",
      childVacTitle: "शिशु टीकाकरण रिपोर्ट",
      childVacDesc: "बच्चों को लगे, देय और अगले टीके।",
      motherVacTitle: "माता टीकाकरण रिपोर्ट",
      motherVacDesc: "माताओं को लगे, देय और अगले टीके।",
      eyebrowFiltered: "फ़िल्टर की गई रिपोर्ट",
      specialIntro: "गर्भावस्था स्थिति या विज़िट फ़्लैग के अनुसार रिकॉर्ड फ़िल्टर करें।",
      pregStatusTitle: "गर्भावस्था स्थिति रिपोर्ट",
      pregStatusDesc: "चयनित स्थिति के लिए गर्भावस्था रजिस्टर बनाएँ।",
      visitFlagTitle: "विज़िट फ़्लैग रिपोर्ट",
      visitFlagDesc: "निर्धारित फ़्लैग के अनुसार फ़िल्टर की गई विज़िट बनाएँ।",
      statusLbl: "स्थिति",
      flagLbl: "फ़्लैग",
      optAll: "सभी",
      optActive: "सक्रिय",
      optCompleted: "पूर्ण",
      optHighRisk: "उच्च जोखिम",
      optAllFlags: "सभी फ़्लैग",
      optNone: "कोई नहीं",
      footerText: "आशा सखी · PDF रिपोर्ट केंद्र",
      reqChild: "शिशु लाभार्थी ID",
      reqMother: "माता लाभार्थी ID",
      reqHousehold: "परिवार लाभार्थी ID",
      reqVisit: "विज़िट ID",
      pleaseEnter: "कृपया {label} दर्ज करें।",
      noApiRoute: "इस रिपोर्ट के लिए कोई API मार्ग कॉन्फ़िगर नहीं है।",
      enterFastApi: "पहले FastAPI पता दर्ज करें।",
      generatingPdf: "PDF बन रही है…",
      emptyFile: "API ने खाली फ़ाइल लौटाई।",
      invalidPdf: "प्रतिक्रिया मान्य PDF नहीं है। FastAPI मार्ग और सर्वर कंसोल जांचें।",
      downloadedMsg: "{filename} डाउनलोड हो गई।",
      couldNotGenerate: "PDF नहीं बन सकी: {error}",
      enterBaseUrl: "पहले FastAPI बेस URL दर्ज करें।",
      checkingBackend: "बैकएंड की जाँच हो रही है…",
      dbNotFound: "API चल रहा है, लेकिन डेटाबेस नहीं मिला: {path}",
      connectedDbFound: "कनेक्टेड · डेटाबेस मिला",
      apiDbConnected: "API और डेटाबेस कनेक्ट हैं",
      backendSuccess: "बैकएंड और डेटाबेस कनेक्शन सफल।",
      connIssue: "कनेक्शन समस्या: {error}",
      apiConnIssue: "API कनेक्शन समस्या",
      backendCheckFailed: "बैकएंड जाँच विफल: {error}। पुष्टि करें कि Uvicorn चल रहा है और API URL सही है।"
    },
    kn: {
      pageTitle: "ಆಶಾ ಸಖಿ | ವರದಿಗಳು",
      brandName: "ಆಶಾ ಸಖಿ",
      brandSubtitle: "ವರದಿಗಳ ಕಾರ್ಯಕ್ಷೇತ್ರ",
      navIndividual: "ವೈಯಕ್ತಿಕ ವರದಿಗಳು",
      navRegisters: "ಪೂರ್ಣ ನೋಂದಣಿಗಳು",
      navVaccination: "ಲಸಿಕೆ ವರದಿಗಳು",
      navSpecial: "ವಿಶೇಷ ವರದಿಗಳು",
      connNotChecked: "API ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿಲ್ಲ",
      eyebrowCenter: "ವರದಿ ಕೇಂದ್ರ",
      pageHeading: "ವರದಿಗಳನ್ನು ರಚಿಸಿ",
      pageIntro: "ವರದಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಅಗತ್ಯ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ ಮತ್ತು PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
      backendApiLbl: "ಬ್ಯಾಕೆಂಡ್ API",
      testBtn: "ಪರೀಕ್ಷಿಸಿ",
      apiStatusDefault: "FastAPI ಚಾಲನೆಯಲ್ಲಿರುವ ವಿಳಾಸವನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಿ.",
      eyebrowLookup: "ದಾಖಲೆಯನ್ನು ಹುಡುಕಿ",
      lookupIntro: "ನಿಮ್ಮ ದಾಖಲೆಗಳಿಂದ ನಿಖರವಾದ ID ನಮೂದಿಸಿ.",
      childProfileTitle: "ಮಗುವಿನ ಪ್ರೊಫೈಲ್",
      childProfileDesc: "ಪ್ರೊಫೈಲ್, ಪೋಷಕರ ವಿವರಗಳು, ಲಸಿಕೆ ಮಾಹಿತಿ ಮತ್ತು ಮುಂದಿನ ಭೇಟಿ.",
      motherProfileTitle: "ತಾಯಿಯ ಪ್ರೊಫೈಲ್",
      motherProfileDesc: "ಗರ್ಭಾವಸ್ಥೆಯ ವಿವರಗಳು, ಸ್ಥಿತಿ ಮತ್ತು ತಾಯಿಯ ಲಸಿಕೆ ಮಾಹಿತಿ.",
      hhProfileTitle: "ಕುಟುಂಬದ ಸಮಗ್ರ ಪ್ರೊಫೈಲ್",
      hhProfileDesc: "ಕುಟುಂಬ, ಮಕ್ಕಳು, ಗರ್ಭಾವಸ್ಥೆ ದಾಖಲೆಗಳು ಮತ್ತು ಭೇಟಿ ಇತಿಹಾಸ ಒಟ್ಟಿಗೆ.",
      visitReportTitle: "ವೈಯಕ್ತಿಕ ಭೇಟಿ",
      visitReportDesc: "ಒಂದು ಭೇಟಿಯ ಸಂಪೂರ್ಣ ವಿವರಗಳು ಮತ್ತು ಫ್ಲ್ಯಾಗ್ ಮಾಹಿತಿ.",
      beneficiaryIdLbl: "ಫಲಾನುಭವಿ ID",
      hhBenIdLbl: "ಕುಟುಂಬ ಫಲಾನುಭವಿ ID",
      visitIdLbl: "ಭೇಟಿ ID",
      phBenId: "ಉದಾ. B_001",
      phVisitId: "ಉದಾ. V011",
      dlChildBtn: "ಮಗುವಿನ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
      dlMotherBtn: "ತಾಯಿಯ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
      dlHhBtn: "ಕುಟುಂಬದ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
      dlVisitBtn: "ಭೇಟಿಯ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
      eyebrowDatasets: "ಪೂರ್ಣ ಡೇಟಾಸೆಟ್‌ಗಳು",
      registersIntro: "ನೋಂದಣಿಯಲ್ಲಿರುವ ಎಲ್ಲಾ ದಾಖಲೆಗಳ PDF ರಚಿಸಿ.",
      childrenRegTitle: "ಮಕ್ಕಳ ನೋಂದಣಿ",
      childrenRegDesc: "ಎಲ್ಲಾ ಮಕ್ಕಳ ದಾಖಲೆಗಳು.",
      hhRegTitle: "ಕುಟುಂಬ ನೋಂದಣಿ",
      hhRegDesc: "ಎಲ್ಲಾ ಕುಟುಂಬ ದಾಖಲೆಗಳು.",
      pregRegTitle: "ಗರ್ಭಾವಸ್ಥೆ ನೋಂದಣಿ",
      pregRegDesc: "ಎಲ್ಲಾ ಗರ್ಭಾವಸ್ಥೆ ದಾಖಲೆಗಳು.",
      visitsRegTitle: "ಭೇಟಿ ನೋಂದಣಿ",
      visitsRegDesc: "ಎಲ್ಲಾ ಭೇಟಿ ದಾಖಲೆಗಳು.",
      dlPdfBtn: "PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
      eyebrowImmunisation: "ಲಸಿಕೆ ಟ್ರ್ಯಾಕಿಂಗ್",
      vacIntro: "ನೀಡಿದ, ಬಾಕಿ ಇರುವ ಮತ್ತು ಮುಂಬರುವ ಲಸಿಕೆಗಳನ್ನು ನೋಡಿ.",
      childVacTitle: "ಮಕ್ಕಳ ಲಸಿಕೆ ವರದಿ",
      childVacDesc: "ಮಕ್ಕಳಿಗೆ ನೀಡಿದ, ಬಾಕಿ ಇರುವ ಮತ್ತು ಮುಂದಿನ ಲಸಿಕೆಗಳು.",
      motherVacTitle: "ತಾಯಿಯ ಲಸಿಕೆ ವರದಿ",
      motherVacDesc: "ತಾಯಂದಿರಿಗೆ ನೀಡಿದ, ಬಾಕಿ ಇರುವ ಮತ್ತು ಮುಂದಿನ ಲಸಿಕೆಗಳು.",
      eyebrowFiltered: "ಫಿಲ್ಟರ್ ಮಾಡಿದ ವರದಿಗಳು",
      specialIntro: "ಗರ್ಭಾವಸ್ಥೆ ಸ್ಥಿತಿ ಅಥವಾ ಭೇಟಿ ಫ್ಲ್ಯಾಗ್ ಪ್ರಕಾರ ದಾಖಲೆಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ.",
      pregStatusTitle: "ಗರ್ಭಾವಸ್ಥೆ ಸ್ಥಿತಿ ವರದಿ",
      pregStatusDesc: "ಆಯ್ಕೆಮಾಡಿದ ಸ್ಥಿತಿಗಾಗಿ ಗರ್ಭಾವಸ್ಥೆ ನೋಂದಣಿಯನ್ನು ರಚಿಸಿ.",
      visitFlagTitle: "ಭೇಟಿ ಫ್ಲ್ಯಾಗ್ ವರದಿ",
      visitFlagDesc: "ನಿಯೋಜಿಸಿದ ಫ್ಲ್ಯಾಗ್ ಪ್ರಕಾರ ಫಿಲ್ಟರ್ ಮಾಡಿದ ಭೇಟಿಗಳನ್ನು ರಚಿಸಿ.",
      statusLbl: "ಸ್ಥಿತಿ",
      flagLbl: "ಫ್ಲ್ಯಾಗ್",
      optAll: "ಎಲ್ಲಾ",
      optActive: "ಸಕ್ರಿಯ",
      optCompleted: "ಪೂರ್ಣಗೊಂಡಿದೆ",
      optHighRisk: "ಹೆಚ್ಚಿನ ಅಪಾಯ",
      optAllFlags: "ಎಲ್ಲಾ ಫ್ಲ್ಯಾಗ್‌ಗಳು",
      optNone: "ಯಾವುದೂ ಇಲ್ಲ",
      footerText: "ಆಶಾ ಸಖಿ · PDF ವರದಿ ಕೇಂದ್ರ",
      reqChild: "ಮಗುವಿನ ಫಲಾನುಭವಿ ID",
      reqMother: "ತಾಯಿಯ ಫಲಾನುಭವಿ ID",
      reqHousehold: "ಕುಟುಂಬ ಫಲಾನುಭವಿ ID",
      reqVisit: "ಭೇಟಿ ID",
      pleaseEnter: "ದಯವಿಟ್ಟು {label} ನಮೂದಿಸಿ.",
      noApiRoute: "ಈ ವರದಿಗೆ ಯಾವುದೇ API ಮಾರ್ಗವನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಲಾಗಿಲ್ಲ.",
      enterFastApi: "ಮೊದಲು FastAPI ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.",
      generatingPdf: "PDF ರಚಿಸಲಾಗುತ್ತಿದೆ…",
      emptyFile: "API ಖಾಲಿ ಫೈಲ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸಿದೆ.",
      invalidPdf: "ಪ್ರತಿಕ್ರಿಯೆಯು ಮಾನ್ಯ PDF ಅಲ್ಲ. FastAPI ಮಾರ್ಗ ಮತ್ತು ಸರ್ವರ್ ಕನ್ಸೋಲ್ ಪರಿಶೀಲಿಸಿ.",
      downloadedMsg: "{filename} ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ.",
      couldNotGenerate: "PDF ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: {error}",
      enterBaseUrl: "ಮೊದಲು FastAPI ಬೇಸ್ URL ನಮೂದಿಸಿ.",
      checkingBackend: "ಬ್ಯಾಕೆಂಡ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…",
      dbNotFound: "API ಚಾಲನೆಯಲ್ಲಿದೆ, ಆದರೆ ಡೇಟಾಬೇಸ್ ಕಂಡುಬಂದಿಲ್ಲ: {path}",
      connectedDbFound: "ಸಂಪರ್ಕಗೊಂಡಿದೆ · ಡೇಟಾಬೇಸ್ ಕಂಡುಬಂದಿದೆ",
      apiDbConnected: "API ಮತ್ತು ಡೇಟಾಬೇಸ್ ಸಂಪರ್ಕಗೊಂಡಿವೆ",
      backendSuccess: "ಬ್ಯಾಕೆಂಡ್ ಮತ್ತು ಡೇಟಾಬೇಸ್ ಸಂಪರ್ಕ ಯಶಸ್ವಿಯಾಗಿದೆ.",
      connIssue: "ಸಂಪರ್ಕ ಸಮಸ್ಯೆ: {error}",
      apiConnIssue: "API ಸಂಪರ್ಕ ಸಮಸ್ಯೆ",
      backendCheckFailed: "ಬ್ಯಾಕೆಂಡ್ ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ: {error}. Uvicorn ಚಾಲನೆಯಲ್ಲಿದೆ ಮತ್ತು API URL ಸರಿಯಾಗಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿ."
    }
  };

  let currentLang = localStorage.getItem("sakhi_lang") || "en";
  if (!["en", "hi", "kn"].includes(currentLang)) currentLang = "en";

  function t(key, vars = null) {
    const table = PDF_I18N[currentLang] || PDF_I18N.en;
    let str = table[key] !== undefined ? table[key] : (PDF_I18N.en[key] !== undefined ? PDF_I18N.en[key] : key);
    if (vars && typeof str === "string") {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), v == null ? "" : String(v));
      }
    }
    return str;
  }

  function applyPdfLanguage(lang) {
    currentLang = ["en", "hi", "kn"].includes(lang) ? lang : "en";
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k) el.textContent = t(k);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (k) el.placeholder = t(k);
    });
  }

  const $ = (selector) => document.querySelector(selector);
  const apiBaseInput = $("#apiBase");
  const notice = $("#notice");
  const apiStatus = $("#apiStatus");
  const connectionLabel = $("#connectionLabel");

  // Must match the endpoints exposed by api_link.py.
  const routes = {
    child: () => `/reports/child/${encodeURIComponent(value("childId"))}`,
    mother: () => `/reports/mother/${encodeURIComponent(value("motherId"))}`,
    household: () => `/reports/household/${encodeURIComponent(value("householdId"))}`,
    visit: () => `/reports/visit/${encodeURIComponent(value("visitId"))}`,
    "full-children": () => "/reports/full-table/children",
    "full-home_records": () => "/reports/full-table/home_records",
    "full-pregnancies": () => "/reports/full-table/pregnancies",
    "full-visits": () => "/reports/full-table/visits",
    "child-vaccination": () => "/reports/children/vaccination",
    "mother-vaccination": () => "/reports/mothers/vaccination",
    "pregnancy-status": () => `/reports/pregnancies/status?status=${encodeURIComponent(value("pregnancyStatus") || "ALL")}`,
    "visit-flag": () => `/reports/visits/flag?flag=${encodeURIComponent(value("visitFlag") || "ALL")}`
  };

  function value(id) {
    return document.getElementById(id)?.value.trim() || "";
  }

  function apiBase() {
    return apiBaseInput.value.trim().replace(/\/+$/, "");
  }

  function showNotice(message, isError = false) {
    notice.textContent = message;
    notice.className = `notice show${isError ? " error" : ""}`;
    window.clearTimeout(showNotice.timer);
    showNotice.timer = window.setTimeout(() => notice.classList.remove("show"), 7000);
  }

  function requiredValue(id, label) {
    const input = document.getElementById(id);
    if (!input || !input.value.trim()) {
      input?.focus();
      showNotice(t("pleaseEnter", { label }), true);
      return false;
    }
    return true;
  }

  function getFilename(contentDisposition, fallback) {
    if (!contentDisposition) return fallback;
    const utf = contentDisposition.match(/filename\\*=UTF-8''([^;]+)/i);
    if (utf) return decodeURIComponent(utf[1].replace(/["']/g, ""));
    const normal = contentDisposition.match(/filename="?([^";]+)"?/i);
    return normal ? normal[1] : fallback;
  }

  async function readError(response) {
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const data = await response.json();
      return data.detail || data.message || `HTTP ${response.status}`;
    }
    const text = await response.text();
    return text.slice(0, 500) || `HTTP ${response.status}`;
  }

  async function downloadReport(key, button) {
    const required = {
      child: ["childId", t("reqChild")],
      mother: ["motherId", t("reqMother")],
      household: ["householdId", t("reqHousehold")],
      visit: ["visitId", t("reqVisit")]
    }[key];

    if (required && !requiredValue(required[0], required[1])) return;

    const route = routes[key];
    if (!route) {
      showNotice(t("noApiRoute"), true);
      return;
    }

    if (!apiBase()) {
      showNotice(t("enterFastApi"), true);
      apiBaseInput.focus();
      return;
    }

    const originalText = button.textContent;
    button.disabled = true;
    button.textContent = t("generatingPdf");

    try {
      const response = await fetch(`${apiBase()}${route()}`, {
        method: "GET",
        headers: { Accept: "application/pdf, application/json" }
      });

      if (!response.ok) {
        throw new Error(await readError(response));
      }

      const blob = await response.blob();
      if (!blob.size) throw new Error(t("emptyFile"));

      // The bridge should return application/pdf. This catches JSON/HTML error pages.
      const firstBytes = new Uint8Array(await blob.slice(0, 5).arrayBuffer());
      const signature = String.fromCharCode(...firstBytes);
      if (signature !== "%PDF-") {
        throw new Error(t("invalidPdf"));
      }

      const fallback = `asha_sakhi_${key.replace(/[^a-z0-9]+/gi, "_")}.pdf`;
      const filename = getFilename(response.headers.get("content-disposition"), fallback);
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
      showNotice(t("downloadedMsg", { filename }));
    } catch (error) {
      console.error("Report generation error:", error);
      showNotice(t("couldNotGenerate", { error: error.message }), true);
    } finally {
      button.disabled = false;
      button.textContent = button.getAttribute("data-i18n") ? t(button.getAttribute("data-i18n")) : originalText;
    }
  }

  async function checkApi() {
    if (!apiBase()) {
      showNotice(t("enterBaseUrl"), true);
      return;
    }

    apiStatus.textContent = t("checkingBackend");
    apiStatus.style.color = "";
    try {
      const response = await fetch(`${apiBase()}/health`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const result = await response.json();

      if (!result.database_exists) {
        throw new Error(t("dbNotFound", { path: result.database_path }));
      }

      apiStatus.textContent = t("connectedDbFound");
      apiStatus.style.color = "#237b55";
      connectionLabel.textContent = t("apiDbConnected");
      const dot = document.querySelector(".status-dot");
      if (dot) dot.style.background = "#67d39c";
      showNotice(t("backendSuccess"));
    } catch (error) {
      apiStatus.textContent = t("connIssue", { error: error.message });
      apiStatus.style.color = "#a13c36";
      connectionLabel.textContent = t("apiConnIssue");
      const dot = document.querySelector(".status-dot");
      if (dot) dot.style.background = "#e7bd63";
      showNotice(t("backendCheckFailed", { error: error.message }), true);
    }
  }

  document.querySelectorAll("[data-report]").forEach((button) => {
    button.addEventListener("click", () => downloadReport(button.dataset.report, button));
  });

  $("#checkApiBtn")?.addEventListener("click", checkApi);

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    });
  });

  applyPdfLanguage(currentLang);
  window.addEventListener("storage", (e) => {
    if (e.key === "sakhi_lang") {
      applyPdfLanguage(e.newValue || "en");
    }
  });
})();
