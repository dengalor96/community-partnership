(() => {
 const $=id=>document.getElementById(id);
 const state={lang:"en",screen:"welcome",type:null,index:0,answers:[],name:"",result:null,submitted:false};
 const screens={welcome:$("welcomeScreen"),quiz:$("quizScreen"),completion:$("completionScreen"),results:$("resultsScreen")};
 const letters=["A","B","C","D"];
 function t(key){return I18N[state.lang][key]}
 function show(name){Object.values(screens).forEach(s=>s.classList.remove("active"));screens[name].classList.add("active");state.screen=name;window.scrollTo({top:0,behavior:"smooth"})}
 function applyLanguage(){
  const ar=state.lang==="ar";document.documentElement.lang=state.lang;document.documentElement.dir=ar?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(I18N[state.lang][key]!==undefined)el.innerHTML=I18N[state.lang][key]});
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=I18N[state.lang][el.dataset.i18nPlaceholder]);
  $("languageToggle").textContent=ar?"English":"العربية";
  if(state.screen==="quiz")renderQuestion();
  if(state.screen==="results"&&state.result)renderResults();
 }
 function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),3200)}
 function start(type){
  const name=$("participantName").value.trim();if(!name){toast(t("enterName"));$("participantName").focus();return}
  state.name=name;state.type=type;state.index=0;state.answers=Array(5).fill(null);state.submitted=false;state.result=null;
  $("quizTypeLabel").textContent=type==="pre"?t("preTitle"):t("postTitle");show("quiz");renderQuestion();
 }
 function renderQuestion(){
  const qs=QUESTION_BANK[state.type],q=qs[state.index],ar=state.lang==="ar",data=ar?q.ar:q.en;
  $("progressNumber").textContent=String(state.index+1).padStart(2,"0");$("progressFill").style.width=((state.index+1)/5*100)+"%";
  $("questionCount").textContent=`${t("question")} ${String(state.index+1).padStart(2,"0")} ${t("of")} 05`;
  $("questionCategory").textContent=t("category")[q.category];$("questionIcon").textContent=q.icon;$("questionText").textContent=data.q;
  $("answersList").innerHTML="";
  data.a.forEach((answer,i)=>{const b=document.createElement("button");b.type="button";b.className="answer-option"+(state.answers[state.index]===i?" selected":"");b.setAttribute("aria-pressed",state.answers[state.index]===i?"true":"false");b.innerHTML=`<span class="answer-letter">${letters[i]}</span><span></span>`;b.lastElementChild.textContent=answer;b.addEventListener("click",()=>{state.answers[state.index]=i;renderQuestion()});$("answersList").appendChild(b)});
  $("previousQuestion").classList.toggle("hidden",state.index===0);$("nextQuestion").classList.toggle("hidden",state.index===4);$("submitQuiz").classList.toggle("hidden",state.index!==4);$("validationMessage").textContent="";
 }
 function next(){if(state.answers[state.index]===null){$("validationMessage").textContent=t("answerRequired");return}state.index++;renderQuestion()}
 function submit(){if(state.submitted)return;if(state.answers.some(a=>a===null)){$("validationMessage").textContent=t("allRequired");return}state.submitted=true;state.result=calculateResult(QUESTION_BANK[state.type],state.answers,state.name,state.type);try{localStorage.setItem("connect-last-result",JSON.stringify(state.result))}catch(e){}show("completion")}
 function renderResults(){
  const r=state.result;if(!r)return;const ar=state.lang==="ar";
  $("resultType").textContent=r.type==="pre"?t("preLabel"):t("postLabel");$("scoreValue").textContent=r.score+"%";
  $("scoreRing").style.background=`conic-gradient(#8064a2 0deg,#c98291 ${r.score*3.6}deg,#f0edf3 ${r.score*3.6}deg 360deg)`;
  $("resultName").textContent=r.name;$("resultDate").textContent=new Date(r.date).toLocaleDateString(ar?"ar-EG":"en-GB",{year:"numeric",month:"long",day:"numeric"});
  $("correctCount").textContent=r.correct;$("incorrectCount").textContent=r.incorrect;$("totalCount").textContent=r.total;
  $("resultStatusText").textContent=r.score>50?t("passed"):t("keepGoing");$("motivationText").textContent=r.score>50?t("excellent"):t("encourage");
  $("reportYear").textContent=new Date(r.date).getFullYear();
 }
 async function download(){if(!state.result)return;const blob=await createResultImage(state.result,state.lang);const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`community-workshop-result-${state.type}.png`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);toast(t("imageSaved"))}
 $("startPre").addEventListener("click",()=>start("pre"));$("startPost").addEventListener("click",()=>start("post"));
 $("languageToggle").addEventListener("click",()=>{state.lang=state.lang==="en"?"ar":"en";applyLanguage()});
 $("previousQuestion").addEventListener("click",()=>{if(state.index>0){state.index--;renderQuestion()}});
 $("nextQuestion").addEventListener("click",next);$("submitQuiz").addEventListener("click",submit);
 $("backHome").addEventListener("click",()=>show("welcome"));$("brandHome").addEventListener("click",e=>{e.preventDefault();show("welcome")});
 $("viewResults").addEventListener("click",()=>{renderResults();show("results")});
 $("resultsHome").addEventListener("click",()=>show("welcome"));
 $("downloadImage").addEventListener("click",download);
 $("shareWhatsApp").addEventListener("click",async()=>{if(!state.result)return;const status=await shareResult(state.result,state.lang);if(status==="fallback")toast(t("whatsAppFallback"));else if(status==="cancelled"){}else toast(state.lang==="ar"?"تم فتح خيارات المشاركة.":"Sharing options opened.")});
 $("newAssessment").addEventListener("click",()=>{if(!confirm(t("newConfirm")))return;state.result=null;state.answers=[];state.type=null;state.submitted=false;$("participantName").value="";show("welcome")});
 $("footerYear").textContent=new Date().getFullYear();
 applyLanguage();
 if("serviceWorker" in navigator && (location.protocol==="https:"||location.hostname==="localhost"))window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
})();