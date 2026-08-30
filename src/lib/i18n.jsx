import { createContext, useContext, useState, useCallback, useMemo } from 'react'

// ============================================================================
// Lightweight i18n — English / हिन्दी / ગુજરાતી.
// Keys ARE the English strings; a missing translation falls back to English,
// so the app stays fully functional as coverage grows. Language is per-device
// (localStorage). Notifications & UI chrome are the demo's selling surfaces.
// ============================================================================

export const LANGS = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'hi', short: 'हि', name: 'हिन्दी' },
  { code: 'gu', short: 'ગુ', name: 'ગુજરાતી' },
]

const DICT = {
  // ── View / workspace chrome ──
  'Admin': { hi: 'प्रशासक', gu: 'એડમિન' },
  'Parent': { hi: 'अभिभावक', gu: 'વાલી' },
  'Student': { hi: 'छात्र', gu: 'વિદ્યાર્થી' },
  'Teacher': { hi: 'शिक्षक', gu: 'શિક્ષક' },
  'workspace': { hi: 'कार्यक्षेत्र', gu: 'વર્કસ્પેસ' },
  'Powered by Intellogy': { hi: 'Intellogy द्वारा संचालित', gu: 'Intellogy દ્વારા સંચાલિત' },
  'Session': { hi: 'सत्र', gu: 'સત્ર' },
  'Notifications': { hi: 'सूचनाएं', gu: 'સૂચનાઓ' },
  'Mark all read': { hi: 'सभी पढ़े हुए चिह्नित करें', gu: 'બધા વાંચ્યા ગણો' },
  'Log out': { hi: 'लॉग आउट', gu: 'લૉગ આઉટ' },

  // ── Nav labels (admin) ──
  'Dashboard': { hi: 'डैशबोर्ड', gu: 'ડેશબોર્ડ' },
  'Finance': { hi: 'वित्त', gu: 'નાણાં' },
  'Students': { hi: 'छात्र', gu: 'વિદ્યાર્થીઓ' },
  'Staff': { hi: 'स्टाफ', gu: 'સ્ટાફ' },
  'Admissions': { hi: 'प्रवेश', gu: 'પ્રવેશ' },
  'Transport': { hi: 'परिवहन', gu: 'પરિવહન' },
  'Communication': { hi: 'संचार', gu: 'સંચાર' },
  'Meetings': { hi: 'बैठकें', gu: 'મીટિંગ્સ' },
  'Test Generator': { hi: 'टेस्ट जेनरेटर', gu: 'ટેસ્ટ જનરેટર' },
  'Library': { hi: 'पुस्तकालय', gu: 'પુસ્તકાલય' },
  'Events': { hi: 'कार्यक्रम', gu: 'કાર્યક્રમો' },
  'Calendar': { hi: 'कैलेंडर', gu: 'કેલેન્ડર' },
  'AI Buddy': { hi: 'एआई बडी', gu: 'AI બડી' },
  'More Modules': { hi: 'अधिक मॉड्यूल', gu: 'વધુ મોડ્યુલ' },
  'Security': { hi: 'सुरक्षा', gu: 'સુરક્ષા' },

  // ── Nav labels (parent / student / teacher) ──
  'Home': { hi: 'होम', gu: 'હોમ' },
  'Fees': { hi: 'फीस', gu: 'ફી' },
  'Attendance': { hi: 'उपस्थिति', gu: 'હાજરી' },
  'Homework': { hi: 'गृहकार्य', gu: 'ગૃહકાર્ય' },
  'Report Card': { hi: 'रिपोर्ट कार्ड', gu: 'રિપોર્ટ કાર્ડ' },
  'Digital ID': { hi: 'डिजिटल आईडी', gu: 'ડિજિટલ આઈડી' },
  'Request Meeting': { hi: 'बैठक अनुरोध', gu: 'મીટિંગ વિનંતી' },
  'Circulars': { hi: 'परिपत्र', gu: 'પરિપત્રો' },
  'Messages': { hi: 'संदेश', gu: 'સંદેશા' },
  'Health Records': { hi: 'स्वास्थ्य रिकॉर्ड', gu: 'આરોગ્ય રેકોર્ડ' },
  'Leave Application': { hi: 'अवकाश आवेदन', gu: 'રજા અરજી' },
  'More': { hi: 'अधिक', gu: 'વધુ' },
  'Performance': { hi: 'प्रदर्शन', gu: 'પ્રદર્શન' },
  'Timetable': { hi: 'समय-सारणी', gu: 'સમયપત્રક' },
  'Results': { hi: 'परिणाम', gu: 'પરિણામ' },
  'Take Quiz': { hi: 'क्विज़ लें', gu: 'ક્વિઝ આપો' },
  'Learning (LMS)': { hi: 'लर्निंग (LMS)', gu: 'લર્નિંગ (LMS)' },
  'Badges': { hi: 'बैज', gu: 'બેજ' },
  'Marks & Report Cards': { hi: 'अंक और रिपोर्ट कार्ड', gu: 'ગુણ અને રિપોર્ટ કાર્ડ' },
  'Lesson Planner': { hi: 'पाठ योजना', gu: 'પાઠ આયોજક' },

  // ── Insights (AI Buddy) ──
  'AI Buddy — what needs your attention': { hi: 'एआई बडी — किस पर ध्यान दें', gu: 'AI બડી — શેના પર ધ્યાન આપો' },
  'reading your live data': { hi: 'आपका लाइव डेटा पढ़ रहा है', gu: 'તમારો લાઈવ ડેટા વાંચે છે' },
  'Action': { hi: 'कार्रवाई', gu: 'ક્રિયા' },
  'Watch': { hi: 'ध्यान दें', gu: 'ધ્યાન' },
  'Info': { hi: 'जानकारी', gu: 'માહિતી' },

  // ── Page titles ──
  'Academic Calendar': { hi: 'शैक्षणिक कैलेंडर', gu: 'શૈક્ષણિક કેલેન્ડર' },
  'Analytics Dashboard': { hi: 'एनालिटिक्स डैशबोर्ड', gu: 'એનાલિટિક્સ ડેશબોર્ડ' },
  'Meeting Requests': { hi: 'बैठक अनुरोध', gu: 'મીટિંગ વિનંતીઓ' },
  'Events & Activities': { hi: 'कार्यक्रम और गतिविधियाँ', gu: 'કાર્યક્રમો અને પ્રવૃત્તિઓ' },
  'Certificate of Participation': { hi: 'भागीदारी प्रमाणपत्र', gu: 'ભાગીદારી પ્રમાણપત્ર' },
  'Security & Compliance': { hi: 'सुरक्षा और अनुपालन', gu: 'સુરક્ષા અને અનુપાલન' },
  'Staff Management': { hi: 'स्टाफ प्रबंधन', gu: 'સ્ટાફ મેનેજમેન્ટ' },
  'Student Management': { hi: 'छात्र प्रबंधन', gu: 'વિદ્યાર્થી મેનેજમેન્ટ' },
  'Mark Attendance': { hi: 'उपस्थिति दर्ज करें', gu: 'હાજરી નોંધો' },
  'My Attendance': { hi: 'मेरी उपस्थिति', gu: 'મારી હાજરી' },
  'Achievement Badges': { hi: 'उपलब्धि बैज', gu: 'સિદ્ધિ બેજ' },
  'Homework & Assignments': { hi: 'गृहकार्य और असाइनमेंट', gu: 'ગૃહકાર્ય અને અસાઇનમેન્ટ' },
  'Circulars & Notices': { hi: 'परिपत्र और सूचनाएं', gu: 'પરિપત્રો અને સૂચનાઓ' },
  'Report Cards Generated': { hi: 'रिपोर्ट कार्ड तैयार', gu: 'રિપોર્ટ કાર્ડ તૈયાર' },
  'Marks Entry': { hi: 'अंक प्रविष्टि', gu: 'ગુણ પ્રવેશ' },
  'Homework & Classwork': { hi: 'गृहकार्य और कक्षाकार्य', gu: 'ગૃહકાર્ય અને વર્ગકાર્ય' },
  'Digital ID Card': { hi: 'डिजिटल आईडी कार्ड', gu: 'ડિજિટલ આઈડી કાર્ડ' },
  'Request a Meeting': { hi: 'बैठक का अनुरोध करें', gu: 'મીટિંગની વિનંતી કરો' },

  // ── Page subtitles ──
  'Live overview of academics, finance and operations.': { hi: 'शैक्षणिक, वित्त और संचालन का लाइव अवलोकन।', gu: 'શૈક્ષણિક, નાણાં અને કામગીરીનું લાઈવ અવલોકન.' },
  'Create online tests for any class, or generate printable papers': { hi: 'किसी भी कक्षा के लिए ऑनलाइन टेस्ट बनाएं, या प्रिंट करने योग्य पेपर तैयार करें', gu: 'કોઈપણ વર્ગ માટે ઓનલાઈન ટેસ્ટ બનાવો, અથવા પ્રિન્ટ કરી શકાય તેવા પેપર બનાવો' },
  'Real-time application tracking — the parent-facing anxiety reducer': { hi: 'रीयल-टाइम आवेदन ट्रैकिंग — अभिभावकों की चिंता कम करने वाला', gu: 'રીયલ-ટાઈમ અરજી ટ્રેકિંગ — વાલીઓની ચિંતા ઘટાડનાર' },
  'Approve or decline parent meeting requests — parents are notified instantly': { hi: 'अभिभावक बैठक अनुरोध स्वीकृत या अस्वीकृत करें — अभिभावकों को तुरंत सूचित किया जाता है', gu: 'વાલી મીટિંગ વિનંતીઓ મંજૂર કે નકારો — વાલીઓને તરત જ જાણ થાય છે' },
  'Fee collection, dues tracking, late fees & receipts': { hi: 'फीस संग्रह, बकाया ट्रैकिंग, विलंब शुल्क और रसीदें', gu: 'ફી વસૂલાત, બાકી ટ્રેકિંગ, વિલંબ ફી અને રસીદો' },
  "Ask about fees, attendance, risk & admissions — your data answers in plain language": { hi: 'फीस, उपस्थिति, जोखिम और प्रवेश के बारे में पूछें — आपका डेटा सरल भाषा में जवाब देता है', gu: 'ફી, હાજરી, જોખમ અને પ્રવેશ વિશે પૂછો — તમારો ડેટા સરળ ભાષામાં જવાબ આપે છે' },
  'Broadcast to any audience — synced live to every parent, student & teacher': { hi: 'किसी भी दर्शक को प्रसारित करें — हर अभिभावक, छात्र और शिक्षक तक लाइव सिंक', gu: 'કોઈપણ પ્રેક્ષકને પ્રસારિત કરો — દરેક વાલી, વિદ્યાર્થી અને શિક્ષક સાથે લાઈવ સિંક' },
  'Photo gallery, registrations & certificates': { hi: 'फोटो गैलरी, पंजीकरण और प्रमाणपत्र', gu: 'ફોટો ગેલેરી, નોંધણી અને પ્રમાણપત્રો' },
  'Additional operational modules included in the platform': { hi: 'प्लेटफॉर्म में शामिल अतिरिक्त परिचालन मॉड्यूल', gu: 'પ્લેટફોર્મમાં સમાવિષ્ટ વધારાના ઓપરેશનલ મોડ્યુલ' },
  'Medical profile and emergency contacts': { hi: 'चिकित्सा प्रोफ़ाइल और आपातकालीन संपर्क', gu: 'મેડિકલ પ્રોફાઇલ અને કટોકટી સંપર્કો' },
  "Enterprise-grade protection for your school's data": { hi: 'आपके स्कूल के डेटा के लिए एंटरप्राइज़-ग्रेड सुरक्षा', gu: 'તમારી શાળાના ડેટા માટે એન્ટરપ્રાઇઝ-ગ્રેડ સુરક્ષા' },
  'Catalogue, issue & return, fines': { hi: 'सूची, जारी और वापसी, जुर्माना', gu: 'કેટલોગ, ઇશ્યૂ અને રિટર્ન, દંડ' },
  'Teaching staff, subjects & assignments': { hi: 'शिक्षण स्टाफ, विषय और असाइनमेंट', gu: 'શિક્ષણ સ્ટાફ, વિષયો અને અસાઇનમેન્ટ' },
  'Search, filter and manage all enrolled students': { hi: 'सभी नामांकित छात्रों को खोजें, फ़िल्टर करें और प्रबंधित करें', gu: 'બધા નોંધાયેલા વિદ્યાર્થીઓને શોધો, ફિલ્ટર કરો અને મેનેજ કરો' },
  '1-on-1 direct communication': { hi: 'आमने-सामने सीधा संचार', gu: 'એક-એક સીધો સંચાર' },
  'Tap to toggle · one-tap roster marking': { hi: 'टॉगल करने के लिए टैप करें · वन-टैप रोस्टर मार्किंग', gu: 'ટોગલ કરવા ટૅપ કરો · વન-ટૅપ રોસ્ટર માર્કિંગ' },
  'Your daily attendance, updated when your teacher marks the register': { hi: 'आपकी दैनिक उपस्थिति, जब आपके शिक्षक रजिस्टर में दर्ज करते हैं तब अपडेट होती है', gu: 'તમારી દૈનિક હાજરી, જ્યારે તમારા શિક્ષક રજિસ્ટરમાં નોંધે ત્યારે અપડેટ થાય છે' },
  'Create and track work for your classes': { hi: 'अपनी कक्षाओं के लिए कार्य बनाएं और ट्रैक करें', gu: 'તમારા વર્ગો માટે કાર્ય બનાવો અને ટ્રૅક કરો' },
  'Pay fees, track installments & download receipts': { hi: 'फीस भुगतान करें, किश्तें ट्रैक करें और रसीदें डाउनलोड करें', gu: 'ફી ચૂકવો, હપ્તા ટ્રૅક કરો અને રસીદો ડાઉનલોડ કરો' },
  'Official communication from the school': { hi: 'स्कूल से आधिकारिक संचार', gu: 'શાળા તરફથી સત્તાવાર સંચાર' },
  'Type marks or import an Excel sheet — report cards generate automatically': { hi: 'अंक टाइप करें या एक्सेल शीट आयात करें — रिपोर्ट कार्ड स्वतः तैयार होते हैं', gu: 'ગુણ ટાઈપ કરો અથવા એક્સેલ શીટ આયાત કરો — રિપોર્ટ કાર્ડ આપોઆપ બને છે' },
  'Apply for leave — routed to the Principal': { hi: 'अवकाश के लिए आवेदन करें — प्रधानाचार्य को भेजा गया', gu: 'રજા માટે અરજી કરો — આચાર્યને મોકલાય છે' },
  'Everything about your child, in one place': { hi: 'आपके बच्चे के बारे में सब कुछ, एक ही जगह', gu: 'તમારા બાળક વિશે બધું, એક જ જગ્યાએ' },
  'Your school identity': { hi: 'आपकी स्कूल पहचान', gu: 'તમારી શાળા ઓળખ' },
  'Tap-and-go identity for gate, library & transport': { hi: 'गेट, पुस्तकालय और परिवहन के लिए टैप-एंड-गो पहचान', gu: 'ગેટ, પુસ્તકાલય અને પરિવહન માટે ટૅપ-એન્ડ-ગો ઓળખ' },
  'Create an online auto-graded test, or generate a printable paper': { hi: 'एक ऑनलाइन स्वतः-मूल्यांकित टेस्ट बनाएं, या प्रिंट करने योग्य पेपर तैयार करें', gu: 'ઓનલાઈન ઓટો-ગ્રેડેડ ટેસ્ટ બનાવો, અથવા પ્રિન્ટ કરી શકાય તેવું પેપર બનાવો' },
  'Request leave for your child': { hi: 'अपने बच्चे के लिए अवकाश का अनुरोध करें', gu: 'તમારા બાળક માટે રજાની વિનંતી કરો' },
  'Lectures, notes, assignments & AI-powered tests': { hi: 'व्याख्यान, नोट्स, असाइनमेंट और एआई-संचालित टेस्ट', gu: 'લેક્ચર, નોંધ, અસાઇનમેન્ટ અને AI-સંચાલિત ટેસ્ટ' },
  'Your weekly teaching schedule': { hi: 'आपका साप्ताहिक शिक्षण कार्यक्रम', gu: 'તમારું સાપ્તાહિક શિક્ષણ સમયપત્રક' },
  'Teacher chat, behaviour, health & library': { hi: 'शिक्षक चैट, व्यवहार, स्वास्थ्य और पुस्तकालय', gu: 'શિક્ષક ચેટ, વર્તન, આરોગ્ય અને પુસ્તકાલય' },
  'Ask for a parent–teacher meeting — the office approves and confirms': { hi: 'अभिभावक-शिक्षक बैठक के लिए अनुरोध करें — कार्यालय स्वीकृत और पुष्टि करता है', gu: 'વાલી-શિક્ષક મીટિંગ માટે વિનંતી કરો — ઓફિસ મંજૂર અને પુષ્ટિ કરે છે' },
  'Your subject-wise trend across exams': { hi: 'परीक्षाओं में आपका विषय-वार रुझान', gu: 'પરીક્ષાઓમાં તમારો વિષય-વાર વલણ' },
  'Subject-wise performance across exams': { hi: 'परीक्षाओं में विषय-वार प्रदर्शन', gu: 'પરીક્ષાઓમાં વિષય-વાર પ્રદર્શન' },
  'Answer all questions for an instant score': { hi: 'तुरंत स्कोर के लिए सभी प्रश्नों के उत्तर दें', gu: 'તરત જ સ્કોર માટે બધા પ્રશ્નોના જવાબ આપો' },
  'Exam-wise marks & grades': { hi: 'परीक्षा-वार अंक और ग्रेड', gu: 'પરીક્ષા-વાર ગુણ અને ગ્રેડ' },
  'Your weekly class schedule': { hi: 'आपका साप्ताहिक कक्षा कार्यक्रम', gu: 'તમારું સાપ્તાહિક વર્ગ સમયપત્રક' },
  'Routes, stop timings, driver details & contacts': { hi: 'मार्ग, स्टॉप समय, चालक विवरण और संपर्क', gu: 'રૂટ, સ્ટોપ સમય, ડ્રાઈવર વિગતો અને સંપર્કો' },

  // ── Stat labels & subs ──
  'Active Routes': { hi: 'सक्रिय मार्ग', gu: 'સક્રિય રૂટ' },
  'Students on Transport': { hi: 'परिवहन पर छात्र', gu: 'પરિવહન પરના વિદ્યાર્થીઓ' },
  'On-time Rate': { hi: 'समय पर दर', gu: 'સમયસર દર' },
  'Teaching Staff': { hi: 'शिक्षण स्टाफ', gu: 'શિક્ષણ સ્ટાફ' },
  'Support Staff': { hi: 'सहायक स्टाफ', gu: 'સહાયક સ્ટાફ' },
  'Avg Experience': { hi: 'औसत अनुभव', gu: 'સરેરાશ અનુભવ' },
  'New Enquiries': { hi: 'नई पूछताछ', gu: 'નવી પૂછપરછ' },
  'In Review': { hi: 'समीक्षा में', gu: 'સમીક્ષામાં' },
  'Interviews': { hi: 'साक्षात्कार', gu: 'ઇન્ટરવ્યુ' },
  'Approved': { hi: 'स्वीकृत', gu: 'મંજૂર' },
  'Enquiries': { hi: 'पूछताछ', gu: 'પૂછપરછ' },
  'Pending': { hi: 'लंबित', gu: 'બાકી' },
  'Declined': { hi: 'अस्वीकृत', gu: 'નકારેલ' },
  'Collected (session)': { hi: 'एकत्रित (सत्र)', gu: 'એકત્રિત (સત્ર)' },
  'Across all students': { hi: 'सभी छात्रों में', gu: 'બધા વિદ્યાર્થીઓમાં' },
  'Outstanding': { hi: 'बकाया', gu: 'બાકી' },
  'Collection Rate': { hi: 'संग्रह दर', gu: 'વસૂલાત દર' },
  'of total billed': { hi: 'कुल बिल का', gu: 'કુલ બિલનું' },
  'Late Fee Policy': { hi: 'विलंब शुल्क नीति', gu: 'વિલંબ ફી નીતિ' },
  'Total Books': { hi: 'कुल पुस्तकें', gu: 'કુલ પુસ્તકો' },
  'Issued': { hi: 'जारी', gu: 'ઇશ્યૂ' },
  'Overdue': { hi: 'बकाया', gu: 'મુદત વીતી' },
  'Fine ₹5/day': { hi: 'जुर्माना ₹5/दिन', gu: 'દંડ ₹5/દિવસ' },
  'Subjects Covered': { hi: 'शामिल विषय', gu: 'આવરી લીધેલા વિષયો' },
  'Fee Status': { hi: 'फीस स्थिति', gu: 'ફી સ્થિતિ' },
  'Guardian': { hi: 'अभिभावक', gu: 'વાલી' },
  'Admission No.': { hi: 'प्रवेश संख्या', gu: 'પ્રવેશ નં.' },
  'Admission Date': { hi: 'प्रवेश तिथि', gu: 'પ્રવેશ તારીખ' },
  'Date of Birth': { hi: 'जन्म तिथि', gu: 'જન્મ તારીખ' },
  'Gender': { hi: 'लिंग', gu: 'લિંગ' },
  'Blood Group': { hi: 'रक्त समूह', gu: 'બ્લડ ગ્રુપ' },
  'Category': { hi: 'श्रेणी', gu: 'શ્રેણી' },
  'House': { hi: 'हाउस', gu: 'હાઉસ' },
  'Previous School': { hi: 'पिछला स्कूल', gu: 'અગાઉની શાળા' },
  'Father': { hi: 'पिता', gu: 'પિતા' },
  "Father's Phone": { hi: 'पिता का फोन', gu: 'પિતાનો ફોન' },
  'Mother': { hi: 'माता', gu: 'માતા' },
  "Mother's Phone": { hi: 'माता का फोन', gu: 'માતાનો ફોન' },
  'Route': { hi: 'मार्ग', gu: 'રૂટ' },
  'Bus No.': { hi: 'बस नंबर', gu: 'બસ નં.' },
  'Boarding Stop': { hi: 'बोर्डिंग स्टॉप', gu: 'બોર્ડિંગ સ્ટોપ' },
  'Driver': { hi: 'चालक', gu: 'ડ્રાઈવર' },
  'Total Students': { hi: 'कुल छात्र', gu: 'કુલ વિદ્યાર્થીઓ' },
  'Fees Cleared': { hi: 'फीस चुकता', gu: 'ફી ચૂકવેલ' },
  'Fees Upcoming': { hi: 'फीस आगामी', gu: 'ફી આગામી' },
  'Fees Overdue': { hi: 'फीस बकाया', gu: 'ફી બાકી' },
  'Attendance %': { hi: 'उपस्थिति %', gu: 'હાજરી %' },
  'This term': { hi: 'इस सत्र', gu: 'આ સત્ર' },
  'Present (last 20)': { hi: 'उपस्थित (अंतिम 20)', gu: 'હાજર (છેલ્લા 20)' },
  'Absent (last 20)': { hi: 'अनुपस्थित (अंतिम 20)', gu: 'ગેરહાજર (છેલ્લા 20)' },
  'My Students': { hi: 'मेरे छात्र', gu: 'મારા વિદ્યાર્થીઓ' },
  'Classes Today': { hi: 'आज की कक्षाएं', gu: 'આજના વર્ગો' },
  'Marks Pending': { hi: 'अंक लंबित', gu: 'ગુણ બાકી' },
  'Ready to enter': { hi: 'दर्ज करने के लिए तैयार', gu: 'દાખલ કરવા તૈયાર' },
  'Homework Set': { hi: 'गृहकार्य निर्धारित', gu: 'ગૃહકાર્ય સેટ' },
  'Homework Due': { hi: 'गृहकार्य देय', gu: 'ગૃહકાર્ય બાકી' },
  'This week': { hi: 'इस सप्ताह', gu: 'આ અઠવાડિયે' },
  'Badges Earned': { hi: 'अर्जित बैज', gu: 'મેળવેલ બેજ' },
  'Next PTM': { hi: 'अगली PTM', gu: 'આગામી PTM' },
  'Book a slot': { hi: 'स्लॉट बुक करें', gu: 'સ્લોટ બુક કરો' },
}

export function translate(key, lang) {
  if (!key || lang === 'en') return key
  return DICT[key]?.[lang] ?? key
}

const KEY = 'om-lang'
const LangContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem(KEY) || 'en' } catch { return 'en' }
  })
  const setLang = useCallback((l) => {
    setLangState(l)
    try { localStorage.setItem(KEY, l) } catch { /* ignore */ }
  }, [])
  const value = useMemo(() => ({ lang, setLang }), [lang, setLang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext) || { lang: 'en', setLang: () => {} }
}

/** Returns a translator bound to the current language. */
export function useT() {
  const { lang } = useLang()
  return useCallback((key) => translate(key, lang), [lang])
}
