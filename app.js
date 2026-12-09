const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const translations = {
 uz:{workspace:"ISH MAYDONI",dashboard:"Bosh sahifa",subjects:"Fanlar",tests:"Testlar",progress:"Bilim xaritasi",plan:"Shaxsiy reja",teacherPanel:"O‘qituvchi paneli",adminPanel:"Admin paneli",offlineReady:"Offline rejim tayyor",platform:"Ta’lim platformasi",personalSpace:"SHAXSIY TA’LIM MAYDONI",hello:"Salom",welcomeText:"Bugun bilim sari yana bir qadam tashlang.",dailyGoal:"BUGUNGI MAQSAD",heroTitle:"Kichik qadamlar.<br> Katta natijalar.",heroText:"Har kuni ozgina o‘rganish — ertangi katta yutuqning boshlanishi.",startLearning:"O‘rganishni boshlash",overview:"Umumiy ko‘rsatkichlar",overviewSub:"O‘quv faoliyatingizning qisqacha tahlili",completedTests:"Bajarilgan testlar",testsDone:"ta test yakunlandi",averageScore:"O‘rtacha natija",acrossTests:"barcha testlar bo‘yicha",learningPoints:"Bilim ballari",pointsEarned:"to‘plangan ball",studyStreak:"O‘qish faolligi",daysActive:"faol o‘quv kuni",continueLearning:"O‘rganishni davom ettiring",recommended:"Siz uchun tavsiya etilgan fanlar",viewAll:"Barchasi →",weeklyGoal:"Haftalik maqsad",steadyProgress:"Muntazamlik — muvaffaqiyat kaliti",completed:"bajarildi",learnExplore:"O‘RGANISH VA KASHF ETISH",allSubjects:"Barcha fanlar",subjectsIntro:"O‘zingizga kerakli fanni tanlang va bilimlaringizni mustahkamlang.",knowledgeCheck:"BILIMNI TEKSHIRISH",practiceTests:"Mini testlar",quizIntro:"Qisqa testlar orqali bilim darajangizni aniqlang.",restart:"Qayta boshlash",nextQuestion:"Keyingi savol →",everyStep:"Har bir qadam muhim",quizTip:"Xato javob — bu o‘rganish uchun yangi imkoniyat. Shoshilmang va diqqat bilan javob bering.",tipOne:"Savolni oxirigacha o‘qing.",tipTwo:"Natijangizdan xulosa chiqaring.",yourGrowth:"SIZNING RIVOJLANISHINGIZ",knowledgeMap:"Bilim xaritasi",progressIntro:"Natijalaringizni kuzating va keyingi maqsadlaringizni belgilang.",subjectPerformance:"Fanlar bo‘yicha natijalar",basedOnTests:"Bajarilgan testlar asosida",recentActivity:"So‘nggi faoliyat",recentActivitySub:"Oxirgi test natijalari",smallSteps:"KICHIK QADAMLAR",myPlan:"Mening rejam",plannerIntro:"Bugungi vazifalarni belgilang va o‘z maqsadingiz sari harakat qiling.",todayTasks:"Bugungi vazifalar",taskSub:"Bajarilgan vazifalarni belgilang",quoteText:"Muvaffaqiyat — har kuni takrorlangan kichik harakatlar yig‘indisi.",quoteAuthor:"EDUQADAM tamoyili",teacherTitle:"O‘qituvchi paneli",teacherIntro:"Sinf faoliyati bo‘yicha demo ko‘rsatkichlar.",demoStudents:"Namuna o‘quvchilar",sampleData:"namunaviy ma’lumot",classAverage:"Sinf o‘rtachasi",activeTasks:"Faol topshiriqlar",needSupport:"Yordam kerak",teacherTools:"O‘qituvchi vositalari",teacherToolsSub:"Keyingi versiyada mavjud bo‘ladigan funksiyalar",createAssignment:"Test va topshiriq yaratish",classReports:"Sinf natijalari hisoboti",feedback:"O‘quvchiga fikr bildirish",planned:"Rejada",adminTitle:"Administrator paneli",adminIntro:"Platforma sozlamalari va demo tizim holati.",platformStatus:"Platforma holati",active:"Faol",localDemo:"mahalliy demo",languages:"Tillar",availableSubjects:"Fanlar",starterContent:"boshlang‘ich kontent",storage:"Saqlash",device:"Qurilma",demoControls:"Demo boshqaruvi",demoControlsSub:"Sinov ma’lumotlarini boshqarish",exportResults:"Natijalarni yuklab olish (.json)",clearResults:"Mahalliy natijalarni tozalash",adminNote:"Bu prototipda rollar namoyish uchun. Haqiqiy administrator huquqlari server orqali himoyalanishi kerak.",footerTag:"Har bir o‘quvchi uchun yangi imkoniyat.",demoProfile:"DEMO PROFIL",profileSettings:"Profil sozlamalari",displayName:"Ko‘rinadigan ism",role:"Foydalanuvchi roli",roleDemoNote:"Rollar faqat interfeysni sinash uchun. Bu xavfsiz autentifikatsiya emas.",saveChanges:"Saqlash",noActivity:"Hozircha test bajarilmagan.",startSubject:"Testni boshlash",subjectEnglish:"Ingliz tili",subjectMath:"Matematika",subjectScience:"Tabiiy fanlar",subjectHistory:"Tarix",task1:"10 daqiqa ingliz tili mashqi",task2:"5 ta matematik misol yechish",task3:"Bugungi mavzuni takrorlash",noTasks:"Barcha vazifalar bajarildi!",quizDone:"Test yakunlandi!",correct:"To‘g‘ri javoblar",yourScore:"Sizning natijangiz",finish:"Yakunlash",chooseAnswer:"Javob variantini tanlang.",selectSubject:"Fan tanlang",subjectDescEnglish:"Grammatika va lug‘at boyligini rivojlantirish",subjectDescMath:"Mantiqiy fikrlash va hisoblash ko‘nikmalari",subjectDescScience:"Atrofimizdagi olamni o‘rganish",subjectDescHistory:"Tarixiy voqealar va davrlar",subjectEnglishShort:"English",subjectMathShort:"Matematika",subjectScienceShort:"Tabiiy fanlar",subjectHistoryShort:"Tarix"},
 en:{workspace:"WORKSPACE",dashboard:"Dashboard",subjects:"Subjects",tests:"Tests",progress:"Knowledge map",plan:"My plan",teacherPanel:"Teacher panel",adminPanel:"Admin panel",offlineReady:"Offline ready",platform:"Learning platform",personalSpace:"PERSONAL LEARNING SPACE",hello:"Hello",welcomeText:"Take another step towards knowledge today.",dailyGoal:"TODAY'S GOAL",heroTitle:"Small steps.<br> Big results.",heroText:"Learning a little every day is the start of tomorrow's success.",startLearning:"Start learning",overview:"Overview",overviewSub:"A quick look at your learning activity",completedTests:"Completed tests",testsDone:"tests completed",averageScore:"Average score",acrossTests:"across all tests",learningPoints:"Learning points",pointsEarned:"points earned",studyStreak:"Study activity",daysActive:"active study days",continueLearning:"Continue learning",recommended:"Recommended subjects for you",viewAll:"View all →",weeklyGoal:"Weekly goal",steadyProgress:"Consistency is the key to success",completed:"completed",learnExplore:"LEARN AND EXPLORE",allSubjects:"All subjects",subjectsIntro:"Choose a subject and strengthen your knowledge.",knowledgeCheck:"KNOWLEDGE CHECK",practiceTests:"Mini tests",quizIntro:"Check your knowledge with short quizzes.",restart:"Restart",nextQuestion:"Next question →",everyStep:"Every step matters",quizTip:"A wrong answer is a new learning opportunity. Take your time and think carefully.",tipOne:"Read each question fully.",tipTwo:"Learn from your results.",yourGrowth:"YOUR GROWTH",knowledgeMap:"Knowledge map",progressIntro:"Track your results and set your next goals.",subjectPerformance:"Subject performance",basedOnTests:"Based on completed tests",recentActivity:"Recent activity",recentActivitySub:"Your latest test results",smallSteps:"SMALL STEPS",myPlan:"My plan",plannerIntro:"Check off today's tasks and move towards your goals.",todayTasks:"Today's tasks",taskSub:"Mark tasks as complete",quoteText:"Success is the sum of small efforts repeated every day.",quoteAuthor:"The EDUQADAM principle",teacherTitle:"Teacher panel",teacherIntro:"Demo overview of classroom activity.",demoStudents:"Sample students",sampleData:"sample data",classAverage:"Class average",activeTasks:"Active assignments",needSupport:"Need support",teacherTools:"Teacher tools",teacherToolsSub:"Features planned for a future version",createAssignment:"Create tests and assignments",classReports:"Class performance reports",feedback:"Give student feedback",planned:"Planned",adminTitle:"Administrator panel",adminIntro:"Platform settings and demo system status.",platformStatus:"Platform status",active:"Active",localDemo:"local demo",languages:"Languages",availableSubjects:"Subjects",starterContent:"starter content",storage:"Storage",device:"Device",demoControls:"Demo controls",demoControlsSub:"Manage test data",exportResults:"Export results (.json)",clearResults:"Clear local results",adminNote:"Roles in this prototype are for demonstration only. Real administrator permissions must be protected by a server.",footerTag:"New opportunities for every learner.",demoProfile:"DEMO PROFILE",profileSettings:"Profile settings",displayName:"Display name",role:"User role",roleDemoNote:"Roles are for interface testing only. This is not secure authentication.",saveChanges:"Save changes",noActivity:"No tests completed yet.",startSubject:"Start test",subjectEnglish:"English",subjectMath:"Mathematics",subjectScience:"Science",subjectHistory:"History",task1:"10 minutes of English practice",task2:"Solve 5 maths problems",task3:"Review today's topic",noTasks:"All tasks completed!",quizDone:"Quiz completed!",correct:"Correct answers",yourScore:"Your score",finish:"Finish",chooseAnswer:"Choose an answer.",selectSubject:"Choose a subject",subjectDescEnglish:"Build grammar and vocabulary skills",subjectDescMath:"Develop logical thinking and numeracy",subjectDescScience:"Explore the world around us",subjectDescHistory:"Explore historical events and eras",subjectEnglishShort:"English",subjectMathShort:"Math",subjectScienceShort:"Science",subjectHistoryShort:"History"},
 ru:{workspace:"РАБОЧАЯ ОБЛАСТЬ",dashboard:"Главная",subjects:"Предметы",tests:"Тесты",progress:"Карта знаний",plan:"Мой план",teacherPanel:"Панель учителя",adminPanel:"Панель администратора",offlineReady:"Офлайн-режим готов",platform:"Образовательная платформа",personalSpace:"ЛИЧНОЕ ПРОСТРАНСТВО ОБУЧЕНИЯ",hello:"Привет",welcomeText:"Сделайте ещё один шаг к знаниям сегодня.",dailyGoal:"ЦЕЛЬ НА СЕГОДНЯ",heroTitle:"Маленькие шаги.<br> Большие результаты.",heroText:"Небольшое обучение каждый день — начало больших успехов завтра.",startLearning:"Начать обучение",overview:"Общие показатели",overviewSub:"Краткий обзор вашей учебной активности",completedTests:"Пройденные тесты",testsDone:"тестов завершено",averageScore:"Средний результат",acrossTests:"по всем тестам",learningPoints:"Баллы знаний",pointsEarned:"набранные баллы",studyStreak:"Учебная активность",daysActive:"активных учебных дней",continueLearning:"Продолжить обучение",recommended:"Рекомендуемые предметы",viewAll:"Все →",weeklyGoal:"Цель на неделю",steadyProgress:"Регулярность — ключ к успеху",completed:"выполнено",learnExplore:"УЧИСЬ И ОТКРЫВАЙ",allSubjects:"Все предметы",subjectsIntro:"Выберите предмет и укрепите свои знания.",knowledgeCheck:"ПРОВЕРКА ЗНАНИЙ",practiceTests:"Мини-тесты",quizIntro:"Проверьте свои знания с помощью коротких тестов.",restart:"Начать заново",nextQuestion:"Следующий вопрос →",everyStep:"Каждый шаг важен",quizTip:"Неверный ответ — новая возможность научиться. Не спешите и внимательно отвечайте.",tipOne:"Читайте вопрос до конца.",tipTwo:"Делайте выводы из результатов.",yourGrowth:"ВАШЕ РАЗВИТИЕ",knowledgeMap:"Карта знаний",progressIntro:"Следите за результатами и ставьте новые цели.",subjectPerformance:"Результаты по предметам",basedOnTests:"На основе пройденных тестов",recentActivity:"Последняя активность",recentActivitySub:"Последние результаты тестов",smallSteps:"МАЛЕНЬКИЕ ШАГИ",myPlan:"Мой план",plannerIntro:"Отмечайте сегодняшние задачи и двигайтесь к цели.",todayTasks:"Задачи на сегодня",taskSub:"Отмечайте выполненные задачи",quoteText:"Успех — это сумма маленьких усилий, повторяемых каждый день.",quoteAuthor:"Принцип EDUQADAM",teacherTitle:"Панель учителя",teacherIntro:"Демонстрационные показатели класса.",demoStudents:"Ученики в примере",sampleData:"примерные данные",classAverage:"Средний балл класса",activeTasks:"Активные задания",needSupport:"Нужна помощь",teacherTools:"Инструменты учителя",teacherToolsSub:"Функции для будущей версии",createAssignment:"Создание тестов и заданий",classReports:"Отчёты по классу",feedback:"Обратная связь ученикам",planned:"В планах",adminTitle:"Панель администратора",adminIntro:"Настройки платформы и состояние демо-системы.",platformStatus:"Статус платформы",active:"Активна",localDemo:"локальное демо",languages:"Языки",availableSubjects:"Предметы",starterContent:"начальный контент",storage:"Хранение",device:"Устройство",demoControls:"Управление демо",demoControlsSub:"Управление тестовыми данными",exportResults:"Скачать результаты (.json)",clearResults:"Очистить локальные результаты",adminNote:"Роли в прототипе предназначены только для демонстрации. Реальные права администратора должны защищаться сервером.",footerTag:"Новые возможности для каждого ученика.",demoProfile:"ДЕМО-ПРОФИЛЬ",profileSettings:"Настройки профиля",displayName:"Отображаемое имя",role:"Роль пользователя",roleDemoNote:"Роли предназначены только для тестирования интерфейса. Это не защищённая авторизация.",saveChanges:"Сохранить",noActivity:"Тесты пока не пройдены.",startSubject:"Начать тест",subjectEnglish:"Английский",subjectMath:"Математика",subjectScience:"Естествознание",subjectHistory:"История",task1:"10 минут практики английского",task2:"Решить 5 задач по математике",task3:"Повторить сегодняшнюю тему",noTasks:"Все задачи выполнены!",quizDone:"Тест завершён!",correct:"Правильные ответы",yourScore:"Ваш результат",finish:"Завершить",chooseAnswer:"Выберите ответ.",selectSubject:"Выберите предмет",subjectDescEnglish:"Развитие грамматики и словарного запаса",subjectDescMath:"Развитие логики и навыков вычисления",subjectDescScience:"Изучение окружающего мира",subjectDescHistory:"Исторические события и эпохи",subjectEnglishShort:"Английский",subjectMathShort:"Математика",subjectScienceShort:"Естествознание",subjectHistoryShort:"История"}
};
const subjectMeta = [
 {id:"english",icon:"文",color:"purple",key:"subjectEnglish",desc:"subjectDescEnglish"},
 {id:"math",icon:"∑",color:"teal",key:"subjectMath",desc:"subjectDescMath"},
 {id:"science",icon:"⚛",color:"blue",key:"subjectScience",desc:"subjectDescScience"},
 {id:"history",icon:"◷",color:"orange",key:"subjectHistory",desc:"subjectDescHistory"}
];
const questions = {
 english:[
  {q:"Choose the correct answer: She _____ to school every day.",a:["go","goes","going","gone"],c:1},
  {q:"What is the past form of “write”?",a:["writed","written","wrote","writes"],c:2},
  {q:"Choose the correct article: I saw _____ elephant.",a:["a","an","the","no article"],c:1},
  {q:"Which word is a synonym of “happy”?",a:["angry","glad","tired","weak"],c:1},
  {q:"Choose the correct sentence.",a:["He don't like tea.","He doesn't likes tea.","He doesn't like tea.","He not like tea."],c:2}
 ],
 math:[
  {q:"15 × 4 = ?",a:["45","50","60","65"],c:2},
  {q:"What is 25% of 200?",a:["25","40","50","75"],c:2},
  {q:"Solve: 3x = 21",a:["6","7","8","9"],c:1},
  {q:"What is the area of a rectangle 5 cm × 4 cm?",a:["9 cm²","18 cm²","20 cm²","25 cm²"],c:2},
  {q:"Which number is prime?",a:["9","15","17","21"],c:2}
 ],
 science:[
  {q:"Which planet is known as the Red Planet?",a:["Venus","Mars","Jupiter","Mercury"],c:1},
  {q:"Which gas do plants absorb?",a:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],c:2},
  {q:"What is the main source of energy for Earth?",a:["The Moon","The Sun","Wind","The ocean"],c:1},
  {q:"Water freezes at what temperature (°C)?",a:["0","10","50","100"],c:0},
  {q:"Which organ pumps blood around the body?",a:["Lungs","Brain","Heart","Stomach"],c:2}
 ],
 history:[
  {q:"Which ancient civilization built the pyramids at Giza?",a:["Roman","Ancient Egyptian","Greek","Persian"],c:1},
  {q:"Amir Temur founded which empire?",a:["Timurid Empire","Roman Empire","Ottoman Empire","Mongol Empire"],c:0},
  {q:"What is a timeline used for?",a:["Measuring weight","Showing events in order","Mapping stars","Counting money"],c:1},
  {q:"Which is a primary historical source?",a:["A modern film","An original letter","A recent textbook","A fictional story"],c:1},
  {q:"The Silk Road connected regions mainly through:",a:["Trade and cultural exchange","Only sports","Only farming","Space travel"],c:0}
 ]
};
const taskKeys=["task1","task2","task3"];
let state = JSON.parse(localStorage.getItem("eduqadam-state") || "null") || {name:"Student",role:"student",lang:"uz",results:[],tasks:[false,false,false]};
let currentSubject="english", questionIndex=0, selectedAnswer=null, currentQuestions=questions.english, deferredInstall=null;
function save(){localStorage.setItem("eduqadam-state",JSON.stringify(state));}
function t(key){return translations[state.lang]?.[key] || translations.uz[key] || key;}
function subjectName(id){const m=subjectMeta.find(x=>x.id===id);return m?t(m.key):id;}
function updateProfile(){
 $("#welcomeName").textContent=state.name;$("#sideUser").textContent=state.name;$("#topUser").textContent=state.name;
 $("#sideRole").textContent=state.role==="student"?(state.lang==="en"?"Student":state.lang==="ru"?"Ученик":"O‘quvchi"):state.role==="teacher"?(state.lang==="en"?"Teacher":state.lang==="ru"?"Учитель":"O‘qituvchi"):(state.lang==="en"?"Administrator":state.lang==="ru"?"Администратор":"Administrator");
 $$(".role-only").forEach(el=>{const roles=el.dataset.role.split(",");el.hidden=!roles.includes(state.role);});
}
function applyLanguage(){
 document.documentElement.lang=state.lang;
 $$("[data-i18n]").forEach(el=>{const val=t(el.dataset.i18n);if(val.includes("<br>"))el.innerHTML=val;else el.textContent=val;});
 $("#language").value=state.lang;updateProfile();renderSubjects();renderStats();renderTasks();renderProgress();setPageTitle();
}
function setPageTitle(){const active=$(".nav-item.active");if(active)$("#pageTitle").textContent=active.querySelector("span:last-child").textContent;}
function navigate(page){
 if((page==="teacher"&&!["teacher","admin"].includes(state.role))||(page==="admin"&&state.role!=="admin"))page="dashboard";
 $$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));
 $$(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===page));
 setPageTitle();$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});
 if(page==="progress")renderProgress();
}
function renderStats(){
 const count=state.results.length, avg=count?Math.round(state.results.reduce((s,r)=>s+r.score,0)/count):0;
 $("#statTests").textContent=count;$("#statAverage").textContent=count?avg+"%":"—";
 $("#statPoints").textContent=state.results.reduce((s,r)=>s+r.score,0);
 $("#statStreak").textContent=count?new Set(state.results.map(r=>r.date)).size:0;
 const pct=Math.min(100,Math.round(count/5*100));$("#goalRing").style.background=`conic-gradient(var(--mint) ${pct*3.6}deg,#24384c 0deg)`;$("#goalPercent").textContent=pct+"%";$("#goalCaption").textContent=state.lang==="en"?`${count} of 5 weekly practice tests completed.`:state.lang==="ru"?`Выполнено ${count} из 5 тестов за неделю.`:`Haftalik 5 ta testdan ${count} tasi bajarildi.`;
}
function subjectCard(m,compact=false){
 return `<article class="${compact?"subject-row":"subject-card"}"><div class="subject-icon ${m.color}">${m.icon}</div><div class="subject-row-info"><b>${t(m.key)}</b><small>${compact?t(m.desc):t(m.desc)}</small></div>${compact?'<span class="subject-arrow">↗</span>':`<button class="secondary-btn" data-subject="${m.id}">${t("startSubject")} →</button>`}</article>`;
}
function renderSubjects(){
 $("#recommendedSubjects").innerHTML=subjectMeta.slice(0,3).map(m=>subjectCard(m,true)).join("");
 $("#allSubjects").innerHTML=subjectMeta.map(m=>subjectCard(m)).join("");
 $$("[data-subject]").forEach(btn=>btn.addEventListener("click",()=>startQuiz(btn.dataset.subject)));
}
function renderTasks(){
 $("#taskList").innerHTML=taskKeys.map((key,i)=>`<label class="task-item ${state.tasks[i]?"done":""}"><input type="checkbox" data-task="${i}" ${state.tasks[i]?"checked":""}><span>${t(key)}</span></label>`).join("");
 $("#taskCount").textContent=state.tasks.filter(Boolean).length+"/3";
 $$("[data-task]").forEach(el=>el.addEventListener("change",()=>{state.tasks[+el.dataset.task]=el.checked;save();renderTasks();}));
}
function renderProgress(){
 const count=state.results.length, avg=count?Math.round(state.results.reduce((s,r)=>s+r.score,0)/count):0, points=state.results.reduce((s,r)=>s+r.score,0);
 $("#progressCards").innerHTML=`<div class="progress-metric"><small>${t("completedTests")}</small><strong>${count}</strong></div><div class="progress-metric"><small>${t("averageScore")}</small><strong>${count?avg+"%":"—"}</strong></div><div class="progress-metric"><small>${t("learningPoints")}</small><strong>${points}</strong></div>`;
 $("#subjectPerformance").innerHTML=subjectMeta.map(m=>{const rs=state.results.filter(r=>r.subject===m.id),v=rs.length?Math.round(rs.reduce((s,r)=>s+r.score,0)/rs.length):0;return `<div class="performance-row"><span>${t(m.key)}</span><div class="bar"><i style="width:${v}%"></i></div><b>${rs.length?v+"%":"—"}</b></div>`}).join("");
 $("#activityList").innerHTML=state.results.length?[...state.results].reverse().slice(0,8).map(r=>`<div class="activity-item"><span>${subjectName(r.subject)} <small>· ${r.correct}/5 ${t("correct").toLowerCase()}</small></span><b>${r.score}%</b></div>`).join(""):`<p class="fine-print">${t("noActivity")}</p>`;
}
function startQuiz(subject){
 currentSubject=subject||"english";currentQuestions=questions[currentSubject];questionIndex=0;selectedAnswer=null;
 $("#quizResult").hidden=true;$("#quizArea").hidden=false;$("#quizSubject").textContent=subjectName(currentSubject).toUpperCase();showQuestion();navigate("quiz");
}
function showQuestion(){
 const q=currentQuestions[questionIndex];$("#questionCount").textContent=`${questionIndex+1} / ${currentQuestions.length}`;$("#quizProgress").style.width=((questionIndex)/currentQuestions.length*100)+"%";$("#questionText").textContent=q.q;$("#answerList").innerHTML="";
 q.a.forEach((a,i)=>{const b=document.createElement("button");b.className="answer-option";b.innerHTML=`<span class="letter">${String.fromCharCode(65+i)}</span><span>${a}</span>`;b.addEventListener("click",()=>{selectedAnswer=i;$$(".answer-option").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");$("#nextQuestion").disabled=false;});$("#answerList").appendChild(b);});
 $("#nextQuestion").disabled=true;$("#nextQuestion").textContent=questionIndex===currentQuestions.length-1?t("finish"):t("nextQuestion");selectedAnswer=null;
}
function finishQuiz(correct){
 const score=Math.round(correct/currentQuestions.length*100);state.results.push({subject:currentSubject,score,correct,total:currentQuestions.length,date:new Date().toISOString().slice(0,10)});save();renderStats();renderProgress();
 $("#quizArea").hidden=true;$("#quizResult").hidden=false;$("#quizProgress").style.width="100%";
 $("#quizResult").innerHTML=`<div class="eyebrow">${t("quizDone")}</div><div class="result-score">${score}%</div><h2>${t("yourScore")}</h2><p class="fine-print">${t("correct")}: ${correct}/${currentQuestions.length}</p><button class="primary-btn" id="resultDone">${t("finish")} →</button>`;
 $("#resultDone").addEventListener("click",()=>navigate("progress"));
}
function nextQuestion(){
 if(selectedAnswer===null)return;const q=currentQuestions[questionIndex];if(selectedAnswer===q.c){window.quizCorrect=(window.quizCorrect||0)+1;}
 if(questionIndex<currentQuestions.length-1){questionIndex++;showQuestion();}else{const c=window.quizCorrect||0;window.quizCorrect=0;finishQuiz(c);}
}
function openProfile(){ $("#nameInput").value=state.name;$("#roleSelect").value=state.role;$("#profileDialog").showModal();}
$$(".nav-item").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
$("#menuToggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#profileButton").addEventListener("click",openProfile);
$("#profileForm").addEventListener("submit",e=>{if(e.submitter?.value==="cancel")return;e.preventDefault();state.name=$("#nameInput").value.trim()||"Student";state.role=$("#roleSelect").value;save();updateProfile();$("#profileDialog").close();navigate("dashboard");});
$("#language").addEventListener("change",e=>{state.lang=e.target.value;save();applyLanguage();});
$("#nextQuestion").addEventListener("click",nextQuestion);
$("#resetQuiz").addEventListener("click",()=>{window.quizCorrect=0;startQuiz(currentSubject);});
$("#exportData").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="eduqadam-results.json";a.click();URL.revokeObjectURL(a.href);});
$("#clearData").addEventListener("click",()=>{if(confirm(state.lang==="en"?"Clear all locally saved demo results?":state.lang==="ru"?"Очистить все локально сохранённые результаты демо?":"Barcha mahalliy demo natijalarini tozalaysizmi?")){state.results=[];save();renderStats();renderProgress();}});
$("#todayDate").textContent=new Intl.DateTimeFormat(state.lang==="en"?"en-US":state.lang==="ru"?"ru-RU":"uz-UZ",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("#installBtn").hidden=false;});
$("#installBtn").addEventListener("click",async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("#installBtn").hidden=true;});
applyLanguage();renderTasks();renderSubjects();renderStats();renderProgress();