// SIGN Mutah HQ plan content. Served only to logged-in users.
const L={
 start:["How to start a chapter","https://www.aan.com/tools-resources/how-to-start-a-sign-chapter"],
 sign:["SIGN home and chapter map","https://www.aan.com/tools-resources/student-interest-group-in-neurology"],
 guide:["Chapter guidelines (PDF)","https://www.aan.com/siteassets/home-page/tools-and-resources/medical-students/sign-toolkit/chapter/sign-chapter-guidelines.pdf"],
 kit:["SIGN chapter toolkit","https://www.aan.com/tools-resources/sign-chapter-toolkit"],
 trans:["Leadership transition checklist (PDF)","https://www.aan.com/siteassets/home-page/tools-and-resources/medical-students/sign-toolkit/26-sign-leadership-transition-checklist.pdf"],
 wdoms:["World Directory of Medical Schools","https://search.wdoms.org/"],
 wfme:["WFME","https://wfme.org/"],
 res:["AAN student research scholarship","https://www.aan.com/research/medical-student-research-scholarship"],
 mail:["Email sign@aan.com","mailto:sign@aan.com"],
 map:["SIGN chapter map","https://datawrapper.dwcdn.net/NMxB4/197/"],
 stud:["AAN medical student resources","https://www.aan.com/trainees/medical-student-resources/"],
 am:["AAN 2027 Annual Meeting","https://www.aan.com/conferences-community/annual-meeting/"],
 awards:["AAN awards and scholarships","https://www.aan.com/search/awards"]
};
const P=[
 {id:"p1",name:"Groundwork",sub:"Make sure Mutah can register before you spend effort.",t:[
  ["Check that Mutah doesn't already have a chapter","Look at the SIGN chapter map.",["sign"]],
  ["Confirm Mutah is listed in the World Directory of Medical Schools","Search for \"Mutah\" and save a screenshot of the entry.",["wdoms"]],
  ["Check the WFME accreditation rule","From 2025–2026, the school's accrediting agency must be WFME-recognized. Ask the Dean's office which body accredits the Faculty of Medicine.",["wfme"]],
  ["Email the AAN about eligibility and international reimbursement","Use draft A below.",["mail"],"a"],
  ["Read the chapter guidelines","Required roles: a President and a Faculty Advisor. The President serves a two-year term.",["guide","start"]]
 ]},
 {id:"p2",name:"Team",sub:"Two roles are required. Plan for succession from day one.",t:[
  ["Invite a neurology faculty member to be Faculty Advisor","Mohammad has the email draft. Get a written yes by email.",[],"b"],
  ["Choose the President","",[]],
  ["Choose a 4th- or 5th-year co-president or VP as successor","Five founding members graduate in June 2027, so a successor must be ready.",[]],
  ["Optional: secretary, treasurer, social media lead","",[]],
  ["Optional: a neurology resident as mentor","Helps with teaching sessions and shadowing.",[]],
  ["Decide how SIGN and MindGate relate","For example, SIGN as Mutah's official AAN chapter and MindGate as the cross-university group, with joint events.",[]]
 ]},
 {id:"p3",name:"University approval",sub:"The local step the AAN doesn't handle.",t:[
  ["Write the official request to the Dean","Use draft C (Arabic). Attach the guidelines PDF.",["guide"],"c"],
  ["Get the advisor's and department's signatures","",[]],
  ["Get written approval from the Dean or Student Affairs","Keep a scanned copy in a shared folder.",[]]
 ]},
 {id:"pn",name:"Approved",sub:"The chapter is approved. These come before the launch events.",t:[
  ["Send the approval and chapter ID 200491A to the whole team","Mohammad has the email draft. Keep the ID in the shared Drive.",[],"e"],
  ["Send a copy of the approval to the Dean's office and Student Affairs","For the university record.",[]],
  ["Everyone creates a free AAN student account","On hold until the enrollment letter arrives (see December). Needed for scholarships, Synapse and the free virtual Annual Meeting.",["stud"]],
  ["Create a shared Drive owned by a chapter email","Not a personal account, so it survives the July 2027 handover.",[]],
  ["Ask the AAN about international reimbursement and update the public contact email","Mohammad has the email draft. The president's contact is shown to other chapters.",["mail"],"d"],
  ["Say hello to neighbouring chapters","Mohammad has the email draft. Find chapters on the map.",["map"],"f"]
 ]},
 {id:"p7",name:"December",sub:"Quiet build: groundwork before the February launch.",t:[
  ["Request enrollment letters for all 9 members in one batch","Mohammad has the email draft. One English letter listing everyone. AAN accounts wait until it arrives.",[],"g"],
  ["Ask the AAN whether another proof of enrollment works meanwhile","For example a student ID card or a letter from the advisor. Mohammad has the email draft.",["mail"],"d"],
  ["Hold a 45-minute online team kickoff","Agree roles, this year plan, one shared Drive and the WhatsApp community.",[]],
  ["Set up the chapter email, Instagram and Drive","Then ask the AAN to show the chapter email on the map.",[]],
  ["Assign one owner for the awareness-day calendar","Use the calendar on the dashboard. Every day gets one real activity, not just a post.",[]],
  ["Pick the flagship research project and its leads","Suggested: a multicentre survey of neurology interest and neurophobia among Jordanian medical students.",[]],
  ["Write the protocol and start the ethics (IRB) application","Ethics approval is slow, so start now.",[]],
  ["Contact students at other Jordanian medical schools about starting SIGN","Mohammad has the email draft. Aim for 2 to 4 new chapters this year, with Mutah as the hub.",["start"],"h"]
,
  ["Set up the WhatsApp community","Executive Board group for leaders only. For members: Official Announcements, Members' Forum, Neurology Academy, Research Collaborative, Events & Volunteering, Careers & Opportunities.",[]]
 ]},
 {id:"p8",name:"January",sub:"Exam month: the team prepares the launch quietly.",t:[
  ["Post a short weekly update to the team","",[]],
  ["Media team prepares launch posts and the recruitment form","Use the SIGN logo and brand assets.",["kit"]],
  ["Book the launch date, room and speaker for early February","",[]],
  ["Invite a US-based neurologist or neurology resident for a February online talk","A Careers & Opportunities talk. Mohammad has the email draft. Jordanian and Arab IMGs in US neurology are the easiest yes.",[],"i"]
 ]},
 {id:"pd",name:"Awareness days and events",sub:"All year. Each day needs one owner and one real activity, not only a post.",t:[
  ["Make one poster template for all awareness days","Same layout every time, just change the topic and date. Use the SIGN colours.",["kit"]],
  ["Epilepsy Day, 8 Feb","Seizure first aid session for students. Wear purple again on 26 Mar.",[]],
  ["Rare Disease Day, 28 Feb","Short talk on a rare neuro disease.",[]],
  ["Brain Awareness Week, 15-21 Mar","School visits in Karak and a stand at the faculty.",[]],
  ["World Sleep Day, 19 Mar","Quick sleep survey of students, share the results.",[]],
  ["World Parkinson's Day, 11 Apr","Talk with a patient or caregiver if possible.",[]],
  ["World MS Day, 30 May","MS talk with a neurologist.",[]],
  ["World Brain Tumour Day, 8 Jun and ALS Day, 21 Jun","A post for each, or one joint session.",[]],
  ["World Brain Day, 22 Jul","First event for the new team.",[]],
  ["Jordanian national days","A short chapter post on Independence Day (25 May) and other national occasions.",[]],
  ["After every event: photos, attendance and the quiz results","Put them in the shared Drive and update the chapter numbers on the Overview.",[]],
  ["Watch the AAN online sessions together","SIGN & Section Connections (4 Mar, 1 Apr) and the Annual Meeting (1-5 May).",["am"]]
 ]},
 {id:"p9",name:"Feb–Mar",sub:"Launch and grow. Epilepsy Day, Brain Awareness Week, Sleep Day.",t:[
  ["Hold the official launch with the Dean and the advisor","Take photos for Instagram and for the AAN.",[]],
  ["Run the recruitment drive and send the AAN an updated roster","",["mail"]],
  ["Start monthly Neurology Academy sessions: workshops and exam reviews","Same week each month so members can plan.",["kit"]],
  ["Collect survey data across universities","Through MindGate and the new chapters.",[]],
  ["Run a Brain Awareness Week outreach event in March","School visits in Karak and a public stall. Check the Dana Foundation's Brain Awareness Week grants for participants worldwide.",[]],
  ["Run a pre/post knowledge quiz at every awareness event","Same 10 questions each time. Over the year this becomes an education-outcomes abstract.",[]],
  ["Line up local funding: faculty, hospital, pharmacy and clinic sponsors","AAN reimbursement is described as for US and Canadian chapters, so don't count on it unless the AAN says yes. Report any pharma or device money to the AAN.",[]],
  ["Juniors check the AAN Medical Student Research Scholarship","Needs AAN membership. Check eligibility and the next deadline.",["res"]]
,
  ["Post pathway talks and opportunities in Careers & Opportunities","US, UK, Gulf and Jordan residency talks, electives, scholarships and conferences.",["awards"]]
 ]},
 {id:"p10",name:"Apr–Jun",sub:"The flagship, plus Parkinson's, MS and ALS days.",t:[
  ["Host a hybrid Jordan SIGN Neuroscience Day with other chapters","Regional, multi-school, with US and partner chapters joining online. Time it in April, Parkinson's month.",[]],
  ["Mark World Parkinson's Day (11 April), World MS Day (30 May) and Global ALS Day (21 June)","One awareness post or patient talk each, with the pre/post quiz.",[]],
  ["Watch the AAN Annual Meeting online together (1–5 May 2027)","Students with AAN accounts get free virtual registration.",["am"]],
  ["Turn the survey into an abstract and a manuscript","Everyone who contributed is listed as a collaborator.",[]],
  ["Send the AAN a short story about the chapter","The AAN has featured international chapters in its news before.",["mail"]],
  ["Write a one-page annual report with numbers","Members, events, attendance, outputs. It feeds the AAN end-of-year form.",[]],
  ["Submit the end-of-year form before 31 July","",["start"]]
 ]},
 {id:"p11",name:"Handover",sub:"July–August 2027. Make the chapter outlive you.",t:[
  ["Go through the leadership transition checklist with the next President","",["trans"]],
  ["Email the AAN the new President and contacts","",["mail"]],
  ["New President renews the chapter from 1 August (ID 200491A)","",["start"]],
  ["Stay on as alumni advisor and keep the research project going","",[]],
  ["Write a one-page handover note for the next team","What worked, what didn't, key contacts and where the files are.",[]]
 ]}
];
const OWN={pn:["President","President","All team","Vice President","President","Co-President"],p7:["President","President","Vice President","Media","Events & Outreach","President","Research","Co-President","Media"],p8:["Vice President","Media","Events & Outreach","Academic"],pd:["Media","Events & Outreach","Academic","Events & Outreach","Research","Events & Outreach","Academic","Media","Events & Outreach","Media","Secretary","Academic"],p9:["President","Secretary","Academic","Research","Events & Outreach","Research","Treasurer","Co-President","Co-President"],p10:["Vice President","Events & Outreach","Academic","President","Media","Secretary","President"],p11:["Co-President","President","Co-President","President","President"]};
const CAL=[["2026-12-31","Dec 2026","Quiet build","Enrollment letters, ethics application, team kickoff"],["2027-02-07","Early Feb","Official launch","With the Dean and the advisor"],["2027-02-08","8 Feb","International Epilepsy Day","Seizure first-aid training for students"],["2027-02-28","28 Feb","Rare Disease Day","Short talk on a rare neurological disease"],["2027-03-04","4 Mar","AAN SIGN & Section Connections: neuro-oncology","Watch together"],["2027-03-15","15–21 Mar","Brain Awareness Week","School visits in Karak, public stall"],["2027-03-19","19 Mar (expected)","World Sleep Day","Sleep habits survey of students"],["2027-03-26","26 Mar","Purple Day for epilepsy","Wear purple, myth-busting posts"],["2027-04-01","1 Apr","AAN SIGN & Section Connections: sports neurology","Watch together"],["2027-04-02","2 Apr","World Autism Awareness Day","Joint post with the paediatrics group"],["2027-04-11","11 Apr","World Parkinson's Day","Patient and caregiver talk"],["2027-04-24","Apr","Jordan SIGN Neuroscience Day","Chapter flagship, hybrid, multi-school"],["2027-05-01","1–5 May","AAN Annual Meeting","Online watch party"],["2027-05-30","30 May","World MS Day","MS talk with a neurologist"],["2027-06-08","8 Jun","World Brain Tumour Day","Neuro-oncology teaching session"],["2027-06-21","21 Jun","Global ALS/MND Awareness Day","Awareness post"],["2027-06-30","Jun","Graduation and handover","New President takes over"],["2027-07-22","22 Jul","World Brain Day","First event for the new team"],["2027-07-31","31 Jul","End-of-year form due","Chapter status ends without it"],["2027-08-01","1 Aug","Renewal opens","Use chapter ID 200491A"],["2027-09-21","21 Sep","World Alzheimer's Day","Memory awareness, supervised"],["2027-10-29","29 Oct","World Stroke Day","BE-FAST stroke-signs campaign in Karak"],["2027-11-01","Nov","Epilepsy Awareness Month (US)","Partner with a US chapter"]];
const SEED={p1:[0,1,2,3,4],p2:[0,1,2,3]};
const DEF_ROLES=["President","Co-President","Vice President","Academic","Events & Outreach","Research","Secretary","Treasurer","Media","Advisor"].map(k=>({key:k,name:k==="Treasurer"?"Sponsorship & Logistics":k}));
const DEF_MEMBERS=[
 {id:"m1",name:"Mohammad Al-Bakri",roles:["President","Research"],grad:"2027",next:"Alumni advisor"},
 {id:"m2",name:"Yamen Alkhsabah",roles:["Co-President","Media"],grad:"2029",next:"President"},
 {id:"m3",name:"Bassam Almaharmeh",roles:["Vice President","Secretary"],grad:"2027",next:"Hands Secretary to a new recruit"},
 {id:"m4",name:"Osama Almaharmeh",roles:["Academic"],grad:"2027",next:"Hands Academic to a new recruit"},
 {id:"m5",name:"Hisham Abu Baker",roles:["Treasurer"],grad:"2027",next:"Hands Treasurer to a new recruit"},
 {id:"m6",name:"Zakaria Zakaria",roles:["Treasurer"],grad:"2027",next:"Alumni mentor"},
 {id:"m7",name:"Ward Alkaraki",roles:["Events & Outreach"],grad:"2029",next:"Leads Events & Outreach"},
 {id:"m8",name:"Ahmad Alkhalaifeh",roles:["Media"],grad:"2029",next:"Leads Media"},
 {id:"m9",name:"Omar Alrawajfi",roles:["Research"],grad:"2029",next:"Leads Research"},
 {id:"m11",name:"Omayma Altarawneh",roles:["Events & Outreach"],grad:"",next:""},
 {id:"m10",name:"Dr. Deema Obiedat",roles:["Advisor"],grad:"",next:"Continues"}];
// Leader-only notes: pulled out of the shared notes, sent to admin accounts only.
const PRIV={};
const PRIV_RE=/\s*(Mohammad has the email draft\.|Use draft [A-Z](?: \(Arabic\))?(?: below)?\.)\s*/g;
P.forEach(ph=>ph.t.forEach((t,i)=>{
 const id=ph.id+"-"+i;let hit=false;
 t[1]=t[1].replace(PRIV_RE,()=>{hit=true;return " "}).trim();
 if(hit||t[3])PRIV[id]="Email draft ready"+(t[3]?" (draft "+String(t[3]).toUpperCase()+")":"")+".";
 t.length=Math.min(t.length,3);
}));
// Leader-only game plan, sent to admin accounts only.
const GAMEPLAN=[["Build quietly first.", "December and January are groundwork; public activity starts in February."], ["One flagship research project.", "A multicentre student survey across Jordanian universities, with ethics approval, an abstract and a manuscript, and every contributor credited."], ["Become the regional hub.", "Help other Jordanian schools start SIGN chapters, then host a hybrid Jordan SIGN Neuroscience Day in April."], ["Build a US bridge.", "A monthly online talk with neurologists and residents in the US."], ["Turn every awareness day into data.", "One real activity per day with a pre/post quiz, so outreach also produces a research output."], ["Count everything.", "Members, events, attendance and outputs, updated monthly."], ["Outlive us.", "Yamen co-leads every flagship so the July 2027 handover is routine."]];
module.exports={L,P,OWN,CAL,SEED,DEF_ROLES,DEF_MEMBERS,PRIV,GAMEPLAN};
