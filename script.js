const MENU=[["dash","🏠","Dashboard"],["read","📖","Read Today"],["subjects","🗂️","UPSC Subjects"],
["ncert","📚","NCERT Library"],["courses","🎓","Courses"],["book","📕","My Book"],["quiz","🧠","Subject Quiz"],
["revise","⚡","Quick Revision"],["mistakes","❌","Mistake Book"],["search","🔍","Search"],["achieve","🏆","Achievements"],["leader","🥇","Leaderboard"],["doubts","🔖","My Doubts"],["pyq","📜","Previous Year Qs"],["mock","🎯","Mock Test"]];
const ADMIN_EMAILS=["jakkalakoulutlaiah@gmail.com","koulutlaiahjakkala@gmail.com","koul21@muse.ai"];
let cloudDaily=[],cloudAnnouncement=null;
function isAdmin(){return !!(typeof fbUser!=="undefined"&&fbUser&&ADMIN_EMAILS.includes(String(fbUser.email||"").toLowerCase()));}
function freshState(name,email){return {user:name,email:email,tab:"dash",subject:0,cls:"Class 11",
marks:{},read:{},markDates:{},mistakes:[],exam:{name:"",date:""},activity:null,dailyTarget:null,bonusXp:0,fontScale:1,dark:false,quizSubject:0,qi:0,score:0,quizCorrect:0,bookSubject:0,bookPage:0,reviseSubject:0,chapter:0,book:null,favBooks:[],dailyDate:null,bookChapter:0,photo:null,lastRead:null,seenDailyDate:null};}
let S=JSON.parse(localStorage.getItem("dailyca_session")||"null")||freshState(null,"");
function save(){if(S.email)localStorage.setItem("dailyca_"+S.email,JSON.stringify(S));
 localStorage.setItem("dailyca_session",JSON.stringify(S));
 try{if(typeof scheduleCloudSave==="function")scheduleCloudSave();}catch(e){}}
function loadUser(name,email){const saved=JSON.parse(localStorage.getItem("dailyca_"+email)||"null");
 S=saved||freshState(name,email);ensureState();S.user=name;S.email=email;S.tab="dash";S.quizStarted=false;save();render();}
const $=id=>document.getElementById(id);
function allPoints(){let a=[];SUBJECTS.forEach((s,si)=>s.points.forEach((p,j)=>a.push({id:si+"-"+j,si,cat:s.name.toUpperCase(),color:s.color,text:p[0],trick:p[1]})));return a;}
function marksList(si){return (S.marks[si]||[]);}
function subjectProgress(si){const total=SUBJECTS[si].points.length;const done=(S.read[si]||[]).length;return Math.round(done/total*100);}
function overall(){return Math.round(SUBJECTS.reduce((a,_,i)=>a+subjectProgress(i),0)/SUBJECTS.length);}
function xp(){let r=0,m=0;Object.values(S.read).forEach(a=>r+=a.length);Object.values(S.marks).forEach(a=>m+=a.length);return r*5+m*10+S.quizCorrect*20+(S.bonusXp||0);}
function escHtml(t){return t.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
/* ===== Profile photo ===== */
function validPhoto(v){return typeof v==="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(v);}
function avatarHtml(photo,name,size){size=size||28;
 if(validPhoto(photo))return `<img class="avatar-img" src="${photo}" alt="${escHtml(name||"Student")}" style="width:${size}px;height:${size}px">`;
 return `<span class="avatar-fallback" style="width:${size}px;height:${size}px;font-size:${Math.round(size*.55)}px" aria-hidden="true">👤</span>`;}
function syncPhotoRegistry(){try{const reg=users();if(S.email&&reg[S.email]){reg[S.email].photo=S.photo||null;
 localStorage.setItem("dailyca_users",JSON.stringify(reg));}}catch(e){}}
function handlePhotoFile(file){if(!file)return;
 if(!file.type||!file.type.startsWith("image/")){toast("⚠️ Please choose an image file (JPG or PNG).");return;}
 if(file.size>5*1024*1024){toast("⚠️ Photo is too big. Please choose an image under 5 MB.");return;}
 const url=URL.createObjectURL(file);const img=new Image();
 img.onload=()=>{try{const side=Math.min(img.naturalWidth,img.naturalHeight);
   if(!side)throw new Error("bad image");
   const out=Math.min(256,side);const cv=document.createElement("canvas");cv.width=out;cv.height=out;
   const ctx=cv.getContext("2d");ctx.fillStyle="#ffffff";ctx.fillRect(0,0,out,out);
   ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,out,out);
   S.photo=cv.toDataURL("image/jpeg",0.85);save();syncPhotoRegistry();render();
   toast("✅ Profile photo updated!");
  }catch(e){toast("⚠️ Could not read that photo. Please try another image.");}
  URL.revokeObjectURL(url);};
 img.onerror=()=>{URL.revokeObjectURL(url);toast("⚠️ Could not read that photo. Please try another image.");};
 img.src=url;}

/* ===== Profile dropdown (header avatar menu, like Muse) ===== */
let profilePopOpen=false;
async function doLogout(){closeProfilePop();if(typeof closeHeaderUi==="function")closeHeaderUi();save();
 if(typeof fbSignOut==="function")await fbSignOut();
 S=freshState(null,"");localStorage.removeItem("dailyca_session");render();}
function profilePopEl(){let el=document.getElementById("profilePop");
 if(!el){el=document.createElement("div");el.id="profilePop";el.style.display="none";
  el.setAttribute("role","menu");document.body.appendChild(el);}
 return el;}
function positionProfilePop(){const el=profilePopEl(),chip=document.getElementById("userChip");
 if(!chip||el.style.display==="none")return;
 const r=chip.getBoundingClientRect();
 const w=Math.min(320,window.innerWidth-20);
 el.style.width=w+"px";
 el.style.left=Math.max(10,Math.min(r.right-w,window.innerWidth-w-10))+"px";
 el.style.top=(r.bottom+10)+"px";}
function profilePopHtml(){ensureState();
 const markN=Object.values(S.marks).reduce((a,b)=>a+b.length,0);
 const streak=streakInfo(),examTxt=(typeof examChipText==="function")?examChipText():"";
 return `<div class="pp-head">${avatarHtml(S.photo,S.user,84)}
  <div class="pp-id"><b>${escHtml(S.user||"Student")}</b>
  ${S.email?`<span>📧 ${escHtml(S.email)}</span>`:""}</div></div>
 <div class="pp-stats">
  <div><b>🔥 ${streak}</b><span>Day streak</span></div>
  <div><b>⭐ ${xp()}</b><span>XP</span></div>
  <div><b>📊 ${overall()}%</b><span>Progress</span></div>
  <div><b>📚 ${markN}</b><span>Highlights</span></div>
 </div>
 ${examTxt?`<div class="pp-exam">${escHtml(examTxt)}</div>`:""}
 <div class="pp-actions">
  <button class="btn" id="ppPhotoBtn" type="button">${S.photo?"📷 Change Photo":"📷 Upload Photo"}</button>
  ${S.photo?'<button class="btn ghost" id="ppPhotoRemove" type="button">🗑️ Remove Photo</button>':""}
  <input type="file" id="ppPhotoInput" accept="image/*" style="display:none">
 </div>
 <div class="pp-hint">JPG or PNG, up to 5 MB. We resize it automatically.</div>
 <button class="pp-logout" id="ppLogout" type="button">🚪 Logout</button>`;}
function bindProfilePop(){const el=profilePopEl();
 const inp=el.querySelector("#ppPhotoInput"),btn=el.querySelector("#ppPhotoBtn");
 if(btn&&inp){btn.onclick=()=>inp.click();
  inp.onchange=()=>{handlePhotoFile(inp.files&&inp.files[0]);inp.value="";};}
 const rm=el.querySelector("#ppPhotoRemove");
 if(rm)rm.onclick=()=>{S.photo=null;save();syncPhotoRegistry();render();
  toast("🗑️ Profile photo removed.");};
 const lo=el.querySelector("#ppLogout");if(lo)lo.onclick=doLogout;}
function syncProfilePop(){const el=profilePopEl();
 const chip=document.getElementById("userChip");
 if(chip)chip.setAttribute("aria-expanded",profilePopOpen&&S.user?"true":"false");
 if(!profilePopOpen||!S.user){el.style.display="none";return;}
 el.innerHTML=profilePopHtml();el.style.display="block";
 bindProfilePop();positionProfilePop();}
function openProfilePop(){if(!S.user)return;profilePopOpen=true;syncProfilePop();}
function closeProfilePop(){profilePopOpen=false;
 const el=document.getElementById("profilePop");if(el)el.style.display="none";
 const chip=document.getElementById("userChip");
 if(chip)chip.setAttribute("aria-expanded","false");}
function toggleProfilePop(){profilePopOpen?closeProfilePop():openProfilePop();}
document.addEventListener("mousedown",e=>{if(!profilePopOpen)return;
 const el=document.getElementById("profilePop"),chip=document.getElementById("userChip");
 if(el&&el.contains(e.target))return;
 if(chip&&chip.contains(e.target))return;
 closeProfilePop();});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"&&profilePopOpen)closeProfilePop();});
window.addEventListener("resize",()=>{if(profilePopOpen)positionProfilePop();});
window.addEventListener("scroll",()=>{if(profilePopOpen)positionProfilePop();},true);

/* ===== Revision Reminder + Mistake Book + Exam/Daily Target/Prefs/Speech ===== */
const REV_INTERVALS=[1,3,7,15,30];
function todayStr(d){d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function parseDay(str){const a=String(str||"").split("-").map(Number);return a.length===3?new Date(a[0],a[1]-1,a[2]):null;}
function daysBetween(a,b){const x=parseDay(a),y=parseDay(b);if(!x||!y)return 0;return Math.round((y-x)/864e5);}
function revKey(si,id){return si+"|"+id;}
function selRevKey(si,m){return si+"|sel|"+m.id+"|"+m.text;}
function ensureState(){
 S.marks=S.marks||{};S.read=S.read||{};S.markDates=S.markDates||{};S.mistakes=S.mistakes||[];
 S.exam=S.exam||{name:"",date:""};S.bonusXp=S.bonusXp||0;
 if(!S.lastRead||!S.lastRead.title)S.lastRead=null;
 if(typeof S.seenDailyDate!=="string")S.seenDailyDate=null;
 if(!validPhoto(S.photo))S.photo=null;
 if(S.fontScale==null||S.dark==null){try{const pr=JSON.parse(localStorage.getItem("dailyca_prefs")||"{}");
  if(S.fontScale==null)S.fontScale=pr.fontScale||1;if(S.dark==null)S.dark=!!pr.dark;}catch(e){S.fontScale=S.fontScale||1;S.dark=!!S.dark;}}
 const t=todayStr();
 if(!S.activity||S.activity.date!==t)S.activity={date:t,caIds:[],chapterIds:[],quizQ:0,revised:0};
 S.activity.caIds=S.activity.caIds||[];S.activity.chapterIds=S.activity.chapterIds||[];
 if(!S.dailyTarget||S.dailyTarget.date!==t)
  S.dailyTarget={date:t,manual:{},xpAwarded:false,dueTotal:revisionDueRaw().length};
 S.dailyTarget.manual=S.dailyTarget.manual||{};
}
function markAdded(key){ensureState();if(!S.markDates[key])S.markDates[key]={added:todayStr(),last:null,stage:0};}
function nextInterval(entry){return REV_INTERVALS[Math.min((entry&&entry.stage)||0,REV_INTERVALS.length-1)];}
function isDueEntry(entry,today){if(!entry)return true; /* old marks without a date are due today */
 const base=entry.last||entry.added;if(!base)return true;
 return daysBetween(base,today||todayStr())>=nextInterval(entry);}
function isRevisionDue(key){if(!key)return false;ensureState();return isDueEntry(S.markDates[key]);}
function revisionDueRaw(){const out=[];const t=todayStr();
 SUBJECTS.forEach((sub,si)=>{
  (S.marks[si]||[]).forEach(id=>{const k=revKey(si,id);
   if(isDueEntry((S.markDates||{})[k],t))out.push({key:k,si,id});});
  ((S.selMarks&&S.selMarks[si])||[]).forEach(m=>{const k=selRevKey(si,m);
   if(isDueEntry((S.markDates||{})[k],t))out.push({key:k,si,id:m.id,selText:m.text});});
 });return out;}
function revisionDueItems(){return revisionDueRaw().map(d=>{
 const pts=subjectMarkPoints(d.si);
 const p=pts.find(x=>x.revKey===d.key)||pts.find(x=>x.id===d.id);
 return Object.assign({},d,{subject:SUBJECTS[d.si].name,icon:SUBJECTS[d.si].icon,
  text:d.selText?("🖍️ \u201C"+d.selText+"\u201D"):(p?p.text:d.id)});});}
function markRevised(key){if(!key)return;ensureState();
 const e=S.markDates[key]||{added:todayStr(),last:null,stage:0};
 e.last=todayStr();e.stage=(e.stage||0)+1;S.markDates[key]=e;
 S.activity.revised=(S.activity.revised||0)+1;
 save();checkDailyTargetAward();render();
 toast("✅ Revised! Next revision in "+nextInterval(e)+" day(s).");}
function bindRevised(scope){document.querySelectorAll(scope+" .rev-done").forEach(b=>
 b.onclick=e=>{e.stopPropagation();markRevised(b.dataset.revkey);});}
function revisionCardHtml(){const due=revisionDueItems();
 const bySub={};due.forEach(d=>bySub[d.subject]=(bySub[d.subject]||0)+1);
 return `<div class="card" style="border:2px solid #ffb300!important;background:linear-gradient(145deg,#fff8e1,#fff)!important;color:#3e2723">
 <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
 <b style="font-size:18px">🔁 Revision Due Today — ${due.length} point${due.length===1?"":"s"}</b>
 <button class="btn" id="openReviseDue">⚡ Open Quick Revision</button></div>
 <div class="sub">Spaced repetition: revise after 1, 3, 7, 15 and 30 days so you never forget.</div>
 ${due.length?`<div style="font-size:13px;font-weight:800;margin:6px 0">${Object.keys(bySub).map(k=>k+": "+bySub[k]).join(" • ")}</div>`+
  due.slice(0,6).map(d=>`<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;padding:8px 0;border-top:1px dashed #ffcc80">
   <span style="font-size:13.5px">${d.icon} <b>${escHtml(d.subject)}</b> — ${escHtml(String(d.text).slice(0,130))}${String(d.text).length>130?"…":""}</span>
   <button class="chip rev-done" data-revkey="${escHtml(d.key)}" style="flex:none">✅ Mark Revised</button></div>`).join("")+
  (due.length>6?`<div class="sub">+ ${due.length-6} more in Quick Revision.</div>`:"")
 :`<div style="font-size:14px;padding:6px 0">🎉 All caught up! No revision due today. Highlight new points and they will come back here at the right time.</div>`}
 </div>`;}

/* Mistake Book */
function recordMistakes(items,source){ensureState();const t=todayStr();let added=0;
 (items||[]).forEach(it=>{if(!it||it.your===it.ans)return; /* wrong + skipped only */
  const norm=String(it.q||"").trim().toLowerCase().replace(/\s+/g," ");
  const ex=S.mistakes.find(m=>String(m.q||"").trim().toLowerCase().replace(/\s+/g," ")===norm);
  if(ex){ex.date=t;ex.count=(ex.count||1)+1;ex.your=it.your;ex.source=source||ex.source;
   ex.opts=it.opts;ex.ans=it.ans;ex.exp=it.exp||ex.exp;ex.subject=it.subject||ex.subject;ex.tag=it.tag||ex.tag||"";}
  else{S.mistakes.push({q:it.q,opts:it.opts||[],ans:it.ans,exp:it.exp||"",subject:it.subject||"General",
   tag:it.tag||"",your:it.your==null?null:it.your,date:t,count:1,source:source||"Test"});added++;}});
 return added;}
const _mistakePick={},_mistakeShow={};
function renderMistakes(){ensureState();const p=$("panel-mistakes");if(!p)return;
 if(!S.mistakes.length){p.innerHTML=`<h2>❌ Mistake Book</h2>
  <div class="card" style="text-align:center;padding:28px"><div style="font-size:42px">🎉</div>
  <b>No mistakes saved yet — great going!</b><div class="sub">When you answer wrong or skip a question in Subject Quiz, PYQ or Mock Test, it will be saved here automatically so you can practise it again.</div></div>`;return;}
 const subjects=[...new Set(S.mistakes.map(m=>m.subject||"General"))];
 let html=`<h2>❌ Mistake Book</h2><div class="sub">${S.mistakes.length} question(s) to master, separate by subject. Practise each one, then tap <b>I learnt this</b>.</div>`;
 subjects.forEach(sub=>{const list=S.mistakes.map((m,i)=>({m,i})).filter(x=>(x.m.subject||"General")===sub);
  html+=`<h3>${escHtml(sub)} (${list.length})</h3>`+list.map(({m,i})=>{
   const pick=_mistakePick[i],show=_mistakeShow[i];
   return `<div class="card" style="border-left:6px solid #e53935!important">
   <b>Q. ${escHtml(m.q)}</b> ${m.tag?`<span class="chip">${escHtml(m.tag)}</span>`:""}
   <div class="sub">From ${escHtml(m.source||"Test")} • ${escHtml(m.date||"")} • Missed ${m.count||1} time(s)${m.your==null?" • Skipped last time":""}</div>
   <div style="margin:8px 0"><b>🔁 Practice again:</b> choose your answer</div>
   ${(m.opts||[]).map((o,j)=>{let st="";
     if(pick!=null){if(j===m.ans)st="border-color:#43a047;background:#e8f5e9;color:#1b5e20;font-weight:900";
      else if(j===pick)st="border-color:#e53935;background:#ffebee;color:#b71c1c;font-weight:900";}
     return `<button class="quiz-opt mistake-opt" data-mi="${i}" data-oi="${j}" style="${st}">${escHtml(o)}</button>`;}).join("")}
   ${pick!=null?`<div style="font-weight:900;color:${pick===m.ans?"#2e7d32":"#c62828"}">${pick===m.ans?"✅ Correct now! Well done.":"❌ Not yet — see the correct answer below."}</div>`:""}
   <div class="row" style="margin-top:8px">
    <button class="chip mistake-show" data-mi="${i}">${show?"🙈 Hide Answer":"👀 Show Answer"}</button>
    
    <button class="chip mistake-learnt" data-mi="${i}">✅ I learnt this</button></div>
   ${(show||pick!=null)?`<div style="margin-top:8px;line-height:1.7">Correct answer: <b style="color:#2e7d32">${escHtml((m.opts||[])[m.ans]||"")}</b><br>💡 <b>Explanation:</b> ${escHtml(m.exp||"Revise this point once in Quick Revision.")}</div>`:""}
   </div>`;}).join("");});
 p.innerHTML=html;
 p.querySelectorAll(".mistake-opt").forEach(b=>b.onclick=()=>{_mistakePick[+b.dataset.mi]=+b.dataset.oi;render();});
 p.querySelectorAll(".mistake-show").forEach(b=>b.onclick=()=>{const i=+b.dataset.mi;_mistakeShow[i]=!_mistakeShow[i];render();});
 p.querySelectorAll(".mistake-learnt").forEach(b=>b.onclick=()=>{const i=+b.dataset.mi;
  const removed=S.mistakes.splice(i,1)[0];delete _mistakePick[i];delete _mistakeShow[i];save();render();
  toast("✅ Removed from Mistake Book — learnt!",()=>{S.mistakes.splice(i,0,removed);save();render();toast("↩️ Undo done — back in Mistake Book");});});
 }

/* Exam countdown */
function examDaysLeft(){if(!S.exam||!S.exam.date)return null;return daysBetween(todayStr(),S.exam.date);}
function examChipText(){const d=examDaysLeft();if(d==null)return "";
 const name=S.exam.name||"Exam";
 return d>0?`🎯 ${name}: ${d} day${d===1?"":"s"} left`:d===0?`🎯 ${name}: Today! All the best!`:`🎯 ${name}: date passed`;}
function updateExamChip(){const el=document.getElementById("hdrExam");if(!el)return;
 const t=S.user?examChipText():"";el.textContent=t;el.style.display=t?"":"none";}
function examCardHtml(){const d=examDaysLeft();
 return `<div class="card" style="border:2px solid #7c4dff!important">
 <b style="font-size:18px">🎯 Exam Countdown</b>
 ${d==null?`<div class="sub">Set your exam name and date. The header will show your days left every day.</div>`
  :`<div style="font-size:26px;font-weight:900;color:#7c4dff;margin:6px 0">${d>0?d+" days left":d===0?"Today! All the best! 🎉":"Date passed"}</div>
    <div class="sub">${escHtml(S.exam.name||"Exam")} • ${escHtml(S.exam.date)}</div>`}
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
 <input id="examName" placeholder="Exam name (example: UPSC Prelims)" value="${escHtml((S.exam&&S.exam.name)||"")}" style="flex:2;min-width:180px;padding:10px;border-radius:10px;border:1.5px solid #b39ddb">
 <input id="examDate" type="date" value="${escHtml((S.exam&&S.exam.date)||"")}" style="flex:1;min-width:150px;padding:10px;border-radius:10px;border:1.5px solid #b39ddb">
 <button class="btn" id="saveExam">Save</button>
 ${d!=null?'<button class="btn ghost" id="clearExam">Clear</button>':""}</div></div>`;}

/* Daily target */
function recordCaActivity(id){ensureState();if(!S.activity.caIds.includes(id))S.activity.caIds.push(id);}
function recordChapterActivity(key){ensureState();if(!S.activity.chapterIds.includes(key)){S.activity.chapterIds.push(key);save();checkDailyTargetAward();}}
function addQuizActivity(n){ensureState();S.activity.quizQ=(S.activity.quizQ||0)+(n||0);}
function dailyTargetItems(){ensureState();const a=S.activity,m=S.dailyTarget.manual||{};
 const dueTotal=S.dailyTarget.dueTotal||0;
 const items=[
  {key:"ca",label:"📰 Read 10 Daily Current Affairs points",cur:Math.min(a.caIds.length,10),total:10},
  {key:"chapter",label:"📖 Read 1 NCERT chapter",cur:Math.min(a.chapterIds.length,1),total:1},
  {key:"quiz",label:"🧠 Answer 10 quiz questions",cur:Math.min(a.quizQ||0,10),total:10},
  {key:"revise",label:"🔁 Revise due points ("+dueTotal+" due today)",cur:Math.min(a.revised||0,dueTotal),total:dueTotal}];
 items.forEach(it=>{it.auto=it.total===0||it.cur>=it.total;it.done=!!m[it.key]||it.auto;});
 return items;}
function checkDailyTargetAward(){ensureState();
 if(S.dailyTarget.xpAwarded)return false;
 if(!dailyTargetItems().every(i=>i.done))return false;
 S.dailyTarget.xpAwarded=true;S.bonusXp=(S.bonusXp||0)+50;save();
 toast("🏆 Daily Target complete! +50 XP");return true;}
function dailyTargetHtml(){const items=dailyTargetItems();const done=items.filter(i=>i.done).length;
 return `<div class="card" style="border:2px solid #00897b!important">
 <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px">
 <b style="font-size:18px">🎯 Today's Target — ${done}/${items.length}</b>
 <span class="chip">${S.dailyTarget.xpAwarded?"✅ +50 XP earned":"🏆 Finish all for +50 XP"}</span></div>
 <div class="sub">Ticks fill automatically from your activity. You can also tick manually.</div>
 ${items.map(it=>`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-top:1px dashed #b2dfdb">
  <span style="font-size:14px;${it.done?"font-weight:900;color:#00695c":""}">${it.done?"✅":"⬜"} ${it.label}</span>
  <span style="display:flex;gap:8px;align-items:center;flex:none"><b>${it.cur}/${it.total}</b>
  <button class="chip target-tick" data-target="${it.key}">${S.dailyTarget.manual[it.key]?"Untick":"Tick ✓"}</button></span></div>`).join("")}
 </div>`;}
function bindDashExtras(){
 bindRevised("#panel-dash");
 const or=$("openReviseDue");if(or)or.onclick=()=>{pushHist();const due=revisionDueRaw();
  if(due.length)S.reviseSubject=due[0].si;S.tab="revise";save();render();};
 document.querySelectorAll("#panel-dash .target-tick").forEach(b=>b.onclick=()=>{
  const k=b.dataset.target;S.dailyTarget.manual[k]=!S.dailyTarget.manual[k];
  save();checkDailyTargetAward();render();});
 const se=$("saveExam");if(se)se.onclick=()=>{const name=$("examName").value.trim(),date=$("examDate").value;
  if(!date){toast("⚠️ Please choose your exam date.");return;}
  S.exam={name:name||"My Exam",date};save();render();toast("🎯 Exam countdown saved!");};
 const ce=$("clearExam");if(ce)ce.onclick=()=>{S.exam={name:"",date:""};save();render();};
 checkDailyTargetAward();
}

/* ===== Header actions: search / bell / continue / target / share / help ===== */
/* DAILY_ARCHIVE dates look like "21 December 2026"; also accept ISO / "21 Dec 2026". */
function parseArchiveDate(str){
 if(!str)return null;
 const s=String(str).trim();
 let m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
 if(m)return new Date(+m[1],+m[2]-1,+m[3]);
 const months={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};
 m=s.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/)||s.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})/);
 if(m){
  const dayFirst=/^\d/.test(s);
  const day=+(dayFirst?m[1]:m[2]),mon=months[(dayFirst?m[2]:m[1]).slice(0,3).toLowerCase()],year=+m[3];
  if(mon!=null)return new Date(year,mon,day);
 }
 const d=new Date(s);return isNaN(d)?null:d;
}
function latestDailyCa(){
 const all=mergedDaily();if(!all.length)return null;
 let best=null;
 all.forEach((entry,index)=>{
  const d=parseArchiveDate(entry&&entry.date);
  const time=d?d.getTime():-Infinity;
  if(!best||time>best.time){
   const iso=d?todayStr(d):null;
   best={index,entry,time,iso,key:iso||String(entry.date||index),
    isToday:!!iso&&iso===todayStr()};
  }
 });
 if(best)best.isNew=S.seenDailyDate!==best.key;
 return best;
}
function bellState(){
 const dueList=(typeof revisionDueRaw==="function")?revisionDueRaw():[];
 const ca=latestDailyCa();
 return {dueList,due:dueList.length,ca,total:dueList.length+(ca&&ca.isNew?1:0)};
}
function rememberLastRead(cls,subject,title,chapter,chapterTitle){
 if(!title||!cls)return;
 ensureState();
 chapter=Math.max(0,parseInt(chapter,10)||0);
 const prev=S.lastRead;
 const same=prev&&prev.cls===cls&&prev.title===title&&prev.chapter===chapter;
 const next={cls,subject:subject||(same?prev.subject:"")||"",title,chapter,
  chapterTitle:chapterTitle||(same?prev.chapterTitle:null)||null};
 if(same&&prev.subject===next.subject&&prev.chapterTitle===next.chapterTitle)return;
 next.ts=Date.now();S.lastRead=next;save();updateHeaderActions();
}
function updateHeaderActions(){
 const cont=document.getElementById("hdrContinue");
 if(cont){
  const last=S.user?S.lastRead:null;
  cont.style.display=last?"":"none";
  if(last){
   const where=last.cls+" • "+last.title+" — Chapter "+(last.chapter+1)+
    (last.chapterTitle?": "+last.chapterTitle:"");
   cont.title="Continue Reading: "+where;
   cont.setAttribute("aria-label","Continue Reading: "+where);
   const label=cont.querySelector(".hdr-continue-label");
   if(label)label.textContent="Continue Ch "+(last.chapter+1);
  }
 }
 const pctEl=document.getElementById("hdrTargetPct"),targetBtn=document.getElementById("hdrTarget");
 if(pctEl&&targetBtn){
  let pct=0,done=0,total=0;
  if(S.user){const items=dailyTargetItems();total=items.length;
   done=items.filter(i=>i.done).length;pct=total?Math.round(done/total*100):0;}
  pctEl.textContent=pct+"%";
  targetBtn.title="Daily Target: "+done+"/"+total+" done ("+pct+"%) — open Dashboard";
  targetBtn.setAttribute("aria-label",targetBtn.title);
 }
 const bell=document.getElementById("hdrBell"),badge=document.getElementById("hdrBellBadge");
 if(bell&&badge){
  const st=S.user?bellState():{due:0,ca:null,total:0};
  badge.style.display=st.total?"inline-flex":"none";
  badge.textContent=st.total>99?"99+":String(st.total);
  const bits=[];
  if(st.due)bits.push(st.due+" revision point"+(st.due===1?"":"s")+" due");
  if(st.ca&&st.ca.isNew)bits.push("new Daily Current Affairs");
  bell.title=bits.length?"Notifications: "+bits.join(" + "):"Notifications — all caught up";
  bell.setAttribute("aria-label",bell.title);
 }
}
function positionHeaderPop(pop,btn){
 if(!pop||!btn||pop.style.display==="none")return;
 const r=btn.getBoundingClientRect();
 const w=Math.min(340,window.innerWidth-20);
 pop.style.width=w+"px";
 pop.style.left=Math.max(10,Math.min(r.right-w,window.innerWidth-w-10))+"px";
 pop.style.top=(r.bottom+10)+"px";
}
function closeHeaderPops(exceptId){
 [["bellPop","hdrBell"],["sharePop","hdrShare"]].forEach(([popId,btnId])=>{
  if(popId===exceptId)return;
  const pop=document.getElementById(popId),btn=document.getElementById(btnId);
  if(pop)pop.style.display="none";
  if(btn)btn.setAttribute("aria-expanded","false");
 });
}
function closeHelp(){
 const ov=document.getElementById("helpOverlay"),btn=document.getElementById("hdrHelp");
 if(ov)ov.style.display="none";
 if(btn)btn.setAttribute("aria-expanded","false");
}
function closeHeaderUi(){closeHeaderPops();closeHelp();}
function headerGoTab(tab,mutate){
 closeHeaderUi();closeProfilePop();
 const cal=document.getElementById("calPop");if(cal)cal.style.display="none";
 if(S.tab!==tab)pushHist();
 if(mutate)mutate();
 S.tab=tab;save();render();window.scrollTo({top:0,behavior:"smooth"});
}
function openBellPop(){
 const pop=document.getElementById("bellPop"),btn=document.getElementById("hdrBell");
 if(!pop||!btn||!S.user)return;
 if(pop.style.display!=="none"){closeHeaderPops();return;}
 closeHeaderPops("bellPop");closeHelp();closeProfilePop();
 const cal=document.getElementById("calPop");if(cal)cal.style.display="none";
 const st=bellState(),ca=st.ca,wasNew=!!(ca&&ca.isNew);
 const caTitle=ca?(ca.isToday?"Today's Daily Current Affairs":"Latest Daily Current Affairs"):"Daily Current Affairs";
 pop.innerHTML=`<h3>🔔 Notifications</h3>
  <button class="hdr-pop-item" id="bellRevise" type="button">
   <span class="hdr-pop-icon">🔁</span>
   <span><b>${st.due?st.due+" revision point"+(st.due===1?"":"s")+" due today":"No revision due today 🎉"}</b>
   <small>${st.due?"Tap to open Quick Revision and revise them.":"You are all caught up. Highlight new points to revise later."}</small></span>
  </button>
  ${ca?`<button class="hdr-pop-item" id="bellCa" type="button">
   <span class="hdr-pop-icon">📰</span>
   <span><b>${caTitle}${wasNew?'<span class="hdr-new">NEW</span>':""}</b>
   <small>${escHtml(ca.entry.label||"Daily Current Affairs")} • ${escHtml(ca.entry.date||"")} • ${(ca.entry.points||[]).length} points. Tap to open Read Today.</small></span>
  </button>`:`<div class="hdr-pop-empty">📰 No Daily Current Affairs added yet.</div>`}`;
 pop.style.display="block";btn.setAttribute("aria-expanded","true");
 positionHeaderPop(pop,btn);
 /* Opening the bell marks the daily CA as seen (per user, in S) —
    the revision-due count is NOT cleared; only revising clears it. */
 if(ca&&wasNew){S.seenDailyDate=ca.key;save();updateHeaderActions();}
 const rev=document.getElementById("bellRevise");
 if(rev)rev.onclick=()=>headerGoTab("revise",()=>{
  if(st.dueList.length)S.reviseSubject=st.dueList[0].si;});
 const caBtn=document.getElementById("bellCa");
 if(caBtn&&ca)caBtn.onclick=()=>headerGoTab("read",()=>{S.dailyDate=ca.index;});
}
function shareData(){
 return {title:"ConceptBook — Understand First. Memorise Easy.",
  text:"📚 ConceptBook: NCERT chapters in easy English, colour mind maps, highlighter, My Book, quiz and daily current affairs. Free to learn!",
  url:window.location.href.split("#")[0]};
}
function copyShareLink(){
 const url=shareData().url;
 const done=()=>toast("🔗 Link copied! Share it with your friends.");
 const fallback=()=>{const ta=document.createElement("textarea");ta.value=url;
  ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);
  ta.select();try{document.execCommand("copy");done();}
  catch(e){toast("⚠️ Copy failed — copy the link from the address bar.");}
  ta.remove();};
 if(navigator.clipboard&&navigator.clipboard.writeText)
  navigator.clipboard.writeText(url).then(done).catch(fallback);
 else fallback();
}
function openShareFallback(){
 const pop=document.getElementById("sharePop"),btn=document.getElementById("hdrShare");
 if(!pop||!btn)return;
 closeHeaderPops("sharePop");closeHelp();closeProfilePop();
 const cal=document.getElementById("calPop");if(cal)cal.style.display="none";
 const d=shareData();
 const wa="https://wa.me/?text="+encodeURIComponent(d.text+"\n"+d.url);
 pop.innerHTML=`<h3>📤 Share ConceptBook</h3>
  <a class="hdr-pop-item" id="shareWhatsApp" href="${wa}" target="_blank" rel="noopener">
   <span class="hdr-pop-icon">💬</span>
   <span><b>Share on WhatsApp</b><small>Send ConceptBook to your friends and study group.</small></span></a>
  <button class="hdr-pop-item" id="shareCopy" type="button">
   <span class="hdr-pop-icon">🔗</span>
   <span><b>Copy Link</b><small>Copy the site link and paste it anywhere.</small></span></button>`;
 pop.style.display="block";btn.setAttribute("aria-expanded","true");
 positionHeaderPop(pop,btn);
 const waEl=document.getElementById("shareWhatsApp");
 if(waEl)waEl.onclick=()=>closeHeaderPops();
 const cp=document.getElementById("shareCopy");
 if(cp)cp.onclick=()=>{closeHeaderPops();copyShareLink();};
}
function onShareClick(){
 const pop=document.getElementById("sharePop");
 if(pop&&pop.style.display!=="none"){closeHeaderPops();return;}
 if(navigator.share){
  closeHeaderUi();
  navigator.share(shareData()).catch(err=>{
   if(err&&err.name==="AbortError")return; /* user cancelled the share sheet */
   openShareFallback();
  });
 }else openShareFallback();
}
function openHelp(){
 const ov=document.getElementById("helpOverlay"),btn=document.getElementById("hdrHelp");
 if(!ov)return;
 closeHeaderPops();closeProfilePop();
 const cal=document.getElementById("calPop");if(cal)cal.style.display="none";
 ov.style.display="flex";
 if(btn)btn.setAttribute("aria-expanded","true");
 const closeBtn=document.getElementById("helpClose");if(closeBtn)closeBtn.focus();
}
(function bindHeaderActions(){
 const search=document.getElementById("hdrSearch"),bell=document.getElementById("hdrBell"),
  share=document.getElementById("hdrShare"),help=document.getElementById("hdrHelp"),
  cont=document.getElementById("hdrContinue"),target=document.getElementById("hdrTarget");
 if(search)search.onclick=()=>{
  headerGoTab("search");
  const box=document.getElementById("searchBox");
  if(box){box.focus();if(box.select)box.select();}
 };
 if(bell)bell.onclick=e=>{e.stopPropagation();openBellPop();};
 if(share)share.onclick=e=>{e.stopPropagation();onShareClick();};
 if(help)help.onclick=()=>openHelp();
 if(target)target.onclick=()=>headerGoTab("dash");
 if(cont)cont.onclick=()=>{
  const last=S.lastRead;if(!last)return;
  closeHeaderUi();closeProfilePop();
  pushHist();
  S.cls=last.cls;S.book={cls:last.cls,subject:last.subject||"",title:last.title};
  S.chapter=last.chapter||0;S.bookChapter=S.chapter;S.tab="ncert";
  save();render();
  setTimeout(()=>{const d=document.getElementById("bookDetail");
   if(d)d.scrollIntoView({behavior:"smooth"});
   else window.scrollTo({top:0,behavior:"smooth"});},60);
 };
 const helpClose=document.getElementById("helpClose"),helpDone=document.getElementById("helpDone"),
  overlay=document.getElementById("helpOverlay");
 const shutHelp=()=>{closeHelp();if(help)help.focus();};
 if(helpClose)helpClose.onclick=shutHelp;
 if(helpDone)helpDone.onclick=shutHelp;
 if(overlay)overlay.addEventListener("click",e=>{if(e.target===overlay)shutHelp();});
 document.addEventListener("click",e=>{
  [["bellPop","hdrBell"],["sharePop","hdrShare"]].forEach(([popId,btnId])=>{
   const pop=document.getElementById(popId),btn=document.getElementById(btnId);
   if(!pop||pop.style.display==="none")return;
   if(pop.contains(e.target)||(btn&&btn.contains(e.target)))return;
   pop.style.display="none";if(btn)btn.setAttribute("aria-expanded","false");
  });
 });
 document.addEventListener("keydown",e=>{
  if(e.key!=="Escape")return;
  const helpWasOpen=!!(overlay&&overlay.style.display!=="none");
  const wasOpen=helpWasOpen||
   ["bellPop","sharePop"].some(id=>{const p=document.getElementById(id);
    return p&&p.style.display!=="none";});
  if(wasOpen){closeHeaderUi();if(helpWasOpen&&help)help.focus();}
 });
 const reposition=()=>{
  positionHeaderPop(document.getElementById("bellPop"),bell);
  positionHeaderPop(document.getElementById("sharePop"),share);
 };
 window.addEventListener("resize",reposition);
 window.addEventListener("scroll",reposition,true);
 updateHeaderActions();
})();

/* Font size + dark mode */
function applyPrefs(){document.body.classList.toggle("dark",!!S.dark);
 const main=document.querySelector("main");if(main)main.style.zoom=S.fontScale||1;
 const b=document.getElementById("darkToggle");if(b)b.textContent=S.dark?"☀️ Light":"🌙 Dark";}
function savePrefs(){try{localStorage.setItem("dailyca_prefs",JSON.stringify({fontScale:S.fontScale||1,dark:!!S.dark}));}catch(e){}
 if(S.user)save();applyPrefs();}

/* ===== end extras ===== */

function pointCard(p){const on=marksList(p.si).includes(p.id)||((S.selMarks&&S.selMarks[p.si])||[]).some(m=>m.id===p.id);
 let txt=escHtml(p.text);
 ((S.selMarks&&S.selMarks[p.si])||[]).filter(m=>m.id===p.id).forEach(m=>{
  const e=escHtml(m.text); if(txt.includes(e))txt=txt.replace(e,'<span class="sel-hl">'+e+'</span>');});
 return `<div class="read-point ${on?'on':''}" data-id="${p.id}" data-si="${p.si}"><div class="mark"></div>
 <div class="cat" style="background:${p.color}">${p.cat}</div><br><span>${txt}</span>
 <span class="trick">💡 Trick: ${p.trick}</span><br>${p.id.startsWith("book-")?"":`<button class="chip note-toggle ${on?'on':''}" data-note="${p.id}" data-nsi="${p.si}" style="margin-top:8px;margin-right:8px">${on?"✅ In My Book — tap to remove":"📕 Add to My Book"}</button>`}<button class="chip doubt-btn" data-doubt="${p.id}" data-dsi="${p.si}" style="margin-top:8px">${(S.doubts&&S.doubts[p.si]&&S.doubts[p.si].includes(p.id))?"🔖 Doubt saved":"🔖 Mark Doubt"}</button></div>`;}
function toggleNote(id,si){
 if(id.startsWith("book-"))return;
 ensureState();
 S.marks[si]=S.marks[si]||[];S.selMarks=S.selMarks||{};S.selMarks[si]=S.selMarks[si]||[];
 const hadMark=S.marks[si].includes(id);
 const hadSel=S.selMarks[si].filter(m=>m.id===id);
 const key=revKey(si,id),prevDate=S.markDates[key]?JSON.parse(JSON.stringify(S.markDates[key])):null;
 const prevSelDates=hadSel.map(m=>{const k=selRevKey(si,m);return [k,S.markDates[k]?JSON.parse(JSON.stringify(S.markDates[k])):null];});
 S.read[si]=S.read[si]||[];if(!S.read[si].includes(id))S.read[si].push(id);
 if(hadMark||hadSel.length){
  S.marks[si]=S.marks[si].filter(x=>x!==id);
  S.selMarks[si]=S.selMarks[si].filter(m=>m.id!==id);
  delete S.markDates[key];prevSelDates.forEach(([k])=>delete S.markDates[k]);
  save();render();
  toast("🗑️ Removed from My Book → "+SUBJECTS[si].name+" book",()=>{
   if(hadMark&&!S.marks[si].includes(id))S.marks[si].push(id);
   hadSel.forEach(m=>{if(!S.selMarks[si].some(x=>x.id===m.id&&x.text===m.text))S.selMarks[si].push(m);});
   if(prevDate)S.markDates[key]=prevDate;
   prevSelDates.forEach(([k,v])=>{if(v)S.markDates[k]=v;});
   save();render();toast("↩️ Undo done — back in My Book");});
 }else{
  S.marks[si].push(id);markAdded(key);
  if(String(id).startsWith("daily-"))recordCaActivity(id);
  save();render();
  toast("✅ Added to My Book → "+SUBJECTS[si].name+" book",()=>{
   S.marks[si]=S.marks[si].filter(x=>x!==id);delete S.markDates[key];save();render();
   toast("↩️ Undo done — removed from My Book");});
 }
}
function bindPoints(scope){
 document.querySelectorAll(scope+" .doubt-btn").forEach(b=>b.onclick=e=>{e.stopPropagation();const si=b.dataset.dsi,id=b.dataset.doubt;S.doubts=S.doubts||{};S.doubts[si]=S.doubts[si]||[];const k=S.doubts[si].indexOf(id);if(k>-1)S.doubts[si].splice(k,1);else S.doubts[si].push(id);save();render();
  toast(k>-1?"🔖 Doubt removed":"🔖 Doubt saved",()=>{S.doubts[si]=S.doubts[si]||[];const j=S.doubts[si].indexOf(id);if(k>-1){if(j<0)S.doubts[si].push(id);}else if(j>-1)S.doubts[si].splice(j,1);save();render();});});
 document.querySelectorAll(scope+" .note-toggle").forEach(b=>b.onclick=e=>{e.stopPropagation();toggleNote(b.dataset.note,b.dataset.nsi);});
 document.querySelectorAll(scope+" .read-point").forEach(el=>{el.onclick=e=>{
  if(e.target.closest("button")||e.target.closest("a"))return;
  const selTxt=(window.getSelection?window.getSelection().toString().trim():"");
  if(selTxt.length>=3)return; /* text selection highlight handles this */
  toggleNote(el.dataset.id,el.dataset.si);};});
}
function chips(active,attr,items){return items.map((s,i)=>`<button class="chip ${i===active?'active':''}" data-${attr}="${i}">${s.icon?s.icon+" ":""}${s.name||s}</button>`).join("");}
function renderMenu(){const items=isAdmin()?MENU.concat([["admin","👑","Admin"]]):MENU;$("sideMenu").innerHTML=items.map(m=>`<button class="menu-item ${S.tab===m[0]?'active':''}" data-tab="${m[0]}"><span>${m[1]}</span><span class="menu-label">${m[2]}</span></button>`).join("");
 document.querySelectorAll(".menu-item").forEach(b=>b.onclick=()=>{if(S.tab!==b.dataset.tab)pushHist();S.tab=b.dataset.tab;if(S.tab==="quiz"){S.quizStarted=false;S.quizDone=false;}save();render();window.scrollTo({top:0,behavior:"smooth"});});}
function streakInfo(){S.visitDays=S.visitDays||[];const today=new Date().toDateString();
 if(!S.visitDays.includes(today))S.visitDays.push(today);
 let streak=0;const d=new Date();
 while(S.visitDays.includes(d.toDateString())){streak++;d.setDate(d.getDate()-1);}
 return streak;}

/* ===== View history: Back button everywhere ===== */
const HIST_FIELDS=["tab","subject","course","cls","book","chapter","bookChapter","dailyDate","quizSubject","quizStarted","quizDone","qi","answers","bookSubject","bookPage","reviseSubject","pyqSubject"];
function snapshotView(){const o={};HIST_FIELDS.forEach(k=>o[k]=S[k]==null?S[k]:JSON.parse(JSON.stringify(S[k])));
 Object.keys(S).filter(k=>/State$/.test(k)).forEach(k=>o[k]=JSON.parse(JSON.stringify(S[k])));return o;}
function pushHist(){S.viewHist=S.viewHist||[];const snap=snapshotView();
 if(JSON.stringify(S.viewHist[S.viewHist.length-1])!==JSON.stringify(snap))S.viewHist.push(snap);
 if(S.viewHist.length>30)S.viewHist=S.viewHist.slice(-30);}
function goBack(){
 S.viewHist=S.viewHist||[];
 const prev=S.viewHist.pop();
 if(prev){Object.keys(prev).forEach(k=>S[k]=prev[k]);}
 else if(S.book){S.book=null;}
 else if(S.dailyDate!=null&&S.tab==="read"){S.dailyDate=null;}
 else{S.tab="dash";}
 clearInterval(window._qt);save();render();window.scrollTo({top:0,behavior:"smooth"});
}
function addBackBar(panel){
 if(!panel||S.tab==="dash")return;
 const bar=document.createElement("div");bar.className="back-bar";
 bar.innerHTML=`<button class="btn ghost back-btn" type="button">← Back</button>`;
 panel.prepend(bar);
 bar.querySelector(".back-btn").onclick=goBack;
}
function render(){ensureState();applyPrefs();updateExamChip();updateHeaderActions();
 $("loginScreen").classList.toggle("active",!S.user);
 $("appScreen").classList.toggle("active",!!S.user);
 if(!S.user){closeProfilePop();closeHeaderUi();return;}
 if(S.tab==="profile")S.tab="dash"; /* Profile is a header dropdown now */
 if(S.tab==="admin"&&!isAdmin())S.tab="dash";
 renderAnnouncement();
 renderMenu();
 const chip=$("userChip");chip.classList.add("user-chip");chip.title="Your profile";
 chip.setAttribute("role","button");chip.setAttribute("tabindex","0");
 chip.setAttribute("aria-haspopup","true");
 chip.innerHTML=avatarHtml(S.photo,S.user,26)+`<span>${escHtml(S.user)}</span><span class="chip-caret">▾</span>`;
 chip.onclick=e=>{e.stopPropagation();closeHeaderUi();toggleProfilePop();};
 chip.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleProfilePop();}};
 syncProfilePop();
 $("xp").textContent=xp();
 document.querySelectorAll(".panel").forEach(p=>p.classList.remove("active"));
 let panel=$("panel-"+S.tab);
 if(!panel){panel=document.createElement("section");panel.id="panel-"+S.tab;panel.className="panel";$("main").appendChild(panel);}
 panel.classList.remove("active"); void panel.offsetWidth; panel.classList.add("active");
 const renderer={dash:renderDash,read:renderRead,subjects:renderSubjects,ncert:renderNcert,courses:renderCourses,book:renderBook,
   quiz:renderQuiz,revise:renderRevise,mistakes:renderMistakes,search:renderSearch,achieve:renderAchieve,leader:renderLeader,doubts:renderDoubts,pyq:renderPyq,mock:renderMock,monthly:renderMonthly,profile:renderProfile,admin:renderAdmin}[S.tab];
 try{if(renderer)renderer();else panel.innerHTML=`<div class="card">⚠️ This page is not available. Please go back to Dashboard.</div>`;}
 catch(e){console.error("Render failed for tab",S.tab,e);
  panel.innerHTML=`<div class="card"><h3 style="margin-top:0">⚠️ Something went wrong loading this page</h3>
   <div class="sub">Your progress is safe. Please try again, or go back to Dashboard.</div>
   <button class="gold-btn" id="renderRetry">🔄 TRY AGAIN</button></div>`;
  const rb=$("renderRetry");if(rb)rb.onclick=()=>render();}
 addBackBar(panel);
 updateHeaderActions(); /* panel render may have changed target / last-read */
}

function dayOfYear(){const n=new Date();return Math.floor((n-new Date(n.getFullYear(),0,0))/864e5);}
const FOUNDER_DEFAULT={name:"Koulutlaiah Jakkala",title:"Founder • Java Full Stack Developer • Student",
 quote:"I am a student too. That is why ConceptBook explains every concept in easy English — understand first, memorise easy. Every student should learn without fear.",
 location:"Bengaluru, India",skills:"Java • Spring Boot • React",photo:"https://koulutla.github.io/daily-ca/founder.jpg"};
function founderHtml(){
 const f=Object.assign({},FOUNDER_DEFAULT,window.CLOUD_FOUNDER||{});
 const initials=f.name.split(" ").map(x=>x[0]).slice(0,2).join("");
 return `<div class="card" style="position:relative;overflow:hidden;text-align:center;background:linear-gradient(145deg,#fff8e1,#fff);border:2px solid #ffb300">
 ${f.photo?`<div style="position:absolute;inset:0;background:url('${f.photo}') center ${f.bgPos||18}%/cover;opacity:${f.bgOpacity||0.28}"></div>`:""}
 <div style="position:relative">
 ${f.photo?`<img src="${f.photo}" alt="${escHtml(f.name)}" style="width:92px;height:92px;border-radius:50%;object-fit:cover;border:4px solid #fff;box-shadow:0 8px 24px rgba(0,0,0,.2)">`
 :`<div style="width:92px;height:92px;border-radius:50%;background:linear-gradient(145deg,#ffb300,#7c3aed);color:#fff;font-size:36px;font-weight:900;display:flex;align-items:center;justify-content:center;margin:auto;border:4px solid #fff">${initials}</div>`}
 <div style="font-size:22px;font-weight:900;margin-top:10px">👑 ${escHtml(f.name)}</div>
 <div class="sub" style="font-weight:800">${escHtml(f.title)}</div>
 <div style="font-style:italic;line-height:1.7;margin:10px 4px">“${escHtml(f.quote)}”</div>
 <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
 <span style="background:#fff;border:2px solid #ffb300;border-radius:999px;padding:5px 12px;font-weight:800;font-size:12px">📍 ${escHtml(f.location)}</span>
 <span style="background:#fff;border:2px solid #00897b;border-radius:999px;padding:5px 12px;font-weight:800;font-size:12px">💻 ${escHtml(f.skills)}</span>
 <span style="background:#fff;border:2px solid #7c3aed;border-radius:999px;padding:5px 12px;font-weight:800;font-size:12px">📚 60 Books • 546 Chapters</span></div>
 </div></div>`;}
function paintFounder(){const el=$("founderCard");if(el)el.innerHTML=founderHtml();}
document.addEventListener("DOMContentLoaded",paintFounder);
function dailyCardsHtml(){
 const doy=dayOfYear();
 let q=(typeof DAILY_QUOTES!=="undefined"&&DAILY_QUOTES.length)?DAILY_QUOTES[doy%DAILY_QUOTES.length]:null;
 let w=(typeof DAILY_WORDS!=="undefined"&&DAILY_WORDS.length)?DAILY_WORDS[(doy+30)%DAILY_WORDS.length]:null;
 if(window.CLOUD_EXTRA&&window.CLOUD_EXTRA.date===todayStr()){
  if(window.CLOUD_EXTRA.quote)q=[window.CLOUD_EXTRA.quote,window.CLOUD_EXTRA.quoteBy||"ConceptBook"];
  if(window.CLOUD_EXTRA.word)w=[window.CLOUD_EXTRA.word,window.CLOUD_EXTRA.pron||"",window.CLOUD_EXTRA.pos||"",window.CLOUD_EXTRA.meaning||"",window.CLOUD_EXTRA.example||"",window.CLOUD_EXTRA.trick||""];}
 if(!q&&!w)return "";
 return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin:14px 0">
 ${q?`<div class="card" style="margin:0;background:linear-gradient(145deg,#fff8e1,#fff)!important;border:2px solid #ffb300!important">
  <div style="font-size:12px;font-weight:900;letter-spacing:1px;color:#e65100">🌅 DAILY MOTIVATION</div>
  <div style="font-size:17px;font-weight:800;line-height:1.6;margin:8px 0">“${q[0]}”</div>
  <div class="sub">— ${q[1]}</div></div>`:""}
 ${w?`<div class="card" style="margin:0;background:linear-gradient(145deg,#e0f2f1,#fff)!important;color:#3e2723;border:2px solid #00897b!important">
  <div style="font-size:12px;font-weight:900;letter-spacing:1px;color:#00695c">📖 ENGLISH WORD OF THE DAY</div>
  <div style="font-size:22px;font-weight:900;margin:6px 0 0">${w[0]} <span style="font-size:13px;font-weight:700;color:#00695c">/${w[1]}/</span> <span style="font-size:12px;font-style:italic" class="sub">${w[2]}</span></div>
  <div style="font-size:14px;line-height:1.7"><b>Meaning:</b> ${w[3]}<br><b>Example:</b> <i>${w[4]}</i><br><b>🧠 Trick:</b> ${w[5]}</div></div>`:""}
 </div>`;
}
function renderDash(){
 const readN=Object.values(S.read).reduce((a,b)=>a+b.length,0);
 const markN=Object.values(S.marks).reduce((a,b)=>a+b.length,0);
 $("panel-dash").innerHTML=`<h2>Welcome, ${S.user}! 👋</h2><div class="card" style="display:flex;justify-content:space-between;align-items:center"><div><b style="font-size:20px">🔥 ${streakInfo()} Day Streak</b><div class="sub">Come every day to keep your streak alive!</div></div><div style="font-size:34px">🔥</div></div>
 ${founderHtml()}
 ${dailyCardsHtml()}
 ${revisionCardHtml()}
 ${dailyTargetHtml()}
 ${examCardHtml()}
 <div class="sub">One subject at a time. One colour per subject. Your brain will remember.</div>
 <div class="card"><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800">
 <span>Overall Progress</span><span>${overall()}%</span></div>
 <div class="prog-track"><div class="prog-fill" style="width:${overall()}%;background:linear-gradient(90deg,#ffd700,#ff8c00)"></div></div>
 <div class="stats" style="margin:16px 0 0">
 <div class="stat"><b>${readN}</b><span>Points Read</span></div>
 <div class="stat"><b>${markN}</b><span>Highlights</span></div>
 <div class="stat"><b>${S.quizCorrect}</b><span>Quiz Correct</span></div></div></div>
 <div class="card"><h2>💡 Study Suggestions</h2>
 <div class="sub">Notes are <b>yours</b> — prepare them in your own words. We only suggest how:</div>
 <div style="line-height:2;font-size:14px">🖍️ Highlight only the points <b>you</b> feel are important<br>
 ✍️ Write each point in your own simple words in your notebook<br>
 🧠 Draw a small mind map for every chapter you finish<br>
 ⚡ Revise your My Book points every Sunday<br>
 ✏️ Take one timed quiz daily — speed also matters in exams</div></div>
 <h2 style="font-size:17px">📊 Subject Progress — Each Subject, Its Own Colour</h2>
 ${SUBJECTS.map((s,i)=>`<div class="prog-row"><span class="name">${s.icon} ${s.name}</span>
 <div class="prog-track"><div class="prog-fill" style="width:${subjectProgress(i)}%;background:linear-gradient(90deg,${s.color},${s.color2})"></div></div>
 <span class="pct">${subjectProgress(i)}%</span></div>`).join("")}`;
 bindDashExtras();
}
function renderRead(){
 if(S.dailyDate===undefined||S.dailyDate===null){
  $("panel-read").innerHTML=`<h2>📖 Daily Current Affairs</h2>
  <div class="sub">Choose a date. Click a date to open that day's points.</div>
  ${mergedDaily().map((d,i)=>`<div class="card date-card" data-i="${i}" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center">
   <span>📰 <b>${d.label}</b><br><small>${d.date} • ${d.points.length} points</small></span><span style="font-size:22px">›</span></div>`).join("")}`;
  document.querySelectorAll("#panel-read .date-card").forEach(c=>c.onclick=()=>{pushHist();S.dailyDate=+c.dataset.i;save();render();});
  return;
 }
 const d=mergedDaily()[S.dailyDate]||mergedDaily()[0];
 const pts=d.points.map((p,j)=>({id:"daily-"+(d.iso||S.dailyDate)+"-"+j,si:p[0],cat:p[1],
   color:SUBJECTS[p[0]].color,text:p[2],trick:p[3]}));
 $("panel-read").innerHTML=`<button class="chip" id="backDates">← All Dates</button>
 <h2 style="margin-top:10px">📰 ${d.label}</h2>
 <div class="sub">📅 <b>${d.date}</b> — select/highlight a point and it is added to your My Book automatically.</div>
 ${pts.map(pointCard).join("")}`;
 $("backDates").onclick=()=>{S.dailyDate=null;save();render();};
 bindPoints("#panel-read");
}
function renderSubjects(){
 const s=SUBJECTS[S.subject];
 const topics=(window.CLOUD_TOPICS&&window.CLOUD_TOPICS[s.name])||((typeof SUBJECT_TOPICS!=="undefined"&&SUBJECT_TOPICS[s.name])||[]);
 $("panel-subjects").innerHTML=`<h2>🗂️ UPSC Subjects</h2>
 <div class="sub">Each subject is separate, with its own colour. Tap one subject to open only its mind map and points.</div>
 <div class="grid">${SUBJECTS.map((x,i)=>`<div class="cat-card" data-i="${i}" style="background:linear-gradient(145deg,${x.color},${x.color2});${i===S.subject?'outline:3px solid #ffd700':''}">${x.icon}<br>${x.name}<small>${subjectProgress(i)}% done</small></div>`).join("")}</div>
 ${mindMapHtml(subjectTree(s),"subj-"+S.subject,s.name+" Mind Map")}
 <h2 style="font-size:16px;margin:20px 0 6px">📚 ${s.name} — Basic to Advanced (${topics.length} topics)</h2>
 <div class="sub">Start from Topic 1. Each topic opens with easy points, tricks and student doubts.</div>
 ${topics.map((t,ti)=>`<div class="card" style="border-left:6px solid ${s.color}">
  <div class="topic-head" data-ti="${ti}" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center">
   <b>Topic ${ti+1}: ${escHtml(t.title)}</b><span class="sub">${escHtml(t.level||"")} ▾</span></div>
  <div class="topic-body" id="topic-${ti}" style="display:${ti===0?"block":"none"};margin-top:10px">
  ${(t.points||[]).map((pt,j)=>pointCard({id:S.subject+"-t"+ti+"-"+j,si:S.subject,cat:s.name.toUpperCase(),color:s.color,text:pt[0],trick:pt[1]})).join("")}
  ${(t.doubts&&t.doubts.length)?`<h3>❓ Student Doubts</h3>`+t.doubts.map(d=>`<div style="margin:8px 0;line-height:1.7"><b>Q: ${escHtml(d[0])}</b><br>A: ${escHtml(d[1])}</div>`).join(""):""}
  </div></div>`).join("")}`;
 document.querySelectorAll("#panel-subjects .cat-card").forEach(c=>c.onclick=()=>{pushHist();S.subject=+c.dataset.i;save();render();});
 bindMM("#panel-subjects");bindPoints("#panel-subjects");
 document.querySelectorAll("#panel-subjects .topic-head").forEach(h=>h.onclick=()=>{const b=$("topic-"+h.dataset.ti);if(b)b.style.display=b.style.display==="none"?"block":"none";});
}
const BOOK_CODES={
"History Class 11":"kehs1","Physical Geography (XI)":"kegy2","India Physical Environment (XI)":"kegy1",
"Practical Work in Geography Part 1":"kegy3","Indian Constitution at Work (Part 1)":"keps2",
"Political Theory (Part 2)":"keps1","Economics Class 11":"keec1","Heritage Crafts Class 11":"kefa1",
"Biology Class 11":"kebo1","Chemistry Part 1 + Part 2":"kech1","Physics Part 1 + Part 2":"keph1",
"Sociology Part 1 + Part 2":"kesy1","History Part 1":"lehs1","History Part 2":"lehs2","History Part 3":"lehs3",
"Human Geography (XII)":"legy1","India People & Economy (XII)":"legy2","Practical Work in Geography Part 2":"legy3",
"Political Science Part 1 (XII)":"leps1","Political Science Part 2 (XII)":"leps2","Economics Part 1 + Part 2":"leec1",
"Heritage Craft (XII)":"lefa1","Introduction to Indian Art":"lefa1","Biology Class 12":"lebo1"};
function bookLink(title){const c=BOOK_CODES[title];
 return c?`https://ncert.nic.in/textbook.php?${c}=0-20`:"https://ncert.nic.in/textbook.php";}

/* ===== Per-book content loader (content/<id>.js, loaded on demand) ===== */
const CONTENT_V=2;
window.BOOK_CONTENT=window.BOOK_CONTENT||{};
const _bookPromises={};
const PREFIX_BOOK={polity:"c11-polity-1",hist11:"c11-history"};
function bookMeta(cls,title){return (typeof BOOK_INDEX!=="undefined"&&BOOK_INDEX[cls+"|"+title])||null;}
function editionLabel(m){return m&&m.edition==="new"?"✨ New Current Books":"🏛️ UPSC Foundation";}
function loadBook(id){
 if(window.BOOK_CONTENT[id])return Promise.resolve(window.BOOK_CONTENT[id]);
 if(_bookPromises[id])return _bookPromises[id];
 _bookPromises[id]=new Promise((res,rej)=>{
  const sc=document.createElement("script");
  sc.src="content/"+id+".js?v="+CONTENT_V;
  sc.onload=()=>window.BOOK_CONTENT[id]?res(window.BOOK_CONTENT[id]):rej(new Error("empty book file"));
  sc.onerror=()=>{delete _bookPromises[id];rej(new Error("book file missing"));};
  document.head.appendChild(sc);});
 return _bookPromises[id];
}
function metaByPrefix(prefix){
 const id=PREFIX_BOOK[prefix]||prefix;
 const hit=Object.entries(typeof BOOK_INDEX!=="undefined"?BOOK_INDEX:{}).find(([,m])=>m.id===id);
 return hit?hit[1]:null;
}
function parseBookPointId(id){
 const m=String(id).match(/^(.+)-(\d+)-(\d+)$/);if(!m)return null;
 return {prefix:m[1],ci:+m[2],pj:+m[3]};
}
function resolveBookPoint(id,si){
 const pp=parseBookPointId(id);if(!pp)return null;
 const meta=metaByPrefix(pp.prefix);if(!meta)return null;
 const book=window.BOOK_CONTENT[meta.id];if(!book)return null;
 const ch=book.chapters[pp.ci];if(!ch||!ch.points[pp.pj])return null;
 const pt=ch.points[pp.pj];
 return {id,si:si==null?book.si:si,cat:book.cat+" CH "+(pp.ci+1),color:book.color,text:pt[0],trick:pt[1]};
}
function ensureBooksForIds(ids){
 const need=new Set();
 (ids||[]).forEach(id=>{const pp=parseBookPointId(id);if(!pp)return;
  const meta=metaByPrefix(pp.prefix);
  if(meta&&meta.ready&&!window.BOOK_CONTENT[meta.id])need.add(meta.id);});
 if(need.size)Promise.all([...need].map(id=>loadBook(id).catch(()=>null)))
  .then(()=>{if(S.user)render();});
}
function topicTitle(t){const m=t.split(/[=—:,.]/)[0].trim();return m.length>42?m.slice(0,42)+"…":m;}
function treeHtml(chapters,curCh,color,icon,prefix){
 return `<div class="row" style="margin:8px 0"><button class="btn ghost" id="navBack">← Back</button><button class="btn ghost" id="navFwd">Forward →</button><b style="font-size:13px">📑 Contents — chapter click, topic click</b></div>`
 +chapters.map((c,i)=>`<div class="tree-ch" data-tch="${i}" style="font-weight:900;padding:9px 12px;background:#fff;border:1.5px solid ${color};border-radius:11px;margin:6px 0;cursor:pointer">${i===curCh?'▾':'▸'} ${icon} ${c.title}</div>`
 +(i===curCh?c.points.map((pt,j)=>`<div class="tree-tp" data-ttp="${prefix}-${i}-${j}" style="margin:4px 0 4px 24px;padding:8px 12px;background:#fff8ec;border-left:3px solid ${color};border-radius:8px;cursor:pointer;font-size:13.5px">🌿 ${topicTitle(pt[0])}</div>`).join(""):"")).join("")
 +`<div id="topicInfo"></div>`;
}
function bindTree(chapters,color,prefix,si,cat){
 document.querySelectorAll("#panel-ncert [data-tch]").forEach(el=>el.onclick=()=>{pushHist();S.chapter=+el.dataset.tch;S.bookChapter=+el.dataset.tch;
   if(S.book)rememberLastRead(S.book.cls,S.book.subject,S.book.title,S.chapter,(chapters[S.chapter]||{}).title);
   save();render();document.getElementById("bookDetail").scrollIntoView({behavior:"smooth"});});
 document.querySelectorAll("#panel-ncert [data-ttp]").forEach(el=>el.onclick=()=>{
   pushHist();const pp=parseBookPointId(el.dataset.ttp);const ci=pp.ci,pj=pp.pj;const pt=chapters[ci].points[pj];
   S.navHist=(S.navHist||[]).slice(0,(S.navPos||0)+1);S.navHist.push({ci,pj,prefix});S.navPos=S.navHist.length-1;save();
   showTopic(pt,ci,pj,color,prefix,si,cat);});
 const bk=$("navBack"),fw=$("navFwd");
 const goNav=d=>{const h=S.navHist||[];let pos=(S.navPos||0)+d;if(pos<0||pos>=h.length)return;S.navPos=pos;const e=h[pos];
   if(e.prefix!==prefix)return;S.chapter=e.ci;S.bookChapter=e.ci;
   if(S.book)rememberLastRead(S.book.cls,S.book.subject,S.book.title,S.chapter,(chapters[S.chapter]||{}).title);
   save();render();
   const pt=chapters[e.ci].points[e.pj];showTopic(pt,e.ci,e.pj,color,prefix,si,cat);
   document.getElementById("topicInfo").scrollIntoView({behavior:"smooth"});};
 if(bk)bk.onclick=()=>goNav(-1); if(fw)fw.onclick=()=>goNav(1);
}
function showTopic(pt,ci,pj,color,prefix,si,cat){
 const el=document.getElementById("topicInfo");if(!el)return;
 el.innerHTML=`<div style="background:#3e2723;color:#fff;border-radius:14px;padding:14px 16px;margin-top:12px;line-height:1.65">
 <b style="color:#ffcc80">🌿 ${topicTitle(pt[0])}</b><br>${pt[0]}<br><span style="color:#ffcc80;font-weight:800">💡 ${pt[1]}</span></div>`
 +pointCard({id:prefix+"-"+ci+"-"+pj,si,cat:cat+" CH "+(ci+1),color,text:pt[0],trick:pt[1]});
 bindPoints("#topicInfo");el.scrollIntoView({behavior:"smooth"});
}


const MM_COLORS=["#ef6c00","#7c4dff","#00897b","#c2185b","#1565c0"];
function mmNode(n,depth,ci,path){
 const has=n.k&&n.k.length; const open=S.mmOpen&&S.mmOpen[path];
 const col=MM_COLORS[ci%MM_COLORS.length];
 const bg=depth===0?"linear-gradient(135deg,#ff8f00,#e65100)":(has?col:"#fff");
 const fg=(has||depth===0)?"#fff":"#37474f";
 let h=`<div style="display:flex;align-items:center;margin:6px 0;animation:pop .35s ease">${depth?`<div style="width:34px;height:3px;border-radius:3px;background:${col};flex:none"></div>`:""}<span data-mm="${path}" style="display:inline-block;background:${bg};color:${fg};border:${has?"none":"2px solid "+col};border-radius:12px;padding:8px 13px;font-size:12.5px;font-weight:800;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.15)">${n.t}</span>${has?`<span data-mm="${path}" style="background:${col};color:#fff;border-radius:50%;width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;margin-left:6px;cursor:pointer;font-weight:900">${open?"‹":"›"}</span>`:""}</div>`;
 if(has&&open)h+=`<div style="margin-left:40px;border-left:3px dashed ${col}55;padding-left:8px">${n.k.map((c,i)=>mmNode(c,depth+1,depth===0?i:ci,path+"."+i)).join("")}</div>`;
 return h;
}

function mindMapHtml(tree,path,title){
 return `<div style="font-weight:900;font-size:16px;margin:18px 0 6px">🧠 ${title||"Mind Map"} <span style="font-size:12px;opacity:.7">(node click = expand one by one)</span></div><div style="overflow-x:auto;padding-bottom:6px">${mmNode(tree,0,0,path)}</div>`;
}
function subjectTree(s){
 return {t:s.icon+" "+s.name,k:s.map.map(b=>({t:b[0],k:b[1].split(",").map(x=>({t:x.trim()}))}))};
}
function courseTree(c){
 return {t:c.icon+" "+c.name,k:[
  {t:"📋 Exam Pattern",k:c.pattern.map(x=>({t:x}))},
  {t:"📚 Subjects",k:c.subjects.map(x=>({t:x}))},
  {t:"✨ Easy Points",k:c.points.map(pt=>({t:topicTitle(pt[0])}))}]};
}
function bindMM(scope){
 document.querySelectorAll(scope+" [data-mm]").forEach(el=>el.onclick=()=>{S.mmOpen=S.mmOpen||{};S.mmOpen[el.dataset.mm]=!S.mmOpen[el.dataset.mm];save();render();});
}
function fullContentHtml(book,ci){
 const fc=book&&book.chapters[ci];
 if(!fc||!fc.sections||!fc.sections.length)return "";
 const prefix=book.prefix;
 return `<div class="full-content" data-si="${book.si}" data-prefix="${prefix}" data-ci="${ci}" style="background:#fffdf5;border:2px solid #ffb300;border-radius:18px;padding:18px;margin-top:16px">
 <div style="font-weight:900;font-size:18px">📖 ${fc.title} — Full Content</div>
 ${fc.sections.map(sec=>`<h3 style="font-size:15px;margin:16px 0 4px">${sec[0]}</h3><p style="line-height:1.8;font-size:14px;margin:6px 0">${sec[1]}</p>`).join("")}
 ${fc.remember?`<div style="background:#e8f5e9;border-radius:12px;padding:11px 13px;font-size:13.5px;line-height:1.7"><b>🧠 Remember:</b> ${fc.remember}</div>`:""}
 ${fc.mindmap?`<div style="font-weight:900;font-size:16px;margin:18px 0 6px">🧠 Mind Map <span style="font-size:12px;opacity:.7">(node click = expand)</span></div>
 <div style="overflow-x:auto">${mmNode(fc.mindmap,0,0,prefix+"-"+ci)}</div>`:""}
 ${(fc.doubts&&fc.doubts.length)?`<div style="font-weight:900;font-size:16px;margin:18px 0 6px">❓ Student Doubts</div>
 ${fc.doubts.map((d,i)=>`<div data-doubt="${prefix}-${ci}-${i}" style="background:#fff;border:1.5px solid #ffb300;border-radius:12px;padding:11px 13px;margin:8px 0;font-size:13.5px;line-height:1.7;cursor:pointer"><b>Q: ${d[0]}</b><div data-dans style="display:${S.doubtOpen===prefix+"-"+ci+"-"+i?"block":"none"};margin-top:7px">${d[1]}</div></div>`).join("")}`:""}
 ${(fc.links&&fc.links.length)?`<div style="margin-top:14px;font-size:13px"><b>🔗 Learn more:</b> ${fc.links.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${l[0]} ↗</a>`).join(" • ")}</div>`:""}
 </div>`;
}
function bindFull(){
 bindMM("#panel-ncert");
 document.querySelectorAll("#panel-ncert [data-doubt]:not(.doubt-btn)").forEach(el=>el.onclick=()=>{const t=(window.getSelection?window.getSelection().toString().trim():"");if(t.length>=3)return;S.doubtOpen=S.doubtOpen===el.dataset.doubt?null:el.dataset.doubt;save();render();});
}

function renderNcert(){
 const books=CATALOG[S.cls]||[];
 const sel=S.book; // {cls,subject,title} or null
 const meta=sel?bookMeta(sel.cls,sel.title):null;
 const book=meta?window.BOOK_CONTENT[meta.id]:null;
 const favKey=b=>S.cls+"|"+b[1];
 const sorted=[...books].sort((a,b)=>((S.favBooks||[]).includes(favKey(b))?1:0)-((S.favBooks||[]).includes(favKey(a))?1:0));
 const groups=[["foundation","🏛️ UPSC Foundation Books","Rationalised NCERT — best for UPSC / State PSC foundation."],
               ["new","✨ New Current Books","Latest school books (NCF-SE) — what Class 6–9 students use now. Kept separate, never mixed."]];
 let detail="";
 if(sel){
   const chCount=book?book.chapters.length:(meta?(meta.chapters.length||meta.chapterCount||0):0);
   detail=`<div id="bookDetail" style="margin-top:26px">
   <div class="row" style="justify-content:space-between;margin:0 0 10px">
     <button class="btn ghost" id="backBooks">← All Books</button>
     <span style="font-weight:900">${sel.cls} • ${sel.subject}</span>
     <a class="btn" style="text-decoration:none" href="${bookLink(sel.title)}" target="_blank" rel="noopener">📕 Open Full Book ↗</a>
   </div>
   <h2 style="font-size:20px">${sel.title}</h2>
   <div><span class="edition-badge ${meta&&meta.edition==="new"?'new':'foundation'}">${editionLabel(meta)}</span>
   ${chCount?`<span class="edition-badge">${chCount} chapters</span>`:""}
   ${book?`<span class="edition-badge ready">✅ Full content ready</span>`:`<span class="edition-badge">⏳ Chapters being prepared</span>`}</div>
   <div class="sub" style="margin-top:8px">Read any chapter, in any order. Switch chapters or books anytime — your choice, no lock.</div>`;
   if(book){
     if(S.chapter>=book.chapters.length)S.chapter=book.chapters.length-1;
     if(S.chapter<0)S.chapter=0;
     const ch=book.chapters[S.chapter];recordChapterActivity(sel.cls+"|"+sel.title+"|"+S.chapter);
     rememberLastRead(sel.cls,sel.subject,sel.title,S.chapter,ch&&ch.title);
     detail+=treeHtml(book.chapters,S.chapter,book.color,book.icon,book.prefix)+`
     <h2 style="font-size:17px">${ch.title}</h2>
     <h2 style="font-size:15px;margin:18px 0 6px">✨ Easy Points — tap to highlight</h2>
     ${ch.points.map((pt,j)=>pointCard({id:book.prefix+"-"+S.chapter+"-"+j,si:book.si,cat:book.cat+" CH "+(S.chapter+1),color:book.color,text:pt[0],trick:pt[1]})).join("")}
     ${fullContentHtml(book,S.chapter)}
     <div class="row">
       <button class="btn ghost" id="prevCh" ${S.chapter===0?'disabled style="opacity:.4"':''}>← Previous Chapter</button>
       <button class="btn" id="nextCh" ${S.chapter===book.chapters.length-1?'disabled style="opacity:.4"':''}>Next Chapter →</button>
     </div>`;
   } else if(meta&&meta.ready&&!meta._failed){
     detail+=`<div class="flash">⏳ Loading chapters…</div>`;
     loadBook(meta.id).then(()=>{if(S.tab==="ncert"&&S.book&&S.book.title===sel.title)render();})
       .catch(()=>{meta._failed=true;if(S.tab==="ncert")render();});
   } else {
     const titles=meta?meta.chapters:[];
     detail+=`<div class="flash">📖 Chapters for <b>${sel.title}</b> are being prepared book by book from the actual textbook — easy full content, mind map, student doubts and quiz for every chapter. Nothing here is placeholder content. Till then, read the original book with the official NCERT button above.</div>`;
     if(titles.length)detail+=`<h2 style="font-size:16px;margin:16px 0 6px">📑 Chapters in this book (${titles.length})</h2>`+
       titles.map((t,i)=>`<div style="padding:9px 12px;background:#fff;border:1.5px solid #e0cf9f;border-radius:11px;margin:6px 0;font-size:14px"><b>${i+1}.</b> ${t} <span style="opacity:.6;font-size:12px">⏳ being prepared</span></div>`).join("");
     else if(meta&&meta.chapterCount)detail+=`<div class="sub">This book has <b>${meta.chapterCount} chapters</b>. Chapter-wise easy content is being prepared.</div>`;
   }
   detail+="</div>";
 }
 const cardHtml=b=>{
   const m=bookMeta(S.cls,b[1]);
   const fav=(S.favBooks||[]).includes(favKey(b));
   const active=sel&&sel.title===b[1]&&sel.cls===S.cls;
   const n=m?(m.chapters.length||m.chapterCount||0):0;
   return `<div class="book-card" data-cardbook="${b[1]}" data-cardsubject="${b[0]}" ${m&&m.ready?`data-preload="${m.id}"`:""} style="cursor:pointer;${active?'outline:3px solid #ffd700':''}">
   <div style="display:flex;justify-content:space-between;align-items:start"><b>${b[0]}</b>
   <button data-fav="${b[1]}" title="Favourite" style="background:none;border:none;font-size:18px;cursor:pointer">${fav?'⭐':'☆'}</button></div>
   ${b[1]}<br>
   <span class="edition-badge ${m&&m.edition==="new"?'new':'foundation'}">${editionLabel(m)}</span>
   ${n?`<span class="edition-badge">${n} chapters</span>`:""}
   ${m&&m.ready?`<span class="edition-badge ready">✅ Ready</span>`:`<span class="edition-badge">⏳ Preparing</span>`}
   <br><button data-book="${b[1]}" data-subject="${b[0]}">${active?'Reading Now ✓':'Open Book →'}</button>
   <a href="${bookLink(b[1])}" target="_blank" rel="noopener" style="display:inline-block;margin-top:6px;font-size:12px;font-weight:800;color:#7c4dff">📕 Open Full Book ↗</a></div>`;};
 $("panel-ncert").innerHTML=`<h2>📚 NCERT Library</h2>
 <div class="sub">Class-wise, subject-wise. Choose <b>any book</b>, read <b>any chapter</b>, switch anytime. Star ⭐ your favourite books — they stay on top. Foundation books and New Current Books are labelled and kept separate.</div>
 <div class="chips">${Object.keys(CATALOG).map(c=>`<button class="chip ${c===S.cls?'active':''}" data-cls="${c}">${c}</button>`).join("")}</div>
 ${groups.map(g=>{
   const list=sorted.filter(b=>{const m=bookMeta(S.cls,b[1]);return (m?m.edition:"foundation")===g[0];});
   if(!list.length)return "";
   return `<h2 style="font-size:17px;margin:20px 0 2px">${g[1]}</h2><div class="sub">${g[2]}</div>
   <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${list.map(cardHtml).join("")}</div>`;}).join("")}
 ${detail}`;
 document.querySelectorAll("#panel-ncert [data-cls]").forEach(b=>b.onclick=()=>{S.cls=b.dataset.cls;save();render();});
 const openBook=(title,subject)=>{pushHist();S.book={cls:S.cls,subject,title};S.chapter=0;S.bookChapter=0;
   rememberLastRead(S.cls,subject,title,0,null);save();render();
   const d=document.getElementById("bookDetail");if(d)d.scrollIntoView({behavior:"smooth"});};
 document.querySelectorAll("#panel-ncert [data-book]").forEach(b=>b.onclick=()=>openBook(b.dataset.book,b.dataset.subject));
 document.querySelectorAll("#panel-ncert [data-cardbook]").forEach(c=>{
   c.onclick=e=>{if(e.target.closest("a")||e.target.closest("[data-fav]"))return;
     openBook(c.dataset.cardbook,c.dataset.cardsubject);};
   if(c.dataset.preload){const pre=()=>loadBook(c.dataset.preload).catch(()=>{});
     c.addEventListener("mouseenter",pre,{once:true});
     c.addEventListener("touchstart",pre,{once:true,passive:true});}});
 document.querySelectorAll("#panel-ncert [data-fav]").forEach(b=>b.onclick=()=>{
   const k=S.cls+"|"+b.dataset.fav;S.favBooks=S.favBooks||[];
   const i=S.favBooks.indexOf(k);if(i>-1)S.favBooks.splice(i,1);else S.favBooks.push(k);
   save();render();});
 const back=$("backBooks");if(back)back.onclick=()=>{S.book=null;save();render();window.scrollTo({top:0,behavior:"smooth"});};
 const pv=$("prevCh"),nx=$("nextCh");
 if(pv)pv.onclick=()=>{if(S.chapter>0){S.chapter--;S.bookChapter=S.chapter;
   if(sel)rememberLastRead(sel.cls,sel.subject,sel.title,S.chapter,book&&book.chapters[S.chapter]&&book.chapters[S.chapter].title);
   save();render();document.getElementById("bookDetail").scrollIntoView({behavior:"smooth"});}};
 if(nx)nx.onclick=()=>{if(book&&S.chapter<book.chapters.length-1){S.chapter++;S.bookChapter=S.chapter;
   if(sel)rememberLastRead(sel.cls,sel.subject,sel.title,S.chapter,book.chapters[S.chapter]&&book.chapters[S.chapter].title);
   save();render();document.getElementById("bookDetail").scrollIntoView({behavior:"smooth"});}};
 bindPoints("#panel-ncert");bindFull();
 if(sel&&book)bindTree(book.chapters,book.color,book.prefix,book.si,book.cat);
}

function subjectMarkPoints(si){const ids=marksList(si);const all=allPoints();ensureBooksForIds(ids);
 const sel=((S.selMarks&&S.selMarks[si])||[]).map((m,i)=>({id:"sel-"+si+"-"+i,revKey:selRevKey(si,m),si,cat:SUBJECTS[si].name.toUpperCase(),color:SUBJECTS[si].color,text:"🖍️ \u201C"+m.text+"\u201D",trick:""}));
 return sel.concat(ids.map(id=>{const f=all.find(p=>p.id===id);
   if(f)return Object.assign({},f,{revKey:revKey(si,id)});
   const bp=resolveBookPoint(id,si);if(bp)return bp;
   const dm=id.match(/^daily-(.+)-(\d+)$/);
   if(dm){const entry=mergedDaily().find(e=>e.iso===dm[1])||DAILY_ARCHIVE[+dm[1]];
     if(entry&&entry.points[+dm[2]]){const p=entry.points[+dm[2]];
     return{id,si,cat:p[1],color:SUBJECTS[p[0]].color,text:p[2]+" ("+entry.date+")",trick:p[3]};}}
   const cm=id.match(/^course-(\d+)-(\d+)$/);
   if(cm&&COURSES[+cm[1]]){const p=COURSES[+cm[1]].points[+cm[2]];
     return{id,si,cat:COURSES[+cm[1]].name.toUpperCase(),color:COURSES[+cm[1]].color,text:p[0],trick:p[1]};}
   return null;}).filter(Boolean).map(p=>p.revKey?p:Object.assign({},p,{revKey:revKey(si,p.id)})));}

function bindNoteRemove(scope){
 document.querySelectorAll(scope+" .note-remove").forEach(b=>b.onclick=()=>{
  const id=b.dataset.remove,si=b.dataset.rsi;
  const selM=id.match(/^sel-(\d+)-(\d+)$/);
  if(selM){const arr=(S.selMarks&&S.selMarks[si])||[];const removed=arr[+selM[2]];
   if(removed){const k=selRevKey(si,removed),prev=S.markDates[k]?JSON.parse(JSON.stringify(S.markDates[k])):null;
    arr.splice(+selM[2],1);delete S.markDates[k];save();render();
    toast("🗑️ Removed from My Book",()=>{S.selMarks[si].splice(+selM[2],0,removed);if(prev)S.markDates[k]=prev;save();render();toast("↩️ Undo done — back in My Book");});}
  }else toggleNote(id,si);
 });
}
function renderBook(){
 const s=SUBJECTS[S.bookSubject];const pts=subjectMarkPoints(S.bookSubject);
 let body;
 if(!pts.length){body=`<div class="flash">📭 Your ${s.name} book is empty.<br><br>Highlight points in <b>UPSC Subjects → ${s.name}</b>${S.bookSubject===0?' or NCERT Library chapters':''}. Only ${s.name} points will appear here.</div>`;}
 else{const per=2,pages=Math.ceil(pts.length/per);if(S.bookPage>=pages)S.bookPage=pages-1;
  const slice=pts.slice(S.bookPage*per,S.bookPage*per+per);
  body=`<div class="flash"><div style="font-size:11px;font-weight:900;color:${s.color2};border-bottom:2px dashed #e0cf9f;padding-bottom:6px;margin-bottom:10px">${s.icon} ${s.name.toUpperCase()} BOOK • PAGE ${S.bookPage+1} / ${pages}</div>
  ${slice.map(p=>`<div style="margin:10px 0">⭐ ${p.text}<br><button class="chip note-remove" data-remove="${p.id}" data-rsi="${S.bookSubject}" style="margin-top:6px">🗑️ Remove from My Book</button></div>`).join("")}</div>
  <div class="row"><button class="btn ghost" id="bookPrev">← Previous</button>
  <button class="btn" id="bookNext">Next Page →</button></div>`;}
 $("panel-book").innerHTML=`<h2>📕 My Book</h2>
 <div class="sub">Choose a subject. Only that subject's highlighted points will open.</div>
 <div class="chips">${chips(S.bookSubject,"bs",SUBJECTS)}</div>${body}`;
 document.querySelectorAll("#panel-book [data-bs]").forEach(b=>b.onclick=()=>{S.bookSubject=+b.dataset.bs;S.bookPage=0;save();render();});
 const pv=$("bookPrev"),nx=$("bookNext");
 if(pv)pv.onclick=()=>{if(S.bookPage>0){S.bookPage--;save();render();}};
 if(nx)nx.onclick=()=>{S.bookPage++;save();render();};
 bindNoteRemove("#panel-book");
}
function renderQuiz(){
 const s=SUBJECTS[S.quizSubject];const quiz=s.quiz;let body;
 S.testHistory=S.testHistory||[];S.answers=S.answers||[];
 const hist=S.testHistory.filter(h=>h.subject===s.name);
 const histHtml=hist.length?`<div class="card" style="margin-top:14px"><b>📈 Your ${s.name} Test Progress (day by day)</b>
  ${hist.slice(-7).map(h=>`<div style="margin:8px 0;font-size:13px">${h.date} — <b>${h.score}/${h.total} (${h.pct}%)</b>
  <div class="prog-track"><div class="prog-fill" style="width:${h.pct}%;background:${s.color}"></div></div></div>`).join("")}
  ${hist.length>1?`<div style="font-weight:900;color:${hist[hist.length-1].pct>=hist[hist.length-2].pct?'#2e7d32':'#c62828'}">${hist[hist.length-1].pct>=hist[hist.length-2].pct?'⬆️ Improving! Keep going.':'⬇️ Slightly down. Revise mistakes and try again.'}</div>`:""}</div>`:"";
 if(S.quizDone){
  const score=quiz.reduce((a,it,i)=>a+(S.answers[i]===it[2]?1:0),0);
  const pct=Math.round(score/quiz.length*100);
  body=`<div class="card" style="text-align:center;padding:24px">
   <div style="font-size:40px">${pct>=70?"🏆":pct>=40?"👍":"💪"}</div>
   <div style="font-size:22px;font-weight:900">${s.name} Test Result</div>
   <div style="font-size:30px;font-weight:900;color:#ef6c00;margin:8px 0">${score} / ${quiz.length} &nbsp;(${pct}%)</div>
   <div class="prog-track"><div class="prog-fill" style="width:${pct}%;background:${s.color}"></div></div>
   <div class="sub">This test progress is saved separately for ${s.name}.</div></div>
   <h3>❌ Your Mistakes & Explanations</h3>
   ${quiz.map((it,i)=>S.answers[i]===it[2]?`<div class="card" style="border-left:6px solid #43a047!important"><b>Q${i+1}. ${it[0]}</b><br>✅ Correct: <b>${it[1][it[2]]}</b></div>`
    :`<div class="card" style="border-left:6px solid #e53935!important"><b>Q${i+1}. ${it[0]}</b><br>
      Your answer: <b style="color:#c62828">${S.answers[i]==null?"⏰ Time up / not answered":it[1][S.answers[i]]}</b><br>
      Correct answer: <b style="color:#2e7d32">${it[1][it[2]]}</b><br>
      💡 <b>Explanation:</b> ${it[3]||("Remember: "+it[1][it[2]]+" is the correct answer for this "+s.name+" point. Revise it once in My Book / Quick Revision.")}</div>`).join("")}
   <button class="btn" id="quizAgain">🔄 Take Test Again</button> <button class="btn ghost" id="openMistakes">❌ Open Mistake Book</button>${histHtml}`;
 } else if(!S.quizStarted){
  body=`<div class="card" style="text-align:center;padding:28px">
  <div style="font-size:44px">${s.icon}</div>
  <div style="font-size:20px;font-weight:900;margin:8px 0">${s.name} Test</div>
  <div style="text-align:left;max-width:440px;margin:14px auto;line-height:2;font-size:14px">
  <b>📋 Instructions — read first:</b><br>
  1️⃣ This test has <b>${quiz.length} questions</b>, only from <b>${s.name}</b>.<br>
  2️⃣ Each question has <b>30 seconds</b>. Timer starts after you press Start.<br>
  3️⃣ Choose one answer for every question, then press <b>Next</b>.<br>
  4️⃣ After the last question, press <b>SUBMIT</b>. Only then answers are checked.<br>
  5️⃣ You will get <b>final score, mistake explanations</b> and this test's progress.<br>
  6️⃣ Your daily test progress is saved, so you can see your improvement.</div>
  <button class="gold-btn" id="quizStart" style="max-width:300px">▶️ START TEST</button></div>${histHtml}`;
 } else {
  const item=quiz[S.qi];const last=S.qi===quiz.length-1;
  body=`<div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:900;color:${s.color};margin-bottom:6px">
   <span>${s.icon} ${s.name} Test • Question ${S.qi+1} / ${quiz.length}</span>
   <span id="quizTimer" style="background:#ff5252;color:#fff;border-radius:999px;padding:4px 12px">⏱️ 30s</span></div>
   <div style="height:8px;background:#ffe082;border-radius:99px;overflow:hidden;margin-bottom:10px"><div id="quizTimerBar" style="height:100%;width:100%;background:linear-gradient(90deg,#43a047,#ffb300,#ff5252);transition:width 1s linear"></div></div>
   <div style="font-size:17px;font-weight:900;margin-bottom:10px">Q${S.qi+1}. ${item[0]}</div>
   ${item[1].map((o,i)=>`<button class="quiz-opt" data-i="${i}" style="${S.answers[S.qi]===i?'border-color:#ff8f00;background:#ffe0b2;font-weight:900':''}">${o}</button>`).join("")}
   <div class="row" style="margin-top:12px">
   ${S.qi>0?'<button class="btn ghost" id="quizPrev">← Previous</button>':""}
   <button class="btn" id="quizNext">${last?"✅ SUBMIT TEST":"Next Question →"}</button></div>
   <div class="sub">Answered: ${S.answers.filter(a=>a!=null).length} / ${quiz.length}. Answers are checked only after Submit.</div>`;
 }
 $("panel-quiz").innerHTML=`<h2>🧠 Subject Test</h2>
 <div class="sub">Choose one subject. Test questions will come only from that subject.</div>
 <div class="chips">${chips(S.quizSubject,"qs",SUBJECTS)}</div>${body}`;
 document.querySelectorAll("#panel-quiz [data-qs]").forEach(b=>b.onclick=()=>{pushHist();S.quizSubject=+b.dataset.qs;S.qi=0;S.answers=[];S.quizStarted=false;S.quizDone=false;clearInterval(window._qt);save();render();});
 const st=$("quizStart");if(st)st.onclick=()=>{pushHist();S.quizStarted=true;S.quizDone=false;S.qi=0;S.answers=[];save();render();};
 const om=$("openMistakes");if(om)om.onclick=()=>{pushHist();S.tab="mistakes";save();render();};
 const ag=$("quizAgain");if(ag)ag.onclick=()=>{S.quizStarted=false;S.quizDone=false;S.qi=0;S.answers=[];save();render();};
 document.querySelectorAll("#panel-quiz .quiz-opt").forEach(btn=>btn.onclick=()=>{S.answers[S.qi]=+btn.dataset.i;save();render();});
 const pv=$("quizPrev");if(pv)pv.onclick=()=>{clearInterval(window._qt);S.qi--;save();render();};
 const nx=$("quizNext");if(nx)nx.onclick=()=>{clearInterval(window._qt);
  if(S.qi<quiz.length-1){S.qi++;}
  else{pushHist();const score=quiz.reduce((a,it,i)=>a+(S.answers[i]===it[2]?1:0),0);
   S.quizCorrect+=score;S.quizDone=true;S.quizStarted=false;
   recordMistakes(quiz.map((it,i)=>({q:it[0],opts:it[1],ans:it[2],exp:it[3]||"",subject:s.name,your:S.answers[i]==null?null:S.answers[i]})),s.name+" Subject Quiz");
   addQuizActivity(quiz.length);
   S.testHistory.push({date:new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}),
    subject:s.name,score:score,total:quiz.length,pct:Math.round(score/quiz.length*100)});}
  save();render();};
 clearInterval(window._qt);
 if(S.quizStarted&&!S.quizDone&&S.qi<quiz.length){let left=30;const tEl=$("quizTimer"),bar=$("quizTimerBar");
  window._qt=setInterval(()=>{left--;if(tEl)tEl.textContent="⏱️ "+Math.max(left,0)+"s";
   if(bar)bar.style.width=Math.max(left/30*100,0)+"%";
   if(left<=0){clearInterval(window._qt);if(S.qi<quiz.length-1){S.qi++;save();render();}
    else{const b=$("quizNext");if(b)b.click();}}},1000);}
}
function renderRevise(){
 const s=SUBJECTS[S.reviseSubject];const pts=subjectMarkPoints(S.reviseSubject);
 $("panel-revise").innerHTML=`<h2>⚡ Quick Revision</h2>
 <div class="sub">Choose a subject. Revise only that subject's highlighted points.</div>
 <div class="chips">${chips(S.reviseSubject,"rs",SUBJECTS)}</div>
 ${pts.length?`<div style="font-weight:900;margin-bottom:8px">${s.icon} ${s.name} Quick Revision</div>`+
   pts.map(p=>`<div class="rev-item" style="border-left-color:${s.color}">${isRevisionDue(p.revKey)?'<span class="chip" style="background:#ffecb3">🔁 Due today</span> ':''}⭐ ${p.text}<br><button class="chip rev-done" data-revkey="${escHtml(p.revKey||"")}" style="margin-top:6px;margin-right:8px">✅ Mark Revised</button><button class="chip note-remove" data-remove="${p.id}" data-rsi="${S.reviseSubject}" style="margin-top:6px">🗑️ Remove from My Book</button></div>`).join("")
  :`<div class="rev-item" style="border-left-color:${s.color}">No ${s.name} highlights yet. Highlight points first.</div>`}`;
 bindNoteRemove("#panel-revise");bindRevised("#panel-revise");
 document.querySelectorAll("#panel-revise [data-rs]").forEach(b=>b.onclick=()=>{S.reviseSubject=+b.dataset.rs;save();render();});
}
function renderMonthly(){
 $("panel-monthly").innerHTML=`<h2>🗓️ Monthly Notes</h2>
 <div class="sub">Month-wise current affairs points, ready for quick revision.</div>
 <div class="grid">
 <div class="cat-card" style="background:linear-gradient(145deg,#e53935,#8e24aa)">📕<br>January 2026<small>143 points</small></div>
 <div class="cat-card" style="background:linear-gradient(145deg,#43a047,#00897b)">📗<br>February 2026<small>Coming soon</small></div>
 <div class="cat-card" style="background:linear-gradient(145deg,#1e88e5,#3949ab)">📘<br>March 2026<small>Coming soon</small></div>
 </div>`;
}
function renderProfile(){
 const markN=Object.values(S.marks).reduce((a,b)=>a+b.length,0);
 $("panel-profile").innerHTML=`<h2>👤 My Profile</h2>
 <div class="card profile-photo-card">
  <div class="profile-photo-preview">${avatarHtml(S.photo,S.user,96)}</div>
  <div class="profile-photo-actions">
   <b style="font-size:17px">Profile Photo</b>
   <div class="sub">Add your photo. It will show in the header and on the Leaderboard.</div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px">
    <button class="btn" id="photoUploadBtn" type="button">${S.photo?"📷 Change Photo":"📷 Upload Photo"}</button>
    ${S.photo?'<button class="btn ghost" id="photoRemoveBtn" type="button">🗑️ Remove Photo</button>':""}
   </div>
   <div class="sub" style="margin-top:8px">JPG or PNG, up to 5 MB. We resize it automatically.</div>
   <input type="file" id="photoInput" accept="image/*" style="display:none">
  </div>
 </div>
 <div class="card" style="font-size:15px;line-height:2">
 👤 <b>${escHtml(S.user)}</b><br>📧 ${escHtml(S.email)}<br>🔥 Streak: ${streakInfo()} day${streakInfo()===1?"":"s"}<br>⭐ XP: ${xp()}<br>
 📚 Highlights saved: ${markN}<br>📊 Overall progress: ${overall()}%</div>`;
 const inp=$("photoInput");
 $("photoUploadBtn").onclick=()=>inp.click();
 inp.onchange=()=>{handlePhotoFile(inp.files&&inp.files[0]);inp.value="";};
 const rm=$("photoRemoveBtn");
 if(rm)rm.onclick=()=>{S.photo=null;save();syncPhotoRegistry();render();toast("🗑️ Profile photo removed.");};
}

/* ===== Admin panel (boss only) + cloud Daily CA / announcement ===== */
function dailyIsoOf(entry){const d=parseArchiveDate(entry&&entry.date);return d?todayStr(d):null;}
function mergedDaily(){
 const byIso={};const out=[];
 (typeof DAILY_ARCHIVE!=="undefined"?DAILY_ARCHIVE:[]).forEach(e=>{
  const iso=dailyIsoOf(e);const c=Object.assign({},e,{iso});
  if(iso)byIso[iso]=c;out.push(c);});
 cloudDaily.forEach(e=>{ /* Firestore wins on same date */
  if(e.iso&&byIso[e.iso]){const i=out.indexOf(byIso[e.iso]);out[i]=e;byIso[e.iso]=e;}
  else{out.push(e);if(e.iso)byIso[e.iso]=e;}});
 return out.sort((a,b)=>String(b.iso||"").localeCompare(String(a.iso||"")));
}
function cloudEntryFromDoc(id,data){
 const d=parseArchiveDate(id);if(!d)return null;
 const pts=(data.points||[]).map(p=>{
  const si=Math.min(Math.max(+p.subject||0,0),SUBJECTS.length-1);
  const text=(p.title?p.title+" — ":"")+(p.explanation||"");
  return [si,(p.cat||SUBJECTS[si].name).toUpperCase(),text,p.tip||""];}).filter(p=>p[2]);
 if(!pts.length)return null;
 return {date:d.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),
  label:data.label||"Daily Current Affairs",points:pts,iso:id,cloud:true};
}
async function fetchCloudContent(){
 if(!fbReady()||!fbUser)return;
 try{
  const qs=await fbDb.collection("daily_ca").orderBy("updatedAt","desc").limit(60).get();
  cloudDaily=qs.docs.map(doc=>cloudEntryFromDoc(doc.id,doc.data()||{})).filter(Boolean);
 }catch(e){/* rules not published yet: archive still works */}
 try{
  const a=await fbDb.collection("announcements").doc("current").get();
  cloudAnnouncement=a.exists?(a.data()||null):null;
  const ex=await fbDb.collection("announcements").doc("daily_extra_"+todayStr()).get();
  window.CLOUD_EXTRA=ex.exists?(ex.data()||null):null;
  try{const fd=await fbDb.collection("announcements").doc("founder").get();
   if(fd.exists){window.CLOUD_FOUNDER=fd.data();paintFounder();}}catch(e){}
  window.CLOUD_TOPICS=window.CLOUD_TOPICS||{};
  for(const sn of SUBJECTS.map(x=>x.name)){try{const td=await fbDb.collection("announcements").doc("subject_topics_"+sn).get();
   if(td.exists&&(td.data()||{}).topics)window.CLOUD_TOPICS[sn]=td.data().topics;}catch(e){}}
 }catch(e){}
 if(S.user)render();
}
function renderAnnouncement(){
 const main=$("main");if(!main)return;
 let bar=$("announceBar");
 if(!bar){bar=document.createElement("div");bar.id="announceBar";main.prepend(bar);}
 if(cloudAnnouncement&&cloudAnnouncement.active&&cloudAnnouncement.text){
  bar.style.cssText="background:linear-gradient(90deg,#7c3aed,#db2777);color:#fff;font-weight:800;border-radius:14px;padding:12px 16px;margin:0 0 14px;line-height:1.6";
  bar.textContent="📢 "+cloudAnnouncement.text;bar.style.display="";
 }else bar.style.display="none";
}
const admInp='style="width:100%;padding:12px;border-radius:12px;border:2px solid #ddd;font-size:14px;box-sizing:border-box;margin:6px 0 12px;font-family:inherit"';
function fmtTs(t){try{const d=t&&t.toDate?t.toDate():(t?new Date(t):null);
 return d&&!isNaN(d)?d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}):"—";}catch(e){return "—";}}
function renderAdmin(){
 let p=$("panel-admin");
 if(!p){p=document.createElement("section");p.id="panel-admin";p.className="panel";$("main").appendChild(p);}
 /* Shell first: Admin must never be a blank page, even if Firestore denies access. */
 p.innerHTML=`<h2>👑 Admin Panel</h2><div class="card">⏳ Loading admin panel…</div>`;
 if(!isAdmin()){p.innerHTML=`<h2>👑 Admin Panel</h2><div class="card">👑 Admin is only for the site owner.</div>`;return;}
 const today=todayStr();
 const unverified=!!(fbUser&&fbUser.emailVerified===false);
 const verifyCard=unverified?`<div class="card" style="border:3px solid #f59e0b;background:#fffbeb">
  <h3 style="margin-top:0">✉️ Verify your email</h3>
  <div class="sub" style="line-height:1.7">You are signed in as <b>${escHtml(fbUser.email||"")}</b>, but this email is <b>not verified yet</b>.
  For security, admin actions (posting Current Affairs, announcements, viewing students) work only after email verification.
  Please open the verification email we sent, tap the verify link, then come back here.</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
   <button class="gold-btn" id="admResendVerify">✉️ RESEND VERIFICATION EMAIL</button>
   <button class="gold-btn" id="admReloadVerify">🔄 I VERIFIED — RELOAD</button></div>
  <div id="admVerifyMsg" style="margin-top:10px;font-weight:700"></div></div>`:"";
 p.innerHTML=`<h2>👑 Admin Panel</h2><div class="sub">Only you can see this, boss (${escHtml(fbUser.email)}).</div>
 ${verifyCard}
 <div id="admStats"><div class="card">⏳ Loading students…</div></div>
 <div class="card"><h3 style="margin-top:0">📰 Post Current Affairs</h3>
  <div class="sub">One point at a time. Same date points join together. Students see it in Read Today immediately.</div>
  <label><b>Date</b></label><input type="date" id="admDate" value="${today}" ${admInp}>
  <label><b>Subject</b></label><select id="admSubject" ${admInp}>${SUBJECTS.map((x,i)=>`<option value="${i}">${x.icon} ${x.name}</option>`).join("")}</select>
  <label><b>Title / Point</b></label><input id="admTitle" placeholder="Example: India wins ..." ${admInp}>
  <label><b>Explanation (3-5 lines, easy English)</b></label><textarea id="admExpl" rows="4" placeholder="What happened, why it matters, exam angle..." ${admInp}></textarea>
  <label><b>Memory Tip / Trick</b></label><input id="admTip" placeholder="Short trick to remember" ${admInp}>
  <button class="gold-btn" id="admPostCa">📰 POST TO READ TODAY</button>
  <div id="admCaMsg" style="margin-top:8px;font-weight:700"></div>
  <div id="admCloudList" style="margin-top:12px"></div></div>
 <div class="card"><h3 style="margin-top:0">🌅 Post Daily Word & Quote (5 AM)</h3>
  <div class="sub">Posted every morning with current affairs. Students see it on Dashboard that day.</div>
  <label><b>Date</b></label><input type="date" id="admExDate" value="${today}" ${admInp}>
  <label><b>Word</b></label><input id="admExWord" placeholder="Example: Perseverance" ${admInp}>
  <label><b>Pronunciation</b></label><input id="admExPron" placeholder="per-se-VEER-ance" ${admInp}>
  <label><b>Part of speech</b></label><input id="admExPos" placeholder="noun" ${admInp}>
  <label><b>Meaning (easy English)</b></label><input id="admExMeaning" placeholder="not giving up, even when it is hard" ${admInp}>
  <label><b>Example sentence</b></label><input id="admExExample" placeholder="Perseverance helped her clear the exam." ${admInp}>
  <label><b>Memory Trick</b></label><input id="admExTrick" placeholder="Short trick" ${admInp}>
  <label><b>Motivational Quote</b></label><textarea id="admExQuote" rows="2" placeholder="Quote text" ${admInp}></textarea>
  <label><b>Quote by</b></label><input id="admExQuoteBy" placeholder="ConceptBook" ${admInp}>
  <button class="gold-btn" id="admPostExtra">🌅 POST WORD & QUOTE</button>
  <div id="admExMsg" style="margin-top:8px;font-weight:700"></div></div>
 <div class="card"><h3 style="margin-top:0">📚 Subject Content Manager</h3>
  <div class="sub">Edit any subject's Basic-to-Advanced topics from here — no GitHub needed for content. Paste topics JSON (list of {title, level, points:[[text,trick]], doubts:[[q,a]]}) and save.</div>
  <label><b>Subject</b></label><select id="admTopicSubject" ${admInp}>${SUBJECTS.map(x=>`<option>${x.name}</option>`).join("")}</select>
  <label><b>Topics JSON</b></label><textarea id="admTopicJson" rows="8" placeholder='[{"title":"...","level":"Basic","points":[["text","trick"]],"doubts":[["q","a"]]}]' ${admInp}></textarea>
  <button class="gold-btn" id="admLoadTopics">📂 LOAD CURRENT</button>
  <button class="gold-btn" id="admSaveTopics">💾 SAVE SUBJECT CONTENT</button>
  <div id="admTopicMsg" style="margin-top:8px;font-weight:700"></div></div>
 <div class="card"><h3 style="margin-top:0">👑 Founder Branding Manager</h3>
  <div class="sub">Your name, photo and quote on Login page + Dashboard. Edit here anytime — no GitHub needed.</div>
  <label><b>Name</b></label><input id="admFName" ${admInp}>
  <label><b>Title</b></label><input id="admFTitle" ${admInp}>
  <label><b>Welcome Quote</b></label><textarea id="admFQuote" rows="3" ${admInp}></textarea>
  <label><b>Location</b></label><input id="admFLocation" ${admInp}>
  <label><b>Skills</b></label><input id="admFSkills" ${admInp}>
  <label><b>Upload Photo</b></label><input type="file" id="admFPhotoFile" accept="image/*" ${admInp}>
  <input type="hidden" id="admFPhoto">
  <label><b>Background Face Position (crop up/down)</b></label>
  <input type="range" id="admFBgPos" min="0" max="100" value="18" style="width:100%">
  <label><b>Background Opacity</b></label>
  <input type="range" id="admFBgOpacity" min="5" max="60" value="28" style="width:100%">
  <button class="gold-btn" id="admSaveFounder">👑 SAVE FOUNDER DETAILS</button>
  <div id="admFMsg" style="margin-top:8px;font-weight:700"></div></div>
 <div class="card"><h3 style="margin-top:0">📢 Announcement</h3>
  <div class="sub">Banner shown to all signed-in students.</div>
  <textarea id="admAnnText" rows="2" placeholder="Example: New Mock Test added!" ${admInp}>${cloudAnnouncement?escHtml(cloudAnnouncement.text||""):""}</textarea>
  <label style="display:block;margin-bottom:12px"><input type="checkbox" id="admAnnActive" ${cloudAnnouncement&&cloudAnnouncement.active?"checked":""}> <b>Show announcement</b></label>
  <button class="gold-btn" id="admPostAnn">📢 SAVE ANNOUNCEMENT</button>
  <div id="admAnnMsg" style="margin-top:8px;font-weight:700"></div></div>
 <div id="admStudents"><div class="card">⏳ Loading students list…</div></div>
 <div id="admDoubts"><div class="card">⏳ Loading doubts…</div></div>`;
 {const rv=$("admResendVerify"),rl=$("admReloadVerify"),vm=$("admVerifyMsg");
  if(rv)rv.onclick=async()=>{rv.disabled=true;if(vm)vm.textContent="⏳ Sending verification email…";
   try{await fbUser.sendEmailVerification();
    if(vm)vm.textContent="✅ Verification email sent to "+(fbUser.email||"")+". Check inbox (and spam), tap the link, then press RELOAD.";
    toast("✉️ Verification email sent. Check your inbox.");}
   catch(e){const c=(e&&e.code)||"";
    if(vm)vm.textContent=c.includes("too-many-requests")
     ?"⚠️ Too many emails sent. Please wait a few minutes, check your inbox/spam for the earlier email, then try again."
     :"⚠️ Could not send verification email. Check internet and try again.";}
   finally{rv.disabled=false;}};
  if(rl)rl.onclick=async()=>{rl.disabled=true;if(vm)vm.textContent="⏳ Checking verification…";
   try{await fbUser.reload();fbUser=fbAuth.currentUser||fbUser;
    if(fbUser.emailVerified){try{await fbUser.getIdToken(true);}catch(e){}
     toast("✅ Email verified! Admin is fully unlocked.");render();}
    else if(vm)vm.textContent="⚠️ Not verified yet. Open the verification email, tap the link, then press RELOAD again.";}
   catch(e){if(vm)vm.textContent="⚠️ Could not check verification. Check internet and try again.";}
   finally{rl.disabled=false;}};}
 $("admPostCa").onclick=async()=>{
  const date=$("admDate").value,si=+$("admSubject").value,
   title=$("admTitle").value.trim(),expl=$("admExpl").value.trim(),tip=$("admTip").value.trim();
  const msg=$("admCaMsg");
  if(!date||!title||!expl){msg.textContent="⚠️ Date, title and explanation are needed.";return;}
  msg.textContent="⏳ Posting…";
  try{
   const ref=fbDb.collection("daily_ca").doc(date);
   const snap=await ref.get();
   const points=snap.exists?((snap.data()||{}).points||[]):[];
   points.push({title,explanation:expl,tip,subject:si,cat:SUBJECTS[si].name});
   await ref.set({points,label:"Daily Current Affairs",
    updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});
   msg.textContent="✅ Posted! Students can see it in Read Today now.";
   $("admTitle").value="";$("admExpl").value="";$("admTip").value="";
   await fetchCloudContent();
  }catch(e){msg.textContent=(fbUser&&fbUser.emailVerified===false)
    ?"⚠️ Post blocked: verify your email first (see the yellow card above), then post again."
    :(((e&&e.code)||"").includes("permission")
      ?"⚠️ Post blocked by Firestore permission. Make sure you are signed in with a verified admin email."
      :"⚠️ Post failed. Check internet and try again.");}
 };
 $("admPostExtra").onclick=async()=>{
  const msg=$("admExMsg"),date=$("admExDate").value;
  const word=$("admExWord").value.trim(),quote=$("admExQuote").value.trim();
  if(!date||!word||!quote){msg.textContent="⚠️ Date, word and quote are needed.";return;}
  msg.textContent="⏳ Posting…";
  try{await fbDb.collection("announcements").doc("daily_extra_"+date).set({
   date,word,pron:$("admExPron").value.trim(),pos:$("admExPos").value.trim(),
   meaning:$("admExMeaning").value.trim(),example:$("admExExample").value.trim(),
   trick:$("admExTrick").value.trim(),quote,quoteBy:$("admExQuoteBy").value.trim()||"ConceptBook",
   updatedAt:firebase.firestore.FieldValue.serverTimestamp()});
   msg.textContent="✅ Word & Quote posted for "+date+".";
   await fetchCloudContent();
  }catch(e){msg.textContent="⚠️ Post failed. Check verified admin login and internet.";}};
 $("admLoadTopics").onclick=()=>{const sn=$("admTopicSubject").value;
  const cur=(window.CLOUD_TOPICS&&window.CLOUD_TOPICS[sn])||((typeof SUBJECT_TOPICS!=="undefined"&&SUBJECT_TOPICS[sn])||[]);
  $("admTopicJson").value=JSON.stringify(cur,null,1);
  $("admTopicMsg").textContent="📂 Loaded "+cur.length+" topics for "+sn+". Edit and save.";};
 $("admSaveTopics").onclick=async()=>{const msg=$("admTopicMsg"),sn=$("admTopicSubject").value;
  let topics;try{topics=JSON.parse($("admTopicJson").value);}catch(e){msg.textContent="⚠️ JSON is not valid. Check commas and quotes.";return;}
  if(!Array.isArray(topics)||!topics.length){msg.textContent="⚠️ Topics list is empty.";return;}
  msg.textContent="⏳ Saving…";
  try{await fbDb.collection("announcements").doc("subject_topics_"+sn).set({topics,
   updatedAt:firebase.firestore.FieldValue.serverTimestamp()});
   try{const fd=await fbDb.collection("announcements").doc("founder").get();
   if(fd.exists){window.CLOUD_FOUNDER=fd.data();paintFounder();}}catch(e){}
  window.CLOUD_TOPICS=window.CLOUD_TOPICS||{};window.CLOUD_TOPICS[sn]=topics;
   msg.textContent="✅ "+sn+" content saved from Admin. Students see it now.";
  }catch(e){msg.textContent="⚠️ Save failed. Check verified admin login.";}};
 {const f=Object.assign({},FOUNDER_DEFAULT,window.CLOUD_FOUNDER||{});
  $("admFName").value=f.name;$("admFTitle").value=f.title;$("admFQuote").value=f.quote;
  $("admFLocation").value=f.location;$("admFSkills").value=f.skills;$("admFPhoto").value=f.photo||"";
  $("admFBgPos").value=f.bgPos||18;$("admFBgOpacity").value=Math.round((f.bgOpacity||0.28)*100);}
 $("admFPhotoFile").onchange=()=>{const file=$("admFPhotoFile").files[0];if(!file)return;
  const img=new Image(),url=URL.createObjectURL(file);
  img.onload=()=>{const c=document.createElement("canvas"),max=520,sc=Math.min(1,max/Math.max(img.width,img.height));
   c.width=img.width*sc;c.height=img.height*sc;c.getContext("2d").drawImage(img,0,0,c.width,c.height);
   $("admFPhoto").value=c.toDataURL("image/jpeg",0.82);
   $("admFMsg").textContent="📷 Photo ready. Press SAVE FOUNDER DETAILS.";URL.revokeObjectURL(url);};
  img.src=url;};
 $("admSaveFounder").onclick=async()=>{const msg=$("admFMsg");msg.textContent="⏳ Saving…";
  const data={name:$("admFName").value.trim(),title:$("admFTitle").value.trim(),
   quote:$("admFQuote").value.trim(),location:$("admFLocation").value.trim(),
   skills:$("admFSkills").value.trim(),photo:$("admFPhoto").value.trim(),
   bgPos:+$("admFBgPos").value,bgOpacity:+$("admFBgOpacity").value/100,
   updatedAt:firebase.firestore.FieldValue.serverTimestamp()};
  try{await fbDb.collection("announcements").doc("founder").set(data);
   window.CLOUD_FOUNDER=data;paintFounder();msg.textContent="✅ Founder details saved from Admin.";
  }catch(e){msg.textContent="⚠️ Save failed. Check verified admin login.";}};
 $("admPostAnn").onclick=async()=>{
  const msg=$("admAnnMsg");msg.textContent="⏳ Saving…";
  try{
   await fbDb.collection("announcements").doc("current").set({
    text:$("admAnnText").value.trim(),active:$("admAnnActive").checked,
    updatedAt:firebase.firestore.FieldValue.serverTimestamp()});
   msg.textContent="✅ Announcement saved.";
   await fetchCloudContent();
  }catch(e){msg.textContent=(fbUser&&fbUser.emailVerified===false)
    ?"⚠️ Save blocked: verify your email first (see the yellow card above), then save again."
    :(((e&&e.code)||"").includes("permission")
      ?"⚠️ Save blocked by Firestore permission. Make sure you are signed in with a verified admin email."
      :"⚠️ Save failed. Check internet and try again.");}
 };
 loadAdminData();
}
async function loadAdminData(){
 const stats=$("admStats"),list=$("admStudents"),dbl=$("admDoubts"),cl=$("admCloudList");
 if(cl)cl.innerHTML=cloudDaily.length?`<b>☁️ Posted on cloud:</b>`+cloudDaily.map(e=>
  `<div style="padding:6px 0;border-bottom:1px dashed #ddd">📰 <b>${e.date}</b> — ${e.points.length} point(s)</div>`).join("")
  :`<div class="sub">No cloud current affairs posted yet. First post will appear here.</div>`;
 try{
  const [lq,uq]=await Promise.all([
   fbDb.collection("leaderboard").orderBy("xp","desc").limit(200).get(),
   fbDb.collection("users").limit(200).get().catch(()=>null)]);
  const usersById={};
  if(uq)uq.docs.forEach(d=>{usersById[d.id]=d.data()||{};});
  const rows=lq.docs.map(d=>{const x=d.data()||{},u=usersById[d.id]||{};
   return {name:x.name||u.name||"Student",email:u.email||"",xp:x.xp||0,
    streak:x.streak||0,updated:x.updated||u.updatedAt,doubts:u.state&&u.state.doubts};});
  const top=rows.slice(0,5);
  if(stats)stats.innerHTML=`<div class="stats">
   <div class="stat"><b>${rows.length}</b><span>Students</span></div>
   <div class="stat"><b>${cloudDaily.length}</b><span>Cloud CA Dates</span></div>
   <div class="stat"><b>${rows.reduce((a,r)=>a+r.xp,0)}</b><span>Total XP</span></div></div>
   <div class="card"><b>🏆 Top Students</b>${top.length?top.map((r,i)=>
    `<div style="padding:6px 0;border-bottom:1px dashed #ddd">${["🥇","🥈","🥉","4️⃣","5️⃣"][i]} <b>${escHtml(r.name)}</b> — ${r.xp} XP ⭐ • 🔥 ${r.streak}</div>`).join("")
    :`<div class="sub">No students yet.</div>`}</div>`;
  if(list)list.innerHTML=`<div class="card"><h3 style="margin-top:0">👥 Students (${rows.length})</h3>${
   rows.length?rows.map(r=>`<div style="padding:8px 0;border-bottom:1px dashed #ddd">
    <b>${escHtml(r.name)}</b> ${r.email?`<span class="sub">${escHtml(r.email)}</span>`:""}<br>
    <small>⭐ ${r.xp} XP • 🔥 ${r.streak} day streak • Last active: ${fmtTs(r.updated)}</small></div>`).join("")
   :`<div class="sub">No students registered yet.</div>`}</div>`;
  const doubtRows=[];
  rows.forEach(r=>{if(r.doubts)Object.entries(r.doubts).forEach(([si,ids])=>{
   if(ids&&ids.length)doubtRows.push({name:r.name,subject:(SUBJECTS[+si]||{}).name||si,count:ids.length});});});
  if(dbl)dbl.innerHTML=`<div class="card"><h3 style="margin-top:0">🔖 Student Doubts</h3>${
   doubtRows.length?doubtRows.map(d=>`<div style="padding:6px 0;border-bottom:1px dashed #ddd">
    <b>${escHtml(d.name)}</b> — ${escHtml(d.subject)}: ${d.count} doubt point(s) marked</div>`).join("")
   :`<div class="sub">No student doubts marked yet. When students tap 🔖 Mark Doubt, they will appear here.</div>`}</div>`;
 }catch(e){
  const denied=((e&&e.code)||"").includes("permission")||String((e&&e.message)||"").toLowerCase().includes("permission");
  const warn=(fbUser&&fbUser.emailVerified===false)
   ?`<div class="card" style="border:3px solid #f59e0b;background:#fffbeb">✉️ <b>Verify your email to load students.</b><br>
     <span class="sub">Firestore blocks admin reads until ${escHtml(fbUser.email||"this email")} is verified. Use the yellow card above: resend, tap the link in your inbox, then RELOAD.</span></div>`
   :(denied
     ?`<div class="card">⚠️ Firestore permission denied while loading students. Sign in with a verified admin email and try again.</div>`
     :`<div class="card">⚠️ Could not load students. Check internet and reopen Admin to try again.</div>`);
  if(stats)stats.innerHTML=warn;
  if(list)list.innerHTML=`<div class="card"><h3 style="margin-top:0">👥 Students</h3><div class="sub">Student list will appear here once admin access is verified.</div></div>`;
  if(dbl)dbl.innerHTML=`<div class="card"><h3 style="margin-top:0">🔖 Student Doubts</h3><div class="sub">Student doubts will appear here once admin access is verified.</div></div>`;
 }
}

/* ===== Firebase Auth + Firestore sync (ConceptBook) =====
   Real accounts + cloud progress. If Firebase is unreachable, the old
   on-device demo login still works and is clearly labelled as demo. */
const FB_CONFIG={apiKey:"AIzaSyAumOEkstXttlfDkyXgDyXt-aTfimZF4aI",authDomain:"conceptbook-cada0.firebaseapp.com",projectId:"conceptbook-cada0",storageBucket:"conceptbook-cada0.firebasestorage.app",messagingSenderId:"971382636861",appId:"1:971382636861:web:3caf06ae007cff04e08554"};
let fbAuth=null,fbDb=null,fbUser=null,fbEntering=null,fbSaveTimer=null,fbLeaderAt=0,fbLeaderRows=null,fbLeaderFetchAt=0,fbSyncWarned=false;
const FB_SYNC_FIELDS=["marks","selMarks","read","markDates","mistakes","doubts","exam","activity","dailyTarget","bonusXp","quizCorrect","visitDays","testHistory","favBooks","lastRead","seenDailyDate","fontScale","dark"];
function fbInit(){
 try{
  if(typeof firebase==="undefined"||!firebase.initializeApp)return false;
  if(!firebase.apps.length)firebase.initializeApp(FB_CONFIG);
  fbAuth=firebase.auth();fbDb=firebase.firestore();
  fbAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(()=>{});
  fbAuth.onAuthStateChanged(u=>{
   if(u){if(!fbUser||fbUser.uid!==u.uid)enterFirebaseUser(u);}
   else fbUser=null;
  });
  return true;
 }catch(e){fbAuth=null;fbDb=null;return false;}
}
function fbReady(){return !!(fbAuth&&fbDb);}
function fbErrMsg(e){
 const c=(e&&e.code)||"";
 if(c.includes("email-already-in-use"))return "⚠️ This email is already registered. Please LOG IN.";
 if(c.includes("wrong-password")||c.includes("invalid-credential")||c.includes("invalid-login-credentials"))return "⚠️ Wrong email or password. Try again.";
 if(c.includes("user-not-found"))return "⚠️ No account with this email. Please SIGN UP first.";
 if(c.includes("weak-password"))return "⚠️ Password is too weak. Use at least 6 characters with a letter and a number.";
 if(c.includes("invalid-email"))return "⚠️ Enter a valid email, like name@gmail.com.";
 if(c.includes("too-many-requests"))return "⚠️ Too many tries. Wait a few minutes and try again.";
 if(c.includes("popup-closed")||c.includes("cancelled-popup"))return "⚠️ Google sign-in was closed. Try again.";
 if(c.includes("unauthorized-domain"))return "⚠️ This site is not allowed for Google sign-in yet. Use email login.";
 if(c.includes("operation-not-allowed"))return "⚠️ This login method is not enabled yet. Try email login.";
 return "⚠️ Login failed. Check your internet and try again.";
}
function fbIsNetworkErr(e){const c=(e&&e.code)||"";
 return c.includes("network-request-failed")||c.includes("unavailable")||c.includes("internal-error")||!navigator.onLine;}
function demoFallback(v,why){
 /* Old on-device accounts only — clearly labelled, never shown as cloud. */
 const reg=users();
 if(authMode==="signup"){
  if(reg[v.email]&&reg[v.email].pass!==v.pass){$("liMsg").textContent="⚠️ This email is already registered on this device. Please LOG IN.";setAuthMode("login");$("liEmail").value=v.email;return;}
  reg[v.email]={name:v.name,pass:v.pass};localStorage.setItem("dailyca_users",JSON.stringify(reg));
  loadUser(v.name,v.email);
 }else{
  const u=reg[v.email];
  if(!u){$("liMsg").textContent="⚠️ Firebase is unreachable and no demo account exists on this device. Check internet, or SIGN UP for a demo account.";return;}
  if(u.pass!==v.pass){$("liMsg").textContent="⚠️ Wrong password. Try again.";$("liPass").focus();return;}
  loadUser(u.name,v.email);
 }
 S.demo=true;save();
 toast("⚠️ "+why+" — Offline Demo mode: progress saves on this device only, not synced.");
}
function unionArr(a,b,keyFn){const out=[],seen=new Set();
 [...(a||[]),...(b||[])].forEach(x=>{const k=keyFn?keyFn(x):JSON.stringify(x);
  if(!seen.has(k)){seen.add(k);out.push(x);}});return out;}
function mergeIdMap(local,remote){const out={};
 const keys=new Set([...Object.keys(local||{}),...Object.keys(remote||{})]);
 keys.forEach(k=>{out[k]=unionArr((local||{})[k],(remote||{})[k],
   x=>(x&&typeof x==="object")?(x.id+"|"+x.text):String(x));});
 return out;}
function mergeRemoteState(r){
 if(!r||typeof r!=="object")return;
 ensureState();
 S.marks=mergeIdMap(S.marks,r.marks);
 S.selMarks=mergeIdMap(S.selMarks,r.selMarks);
 S.read=mergeIdMap(S.read,r.read);
 S.doubts=mergeIdMap(S.doubts,r.doubts);
 const md={...(r.markDates||{})};
 Object.entries(S.markDates||{}).forEach(([k,v])=>{
  const rv=md[k];
  if(!rv||((v.stage||0)>(rv.stage||0))||String(v.last||"")>String(rv.last||""))md[k]=v;});
 S.markDates=md;
 S.mistakes=unionArr(S.mistakes,r.mistakes,m=>String(m.q||m.question||JSON.stringify(m)).slice(0,200));
 S.testHistory=unionArr(S.testHistory,r.testHistory,h=>[h.date,h.subject,h.pct,h.score].join("|"));
 S.visitDays=unionArr(S.visitDays,r.visitDays,x=>String(x));
 S.favBooks=unionArr(S.favBooks,r.favBooks,x=>String(x));
 S.quizCorrect=Math.max(S.quizCorrect||0,r.quizCorrect||0);
 S.bonusXp=Math.max(S.bonusXp||0,r.bonusXp||0);
 if(r.exam&&r.exam.date&&!(S.exam&&S.exam.date))S.exam=r.exam;
 if(r.activity&&(!S.activity||String(r.activity.date)>String(S.activity.date)))S.activity=r.activity;
 if(r.dailyTarget&&(!S.dailyTarget||String(r.dailyTarget.date)>String(S.dailyTarget.date)))S.dailyTarget=r.dailyTarget;
 if(r.lastRead&&r.lastRead.title&&!S.lastRead)S.lastRead=r.lastRead;
 if(r.seenDailyDate&&(!S.seenDailyDate||r.seenDailyDate>S.seenDailyDate))S.seenDailyDate=r.seenDailyDate;
 if(validPhoto(r.photo)&&!S.photo)S.photo=r.photo;
 ensureState();
}
function syncPayload(){
 const st={};FB_SYNC_FIELDS.forEach(k=>{if(S[k]!==undefined)st[k]=S[k];});
 if(validPhoto(S.photo)&&S.photo.length<700000)st.photo=S.photo; /* Firestore doc limit ~1MB */
 return {name:S.user||"",email:S.email||"",xp:xp(),streak:streakInfo(),state:st,
  updatedAt:firebase.firestore.FieldValue.serverTimestamp()};
}
async function cloudSaveNow(){
 if(!fbReady()||!fbUser||S.demo)return;
 const uid=fbUser.uid;
 try{
  await fbDb.collection("users").doc(uid).set(syncPayload(),{merge:true});
  fbSyncWarned=false;
  if(Date.now()-fbLeaderAt>30000){
   fbLeaderAt=Date.now();
   await fbDb.collection("leaderboard").doc(uid).set(
    {name:S.user||"Student",xp:xp(),streak:streakInfo(),
     updated:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});
  }
 }catch(e){
  if(!fbSyncWarned){fbSyncWarned=true;
   toast("⚠️ Cloud sync pending — progress is safe on this device and will sync when possible.");}
 }
}
function scheduleCloudSave(){
 if(!fbReady()||!fbUser||S.demo)return;
 clearTimeout(fbSaveTimer);
 fbSaveTimer=setTimeout(()=>{cloudSaveNow();},1500);
}
async function enterFirebaseUser(u,nameHint){
 if(fbEntering===u.uid)return;fbEntering=u.uid;
 try{
  fbUser=u;
  const email=(u.email||"").toLowerCase();
  const name=nameHint||u.displayName||(email?email.split("@")[0]:"Student");
  loadUser(name,email); /* local copy first: instant + offline-safe */
  S.demo=false;
  try{
   const snap=await fbDb.collection("users").doc(u.uid).get();
   if(snap.exists){
    const d=snap.data()||{};
    mergeRemoteState(d.state);
    if(d.name&&!nameHint)S.user=d.name;
   }
  }catch(e){
   toast("⚠️ Signed in, but cloud progress could not load yet (check Firestore rules). This device copy is in use.");
  }
  save();render();
  cloudSaveNow();fetchCloudContent();
 }finally{fbEntering=null;}
}
async function fbEmailAuth(v){
 const btn=$("loginGo");btn.disabled=true;const old=btn.textContent;btn.textContent="PLEASE WAIT…";
 try{
  if(authMode==="signup"){
   const cred=await fbAuth.createUserWithEmailAndPassword(v.email,v.pass);
   try{await cred.user.updateProfile({displayName:v.name});}catch(e){}
   let verifySent=false;
   try{await cred.user.sendEmailVerification();verifySent=true;}catch(e){}
   await enterFirebaseUser(cred.user,v.name);
   toast(verifySent
    ?"✉️ Verification email sent to "+v.email+". Please verify your email (check inbox/spam)."
    :"⚠️ Account created, but verification email could not be sent. You can resend it later.");
  }else{
   const cred=await fbAuth.signInWithEmailAndPassword(v.email,v.pass);
   await enterFirebaseUser(cred.user);
  }
 }catch(e){
  if(fbIsNetworkErr(e))demoFallback(v,"Firebase unreachable");
  else{$("liMsg").textContent=fbErrMsg(e);
   if(((e&&e.code)||"").includes("email-already-in-use")){setAuthMode("login");$("liEmail").value=v.email;}}
 }finally{btn.disabled=false;btn.textContent=old;}
}
async function fbGoogleAuth(){
 if(!fbReady()){$("liMsg").textContent="⚠️ Firebase is unreachable. Use email login (demo mode) or check internet.";return;}
 const btn=$("googleGo");if(btn)btn.disabled=true;
 try{
  const provider=new firebase.auth.GoogleAuthProvider();
  const cred=await fbAuth.signInWithPopup(provider);
  await enterFirebaseUser(cred.user,cred.user.displayName||undefined);
 }catch(e){$("liMsg").textContent=fbErrMsg(e);}
 finally{if(btn)btn.disabled=false;}
}
async function fbSignOut(){
 clearTimeout(fbSaveTimer);
 try{await Promise.race([cloudSaveNow(),new Promise(r=>setTimeout(r,2500))]);}catch(e){}
 fbUser=null;fbLeaderRows=null;cloudDaily=[];cloudAnnouncement=null;if(S.tab==="admin")S.tab="dash";
 if(fbAuth){try{await fbAuth.signOut();}catch(e){}}
}
async function fetchCloudLeader(){
 if(!fbReady()||!fbUser)return null;
 if(fbLeaderRows&&Date.now()-fbLeaderFetchAt<60000)return fbLeaderRows;
 try{
  const qs=await fbDb.collection("leaderboard").orderBy("xp","desc").limit(20).get();
  fbLeaderRows=qs.docs.map(d=>{const x=d.data()||{};
   return {name:x.name||"Student",xp:x.xp||0,streak:x.streak||0,tests:0,best:0,
    me:d.id===fbUser.uid,photo:d.id===fbUser.uid?S.photo:null,cloud:true};});
  fbLeaderFetchAt=Date.now();
  return fbLeaderRows;
 }catch(e){return null;}
}

let authMode="login";
function users(){return JSON.parse(localStorage.getItem("dailyca_users")||"{}");}
function setAuthMode(m){authMode=m;const su=m==="signup";
 $("tabLogin").style.opacity=su?.55:1;$("tabSignup").style.opacity=su?1:.55;
 $("liName").style.display=su?"":"none";$("liPass2").style.display=su?"":"none";
 $("authTitle").textContent=su?"Create Your Account 🚀":"Welcome Back 👋";
 $("authSub").textContent=su?"Register once. Then login anytime with your email and password."
   :"Login with your registered email and password.";
 $("loginGo").textContent=su?"SIGN UP & START →":"LOG IN & START →";
 $("authHint").textContent=su?"Already registered? Tap LOG IN."
   :"New student? Tap SIGN UP to register first.";
 $("liMsg").textContent="";}
$("tabLogin").onclick=()=>setAuthMode("login");
$("tabSignup").onclick=()=>setAuthMode("signup");
function validateAuth(showMsg){
 const name=$("liName").value.trim(),email=$("liEmail").value.trim().toLowerCase(),
       pass=$("liPass").value,pass2=$("liPass2").value;
 const checks=[];
 if(authMode==="signup")checks.push(["liName",/^[A-Za-z][A-Za-z ]{2,}$/.test(name),"Name: at least 3 letters, letters only."]);
 checks.push(["liEmail",/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email),"Enter a valid email, like name@gmail.com."]);
 checks.push(["liPass",pass.length>=6&&/[A-Za-z]/.test(pass)&&/[0-9]/.test(pass),"Password: minimum 6 characters, with a letter and a number."]);
 if(authMode==="signup")checks.push(["liPass2",pass2.length>0&&pass2===pass,"Confirm password must match the password."]);
 let firstBad=null;
 checks.forEach(([id,ok,msg])=>{const el=$(id);el.classList.toggle("ok",ok);
   el.classList.toggle("err",!ok&&el.value.length>0);
   if(!ok&&!firstBad)firstBad=[id,msg];});
 if(firstBad){if(showMsg){$("liMsg").textContent="⚠️ "+firstBad[1];
   $(firstBad[0]).classList.add("err");$(firstBad[0]).focus();}return false;}
 return {name,email,pass};}
["liName","liEmail","liPass","liPass2"].forEach(id=>{$(id).addEventListener("input",()=>validateAuth(false));
 $(id).addEventListener("keydown",e=>{if(e.key==="Enter")$("loginGo").click();});});
$("loginGo").onclick=()=>{
 const v=validateAuth(true); if(!v)return;
 if(fbReady()){fbEmailAuth(v);return;}
 demoFallback(v,"Firebase unreachable");
};
{const g=$("googleGo");if(g)g.onclick=fbGoogleAuth;}
{const m=$("mobileGo");if(m)m.onclick=async()=>{
 const num=($("liMobile").value||"").replace(/\D/g,"").slice(-10);
 if(num.length!==10){$("liMsg").textContent="⚠️ Enter a valid 10-digit mobile number.";return;}
 if(!fbReady()){$("liMsg").textContent="⚠️ Mobile OTP needs internet/Firebase. Use email login.";return;}
 try{m.disabled=true;m.textContent="⏳ SENDING OTP…";
  window._recaptcha=window._recaptcha||new firebase.auth.RecaptchaVerifier("recaptchaBox",{size:"invisible"});
  const conf=await fbAuth.signInWithPhoneNumber("+91"+num,window._recaptcha);
  const code=prompt("Enter the OTP sent to +91 "+num);
  if(!code){m.disabled=false;m.textContent="📱 Login with Mobile OTP";return;}
  await conf.confirm(code);
 }catch(e){$("liMsg").textContent="⚠️ Mobile OTP failed. Phone login may not be enabled yet — use email/Google login.";
  m.disabled=false;m.textContent="📱 Login with Mobile OTP";}};}
fbInit();
setAuthMode("login");
{const _lo=$("logoutBtn");if(_lo)_lo.onclick=doLogout;}
render();

function renderCourses(){
 let p=$("panel-courses");
 if(!p){p=document.createElement("section");p.id="panel-courses";p.className="panel";
   document.querySelector("main").appendChild(p);}
 const c=COURSES[S.course||0];
 p.innerHTML=`<h2>🎓 Courses — choose your exam</h2>
 <div class="sub">Each course is separate. Tap one course to see only its pattern, subjects and easy points.</div>
 <div class="grid">${COURSES.map((x,i)=>`<div class="cat-card" data-i="${i}" style="background:linear-gradient(145deg,${x.color},${x.color2});${i===(S.course||0)?'outline:3px solid #ffd700':''}">${x.icon}<br>${x.name}<small>${x.subjects.length} subjects</small></div>`).join("")}</div>
 <div class="sub" style="text-align:center;margin-top:14px">${c.about}</div>
 ${mindMapHtml(courseTree(c),"course-"+(S.course||0),c.name+" Mind Map")}
 <h2 style="font-size:16px;margin:16px 0 6px">Exam Pattern</h2>
 ${c.pattern.map(x=>`<div class="flash" style="margin:8px 0">• ${x}</div>`).join("")}
 <h2 style="font-size:16px;margin:16px 0 6px">Subjects in this course</h2>
 <div>${c.subjects.map(x=>`<span class="chip" style="border:2px solid ${c.color};color:${c.color}">${x}</span>`).join(" ")}</div>
 <h2 style="font-size:16px;margin:16px 0 6px">${c.name} Easy Points</h2>
 ${c.points.map((pt,j)=>pointCard({id:"course-"+(S.course||0)+"-"+j,si:9,cat:c.name.toUpperCase(),color:c.color,text:pt[0],trick:pt[1]})).join("")}`;
 p.querySelectorAll(".cat-card").forEach(x=>x.onclick=()=>{pushHist();S.course=+x.dataset.i;save();render();});
 bindMM("#panel-courses");bindPoints("#panel-courses");
}

function renderAchieve(){
 const readN=Object.values(S.read).reduce((a,b)=>a+b.length,0);
 const markN=Object.values(S.marks).reduce((a,b)=>a+b.length,0);
 const badges=[
  ["🌱","First Step","Read your first point",readN>=1,readN+"/1 points read"],
  ["📖","Reader","Read 10 points",readN>=10,readN+"/10 points read"],
  ["🖍️","Highlighter","Highlight 5 points into My Book",markN>=5,markN+"/5 highlights"],
  ["📕","Book Builder","Highlight 15 points into My Book",markN>=15,markN+"/15 highlights"],
  ["🧠","Quiz Star","Answer 5 quiz questions correctly",S.quizCorrect>=5,S.quizCorrect+"/5 correct"],
  ["⭐","XP Hunter","Earn 200 XP",xp()>=200,xp()+"/200 XP"],
  ["🏆","Subject Master","Reach 50% overall progress",overall()>=50,overall()+"%/50% progress"],
  ["👑","Champion","Reach 100% overall progress",overall()>=100,overall()+"%/100% progress"]];
 const won=badges.filter(b=>b[3]).length;
 $("panel-achieve").innerHTML=`<h2>🏆 Achievements</h2>
 <div class="sub">You unlocked <b>${won} of ${badges.length}</b> badges. Tap any badge to see how to unlock it.</div>
 <div class="grid">${badges.map((b,i)=>`<div class="cat-card" data-i="${i}" style="background:linear-gradient(145deg,${b[3]?'#ffb300,#ff6f00':'#616161,#424242'});opacity:${b[3]?1:.65}">${b[0]}<br>${b[1]}<small>${b[3]?'✅ Unlocked':'🔒 Locked'}</small></div>`).join("")}</div>
 <div class="card" id="badgeDetail" style="margin-top:18px;text-align:center">Tap a badge above 👆</div>`;
 document.querySelectorAll("#panel-achieve .cat-card").forEach(c=>c.onclick=()=>{
  const b=badges[+c.dataset.i];
  $("badgeDetail").innerHTML=`<div style="font-size:40px">${b[0]}</div><b>${b[1]}</b>
   <div class="sub">${b[2]}</div><div><b>${b[3]?'✅ Unlocked!':'🔒 Progress: '+b[4]}</b></div>`;});
}

function renderSearch(){
 $("panel-search").innerHTML=`<h2>🔍 Search</h2>
 <div class="sub">Search subjects, daily current affairs, courses and NCERT books.</div>
 <input id="searchBox" placeholder="Type here... example: Article 21, BRICS, Polity, NDA"
  style="width:100%;padding:14px;border-radius:14px;border:2px solid #7c4dff;font-size:15px;box-sizing:border-box">
 <div id="searchResults" style="margin-top:16px"></div>`;
 const box=$("searchBox");box.focus();
 box.oninput=()=>{
  const q=box.value.trim().toLowerCase();const out=[];
  if(q.length<2){$("searchResults").innerHTML="";return;}
  SUBJECTS.forEach((s,si)=>s.points.forEach((p,j)=>{
   if((s.name+" "+p[0]+" "+p[1]).toLowerCase().includes(q))
    out.push({id:si+"-"+j,si,cat:s.name.toUpperCase(),color:s.color,text:p[0],trick:p[1]});}));
  mergedDaily().forEach((d,di)=>d.points.forEach((p,j)=>{
   if((d.date+" "+p[1]+" "+p[2]).toLowerCase().includes(q))
    out.push({id:"daily-"+(d.iso||di)+"-"+j,si:p[0],cat:p[1]+" • "+d.date,color:SUBJECTS[p[0]].color,text:p[2],trick:p[3]});}));
  COURSES.forEach((c,ci)=>{if((c.name+" "+c.about+" "+c.subjects.join(" ")).toLowerCase().includes(q))
   out.push({id:"course-"+ci+"-0",si:9,cat:"COURSE",color:c.color,text:c.icon+" "+c.name+" — "+c.about,trick:c.subjects.join(", ")});});
  Object.entries(CATALOG).forEach(([cls,books])=>books.forEach(b=>{
   const m=bookMeta(cls,b[1]);
   if((cls+" "+b[0]+" "+b[1]+" "+editionLabel(m)).toLowerCase().includes(q))
    out.push({id:"book-"+cls+"-"+b[1],si:0,cat:"NCERT BOOK",color:"#7c4dff",
     text:"📚 "+cls+" • "+b[0]+" — "+b[1],trick:editionLabel(m)+" • Open NCERT Library to read this book"});
   if(m)m.chapters.forEach((t,ci)=>{
    if(t.toLowerCase().includes(q))
     out.push({id:"book-"+cls+"-"+b[1]+"-ch"+ci,si:0,cat:"NCERT CHAPTER",color:"#ef6c00",
      text:"📖 "+cls+" • "+b[1]+" — Ch "+(ci+1)+": "+t,
      trick:editionLabel(m)+(m.ready?" • Full content ready":" • Chapter being prepared")});});}));
  $("searchResults").innerHTML=out.length?
   `<div class="sub">${out.length} result(s) found. Tap a point to highlight it into My Book.</div>`+
   out.slice(0,30).map(pointCard).join("")
   :`<div class="card">No results for "${box.value}". Try another word.</div>`;
  bindPoints("#searchResults");};}

function renderLeader(){
 let p=$("panel-leader");
 if(!p){p=document.createElement("section");p.id="panel-leader";p.className="panel";
  document.querySelector(".content")?.appendChild(p)||document.body.appendChild(p);}
 const rows=[];
 const us=users();
 Object.keys(us).forEach(email=>{
  let st=null;try{st=JSON.parse(localStorage.getItem("dailyca_"+email)||"null");}catch(e){}
  const name=(st&&st.user)||us[email].name||email;
  let xpN=0,tests=0,best=0;
  if(st){const r=Object.values(st.read||{}).reduce((a,b)=>a+b.length,0);
   const m=Object.values(st.marks||{}).reduce((a,b)=>a+b.length,0);
   xpN=r*5+m*10+(st.quizCorrect||0)*20;
   tests=(st.testHistory||[]).length;
   best=(st.testHistory||[]).reduce((a,h)=>Math.max(a,h.pct||0),0);}
  rows.push({name,email,xp:xpN,tests,best,me:email===S.email,photo:(st&&validPhoto(st.photo))?st.photo:(validPhoto(us[email].photo)?us[email].photo:null)});
 });
 if(!rows.find(r=>r.me))rows.push({name:S.user,email:S.email,xp:xp(),tests:(S.testHistory||[]).length,best:(S.testHistory||[]).reduce((a,h)=>Math.max(a,h.pct||0),0),me:true,photo:S.photo});
 rows.sort((a,b)=>b.xp-a.xp);
 if(typeof fbUser!=="undefined"&&fbUser&&!fbLeaderRows&&Date.now()-fbLeaderFetchAt>60000){
  fbLeaderFetchAt=Date.now();
  fetchCloudLeader().then(cr=>{if(cr&&cr.length&&S.tab==="leader")renderLeader();});
 }
 const cloudRows=(typeof fbLeaderRows!=="undefined"&&fbLeaderRows&&fbLeaderRows.length)?fbLeaderRows:null;
 const showRows=cloudRows||rows;
 const medals=["🥇","🥈","🥉"];
 p.innerHTML=`<h2>🥇 Leaderboard</h2>
 <div class="sub">Top students by XP. Read points, highlight, and score well in tests to climb up!</div>
 ${showRows.map((r,i)=>`<div class="card" style="display:flex;justify-content:space-between;align-items:center;${r.me?'border:2px solid #ff8f00!important;background:#fff3e0!important':''}">
  <div style="display:flex;align-items:center;gap:12px">${avatarHtml(r.photo,r.name,44)}
  <div><b>${medals[i]||"#"+(i+1)} ${escHtml(r.name)}${r.me?" (You)":""}</b>
  <div class="sub">${r.cloud?("🔥 "+(r.streak||0)+" day streak"):("Tests taken: "+r.tests+" • Best score: "+r.best+"%")}</div></div></div>
  <div style="font-size:20px;font-weight:900;color:#ef6c00">${r.xp} XP ⭐</div></div>`).join("")}
 <div class="sub">${cloudRows?"🌍 All ConceptBook students, top 20 by XP. Your XP syncs to the cloud automatically.":"Leaderboard shows students registered on this device. Sign in with Firebase to see all students everywhere."}</div>`;
}

function renderDoubts(){
 let p=$("panel-doubts");
 if(!p){p=document.createElement("section");p.id="panel-doubts";p.className="panel";
  document.querySelector(".content")?.appendChild(p)||document.body.appendChild(p);}
 S.doubts=S.doubts||{};
 const all=allPoints();ensureBooksForIds(Object.values(S.doubts).flat());
 let html=`<h2>🔖 My Doubts</h2><div class="sub">Points you marked as doubt, separate by subject. Revise and unmark when clear.</div>`;
 let any=false;
 SUBJECTS.forEach((sub,si)=>{const ids=S.doubts[si]||[];if(!ids.length)return;any=true;
  html+=`<h3>${sub.icon} ${sub.name}</h3>`+ids.map(id=>{const pt=all.find(x=>x.id===id)||resolveBookPoint(id,si);
   return pt?pointCard(pt):"";}).join("");});
 if(!any)html+=`<div class="card">No doubts yet. Tap 🔖 Mark Doubt on any point while reading.</div>`;
 p.innerHTML=html;bindPoints("#panel-doubts");
}

/* ===== Phase 2: PYQ + Mock Test ===== */
function examPanel(id,title){let p=$(id);
 if(!p){p=document.createElement("section");p.id=id;p.className="panel";
  document.querySelector(".content")?.appendChild(p)||document.body.appendChild(p);}return p;}
function runExam(p,opts){
 // opts: {title,sub,questions:[{q,opts,ans,exp,tag,subject}],stateKey,negative}
 const K=opts.stateKey;S[K]=S[K]||{started:false,done:false,qi:0,answers:[],qs:null};
 const st=S[K];
 if(!st.started&&!st.done){
  p.innerHTML=`<h2>${opts.title}</h2><div class="sub">${opts.sub}</div>
  <div class="card" style="text-align:center;padding:28px">
   <div style="text-align:left;max-width:460px;margin:0 auto;line-height:2;font-size:14px">
   <b>📋 Instructions — read first:</b><br>
   1️⃣ Total <b>${opts.count} questions</b>.${opts.negative?` Correct = <b>+1</b>, Wrong = <b>-0.25</b> (negative marking).`:""}<br>
   2️⃣ Choose one answer, press <b>Next</b>. You can go back with Previous.<br>
   3️⃣ After last question press <b>SUBMIT</b>. Only then answers are checked.<br>
   4️⃣ Result shows score, mistakes with explanations${opts.negative?" and subject-wise analysis":""}.</div>
   <button class="gold-btn" id="${K}Start" style="max-width:300px">▶️ START</button></div>
   ${opts.extra||""}`;
  $(K+"Start").onclick=()=>{pushHist();st.qs=opts.makeQuestions();st.started=true;st.done=false;st.qi=0;st.answers=[];save();render();};
  return;
 }
 const qs=st.qs||[];
 if(st.done){
  let correct=0,wrong=0,skip=0;const bySub={};
  qs.forEach((it,i)=>{const a=st.answers[i];
   bySub[it.subject]=bySub[it.subject]||{c:0,t:0};bySub[it.subject].t++;
   if(a==null)skip++;else if(a===it.ans){correct++;bySub[it.subject].c++;}else wrong++;});
  const score=opts.negative?(correct-wrong*0.25):correct;
  p.innerHTML=`<h2>${opts.title} — Result</h2>
  <div class="card" style="text-align:center;padding:24px">
   <div style="font-size:34px;font-weight:900;color:#ef6c00">${score} / ${qs.length}</div>
   <div>✅ Correct: ${correct} &nbsp; ❌ Wrong: ${wrong} &nbsp; ⏭️ Skipped: ${skip}${opts.negative?` &nbsp; (Negative: -${(wrong*0.25).toFixed(2)})`:""}</div></div>
  ${opts.negative?`<div class="card"><b>📊 Subject-wise Analysis</b>${Object.keys(bySub).map(k=>`<div style="margin:8px 0;font-size:13px">${k} — <b>${bySub[k].c}/${bySub[k].t}</b><div class="prog-track"><div class="prog-fill" style="width:${bySub[k].t?bySub[k].c/bySub[k].t*100:0}%;background:#ff8f00"></div></div></div>`).join("")}</div>`:""}
  <h3>❌ Mistakes & Explanations</h3>
  ${qs.map((it,i)=>st.answers[i]===it.ans?`<div class="card" style="border-left:6px solid #43a047!important"><b>Q${i+1}. ${it.q}</b> ${it.tag?`<span class="chip">${it.tag}</span>`:""}<br>✅ <b>${it.opts[it.ans]}</b></div>`
   :`<div class="card" style="border-left:6px solid #e53935!important"><b>Q${i+1}. ${it.q}</b> ${it.tag?`<span class="chip">${it.tag}</span>`:""}<br>
     Your answer: <b style="color:#c62828">${st.answers[i]==null?"Skipped":it.opts[st.answers[i]]}</b><br>
     Correct: <b style="color:#2e7d32">${it.opts[it.ans]}</b><br>💡 ${it.exp||""}</div>`).join("")}
  <button class="btn" id="${K}Again">🔄 Take Again</button> <button class="btn ghost" id="${K}Mistakes">❌ Open Mistake Book</button>`;
  const mb=$(K+"Mistakes");if(mb)mb.onclick=()=>{pushHist();S.tab="mistakes";save();render();};
  $(K+"Again").onclick=()=>{st.started=false;st.done=false;st.qi=0;st.answers=[];st.qs=null;save();render();};
  return;
 }
 const it=qs[st.qi];const last=st.qi===qs.length-1;
 p.innerHTML=`<h2>${opts.title}</h2>
 <div style="font-size:13px;font-weight:900;color:#ef6c00">Question ${st.qi+1} / ${qs.length} ${it.subject?"• "+it.subject:""} ${it.tag?"• "+it.tag:""}</div>
 <div style="font-size:17px;font-weight:900;margin:10px 0">Q${st.qi+1}. ${it.q}</div>
 ${it.opts.map((o,i)=>`<button class="quiz-opt" data-i="${i}" style="${st.answers[st.qi]===i?'border-color:#ff8f00;background:#ffe0b2;font-weight:900':''}">${o}</button>`).join("")}
 <div class="row" style="margin-top:12px">
 ${st.qi>0?`<button class="btn ghost" id="${K}Prev">← Previous</button>`:""}
 <button class="btn" id="${K}Next">${last?"✅ SUBMIT":"Next Question →"}</button></div>
 <div class="sub">Answered: ${st.answers.filter(a=>a!=null).length} / ${qs.length}</div>`;
 p.querySelectorAll(".quiz-opt").forEach(b=>b.onclick=()=>{st.answers[st.qi]=+b.dataset.i;save();render();});
 const pv=$(K+"Prev");if(pv)pv.onclick=()=>{st.qi--;save();render();};
 $(K+"Next").onclick=()=>{if(st.qi<qs.length-1)st.qi++;
  else{pushHist();st.done=true;st.started=false;
   const correct=qs.reduce((a,q,i)=>a+(st.answers[i]===q.ans?1:0),0);
   S.quizCorrect+=correct;
   recordMistakes(qs.map((q,i)=>({q:q.q,opts:q.opts,ans:q.ans,exp:q.exp||"",subject:q.subject||opts.title,tag:q.tag||"",your:st.answers[i]==null?null:st.answers[i]})),opts.title.replace(/[^A-Za-z ]/g,"").trim());
   addQuizActivity(qs.length);
   S.testHistory=S.testHistory||[];
   S.testHistory.push({date:new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}),
    subject:opts.title.replace(/[^A-Za-z ]/g,"").trim(),score:correct,total:qs.length,
    pct:Math.round(correct/qs.length*100)});}
  save();render();};
}
function renderMock(){
 const p=examPanel("panel-mock");
 runExam(p,{title:"🎯 Mock Test",sub:"Full exam feeling: mixed subjects, negative marking.",
  count:20,negative:true,stateKey:"mockState",
  makeQuestions:()=>{let pool=[];
   SUBJECTS.forEach(s=>s.quiz.forEach(q=>pool.push({q:q[0],opts:q[1],ans:q[2],exp:q[3]||"",subject:s.name})));
   pool.sort(()=>Math.random()-0.5);return pool.slice(0,20);}});
}
function renderPyq(){
 const p=examPanel("panel-pyq");
 S.pyqSubject=S.pyqSubject||0;
 const sub=SUBJECTS[S.pyqSubject];
 const list=(typeof PYQ!=="undefined"&&PYQ[sub.name])||[];
 const chipsHtml=`<div class="chips">${chips(S.pyqSubject,"pyqs",SUBJECTS)}</div>`;
 if(!list.length){p.innerHTML=`<h2>📜 Previous Year Questions</h2>${chipsHtml}<div class="card">PYQ for ${sub.name} are being added. Try another subject.</div>`;}
 else{
  runExam(p,{title:"📜 "+sub.name+" PYQ",sub:"Real previous-year pattern questions, only "+sub.name+".",
   count:list.length,negative:false,stateKey:"pyqState"+S.pyqSubject,extra:chipsHtml,
   makeQuestions:()=>list.map(q=>({q:q[0],opts:q[1],ans:q[2],exp:q[3]||"",tag:q[4]||"",subject:sub.name}))});
  // subject chips also on instruction screen are inside extra; add selector on top for other states
  if(!p.querySelector("[data-pyqs]"))p.insertAdjacentHTML("afterbegin",chipsHtml);
 }
 p.querySelectorAll("[data-pyqs]").forEach(b=>b.onclick=()=>{pushHist();S.pyqSubject=+b.dataset.pyqs;save();render();});
}

/* ===== Text-selection highlight: only selected part ===== */
function toast(msg,undoFn){let t=document.getElementById("toast");
 if(!t){t=document.createElement("div");t.id="toast";document.body.appendChild(t);}
 t.innerHTML="";const span=document.createElement("span");span.textContent=msg;t.appendChild(span);
 if(undoFn){const u=document.createElement("button");u.className="toast-undo";u.textContent="↩️ Undo";
  u.onclick=()=>{t.classList.remove("show");undoFn();};t.appendChild(u);}
 t.classList.add("show");
 clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),undoFn?6000:2600);}
/* Selection options: Highlight / Notes / Copy, anywhere in reading content.
   Root-cause fixes vs old code: (1) old handler bailed unless selection was
   inside .read-point, so full-chapter text got nothing; (2) a drag ending
   on a clickable card fired click -> toggle/render, wiping the selection. */
(function(){
 let downX=0,downY=0,selTimer=null,curRange=null,isDown=false;
 const CA_SI=(()=>{const i=SUBJECTS.findIndex(x=>/current affairs/i.test(x.name));return i>-1?i:0;})();
 function closePop(){const p=document.getElementById("selPop");if(p)p.remove();curRange=null;}
 function subjectFor(el){
  const pt=el.closest("[data-si]");if(pt)return{si:+pt.dataset.si,id:pt.dataset.id||null,point:pt.classList.contains("read-point")};
  if(S.tab==="subjects"&&S.subject!=null)return{si:S.subject,id:"subject-"+S.subject};
  if(S.tab==="ncert"&&S.book&&S.book.subject){
   const name=S.book.subject.toLowerCase();
   const i=SUBJECTS.findIndex(x=>name.includes(x.name.toLowerCase())||x.name.toLowerCase().includes(name));
   if(i>-1)return{si:i,id:"book-"+name.replace(/\W+/g,"-")};
  }
  if(S.tab==="book"&&S.bookSubject!=null)return{si:S.bookSubject,id:"mybook-"+S.bookSubject};
  if(S.tab==="revise"&&S.reviseSubject!=null)return{si:S.reviseSubject,id:"revise-"+S.reviseSubject};
  return{si:CA_SI,id:"note-"+CA_SI};
 }
 function contextFor(sel){
  const node=sel.anchorNode;const el=node&&(node.nodeType===1?node:node.parentElement);
  if(!el||!el.closest)return null;
  if(el.closest("#selPop,#sideMenu,.app-top,button,input,textarea,select"))return null;
  const main=el.closest("#main");if(!main)return null;
  const ctx=subjectFor(el);
  const full=el.closest(".full-content");
  if(full)ctx.id=(full.dataset.prefix||"book")+"-"+(full.dataset.ci||0)+"-full";
  if(!ctx.id)ctx.id="note-"+ctx.si;
  return ctx;
 }
 function saveSel(ctx,text,kind){
  ensureState();const si=ctx.si,id=ctx.id;
  S.selMarks=S.selMarks||{};S.selMarks[si]=S.selMarks[si]||[];
  const skey=selRevKey(si,{id,text});
  const existing=S.selMarks[si].findIndex(m=>m.id===id&&m.text===text);
  if(existing>-1){
   const prev=S.markDates[skey]?JSON.parse(JSON.stringify(S.markDates[skey])):null;
   S.selMarks[si].splice(existing,1);delete S.markDates[skey];save();
   if(ctx.point)render();
   toast("🗑️ Removed from My Book → "+SUBJECTS[si].name+" book",()=>{
    S.selMarks[si].splice(existing,0,{id,text});if(prev)S.markDates[skey]=prev;save();render();
    toast("↩️ Undo done — highlight restored");});
   return;
  }
  S.selMarks[si].push({id,text});markAdded(skey);
  if(ctx.point){S.read[si]=S.read[si]||[];if(!S.read[si].includes(id))S.read[si].push(id);}
  if(String(id).startsWith("daily-"))recordCaActivity(id);
  save();if(ctx.point)render();
  toast((kind==="notes"?"📝 Added to Notes (My Book) → ":"✅ Highlight added to My Book → ")+SUBJECTS[si].name+" book",()=>{
   S.selMarks[si]=S.selMarks[si].filter(m=>!(m.id===id&&m.text===text));delete S.markDates[skey];save();render();
   toast("↩️ Undo done — removed from My Book");});
 }
 function copyText(text){
  const done=()=>toast("📋 Copied!");
  const fallback=()=>{const ta=document.createElement("textarea");ta.value=text;
   ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);
   ta.select();try{document.execCommand("copy");done();}catch(e){toast("⚠️ Copy failed — long-press to copy.");}
   ta.remove();};
  if(navigator.clipboard&&navigator.clipboard.writeText)
   navigator.clipboard.writeText(text).then(done).catch(fallback);
  else fallback();
 }
 function place(pop,range){
  const r=range.getBoundingClientRect();
  const w=pop.offsetWidth,h=pop.offsetHeight;
  let left=Math.min(Math.max(8,r.left+r.width/2-w/2),window.innerWidth-w-8);
  let top=r.top-h-10;if(top<8)top=r.bottom+10;
  pop.style.left=left+"px";pop.style.top=top+"px";
 }
 function showPop(){
  const sel=window.getSelection();if(!sel||sel.isCollapsed)return;
  const text=sel.toString().trim();if(text.length<3)return;
  const ctx=contextFor(sel);if(!ctx)return;
  let range;try{range=sel.getRangeAt(0);}catch(e){return;}
  closePop();curRange=range.cloneRange();
  ensureState();
  const already=((S.selMarks&&S.selMarks[ctx.si])||[]).some(m=>m.id===ctx.id&&m.text===text);
  const pop=document.createElement("div");pop.id="selPop";
  pop.innerHTML=(already
    ?'<button class="sel-opt" data-act="remove">🗑️ Remove from My Book</button>'
    :'<button class="sel-opt" data-act="highlight">🖍️ Highlight &amp; Add to My Book</button>'
     +'<button class="sel-opt" data-act="notes">📝 Add to Notes</button>')
   +'<button class="sel-opt" data-act="copy">📋 Copy</button>'
   +'<button class="sel-opt sel-close" data-act="close" title="Close">✖</button>';
  document.body.appendChild(pop);place(pop,range);
  pop.addEventListener("mousedown",e=>e.preventDefault()); /* keep selection alive */
  pop.addEventListener("touchstart",e=>e.stopPropagation(),{passive:true});
  pop.querySelectorAll(".sel-opt").forEach(b=>b.onclick=e=>{
   e.preventDefault();e.stopPropagation();const act=b.dataset.act;
   closePop();
   if(act==="close")return;
   if(act==="copy"){copyText(text);return;}
   saveSel(ctx,text,act==="notes"?"notes":"highlight");
   if(window.getSelection)window.getSelection().removeAllRanges();
  });
 }
 function schedule(){clearTimeout(selTimer);selTimer=setTimeout(()=>{if(!isDown)showPop();},60);}
 document.addEventListener("mouseup",e=>{isDown=false;if(e.target.closest&&e.target.closest("#selPop"))return;schedule();});
 document.addEventListener("touchend",e=>{if(e.target.closest&&e.target.closest("#selPop"))return;
  isDown=false;clearTimeout(selTimer);selTimer=setTimeout(showPop,350);},{passive:true});
 document.addEventListener("selectionchange",()=>{
  const sel=window.getSelection();
  if(!sel||sel.isCollapsed||sel.toString().trim().length<3){closePop();return;}
  clearTimeout(selTimer);selTimer=setTimeout(()=>{if(!isDown)showPop();},450);});
 document.addEventListener("mousedown",e=>{
  isDown=true;downX=e.clientX;downY=e.clientY;
  if(!(e.target.closest&&e.target.closest("#selPop")))closePop();});
 document.addEventListener("touchstart",e=>{
  isDown=true;if(e.touches&&e.touches[0]){downX=e.touches[0].clientX;downY=e.touches[0].clientY;}
  if(!(e.target.closest&&e.target.closest("#selPop")))closePop();},{passive:true});
 /* A drag-select must never trigger the card's click (toggle/render). */
 document.addEventListener("click",e=>{
  if(!e.detail)return; /* keyboard/programmatic clicks pass */
  const moved=Math.hypot(e.clientX-downX,e.clientY-downY);
  const selTxt=(window.getSelection?window.getSelection().toString().trim():"");
  const inCard=e.target.closest&&e.target.closest(".read-point,[data-doubt],[data-mm],.tree-ch,.tree-tp,.book-card,#main .card");
  if(moved>6||(selTxt.length>=3&&inCard)){
   if(e.target.closest&&e.target.closest("#selPop"))return;
   e.preventDefault();e.stopPropagation();
  }},true);
 window.addEventListener("scroll",()=>{
  const pop=document.getElementById("selPop");
  if(pop&&curRange)place(pop,curRange);},{passive:true});
})();

/* Drag menu right edge to resize */
(function(){const m=document.getElementById("sideMenu");if(!m)return;
 const saved=localStorage.getItem("dailyca_menu_w");
 if(saved&&window.innerWidth>760)m.style.width=saved+"px";
 const h=document.createElement("div");h.id="menuDrag";h.title="Drag to resize menu";
 m.appendChild(h);
 let drag=false;
 h.addEventListener("mousedown",e=>{drag=true;e.preventDefault();});
 document.addEventListener("mousemove",e=>{if(!drag)return;
  const w=Math.max(170,Math.min(420,e.clientX));
  m.style.width=w+"px";localStorage.setItem("dailyca_menu_w",w);});
 document.addEventListener("mouseup",()=>drag=false);})();

/* Header: calendar, live clock, study stopwatch */
(function(){
 const dateEl=document.getElementById("hdrDateText"),clockEl=document.getElementById("hdrClock");
 function tick(){const n=new Date();
  if(dateEl)dateEl.textContent=n.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
  if(clockEl)clockEl.textContent="🕐 "+n.toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit",second:"2-digit",hour12:true});}
 tick();setInterval(tick,1000);
 const pop=document.getElementById("calPop"),btn=document.getElementById("hdrDate");
 function calHtml(){const n=new Date(),y=n.getFullYear(),m=n.getMonth();
  const first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();
  let h=`<div style="font-weight:900;text-align:center;margin-bottom:8px">📅 ${n.toLocaleDateString("en-IN",{month:"long",year:"numeric"})}</div><table><tr>${["Su","Mo","Tu","We","Th","Fr","Sa"].map(d=>`<th>${d}</th>`).join("")}</tr><tr>`;
  for(let i=0;i<first;i++)h+="<td></td>";
  for(let d=1;d<=days;d++){if((first+d-1)%7===0&&d>1)h+="</tr><tr>";
   h+=`<td class="${d===n.getDate()?"today":""}">${d}</td>`;}
  return h+"</tr></table>";}
 if(btn&&pop)btn.onclick=e=>{e.stopPropagation();closeHeaderUi();closeProfilePop();pop.innerHTML=calHtml();
  const show=pop.style.display==="none";pop.style.display=show?"block":"none";
  if(show){const r=btn.getBoundingClientRect();
   pop.style.top=(r.bottom+8)+"px";
   pop.style.right=Math.max(8,window.innerWidth-r.right)+"px";}};
 document.addEventListener("click",e=>{if(pop&&!pop.contains(e.target))pop.style.display="none";});
 let swSec=0,swTimer=null;const swT=document.getElementById("swTime"),swB=document.getElementById("swToggle"),swR=document.getElementById("swReset");
 const fmt=s=>String(Math.floor(s/3600)?Math.floor(s/3600)+":":"")+String(Math.floor(s%3600/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
 if(swB)swB.onclick=()=>{if(swTimer){clearInterval(swTimer);swTimer=null;swB.textContent="▶";}
  else{swTimer=setInterval(()=>{swSec++;if(swT)swT.textContent=fmt(swSec);},1000);swB.textContent="⏸";}};
 if(swR)swR.onclick=()=>{swSec=0;if(swT)swT.textContent="00:00";};
})();

/* Header Pomodoro: 25 min focus / 5 min break */
(function(){
 let left=25*60,mode="focus",timer=null;
 const t=document.getElementById("pmTime"),b=document.getElementById("pmToggle"),r=document.getElementById("pmReset");
 const fmt=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
 function show(){if(t)t.textContent=(mode==="focus"?"🎯 ":"☕ ")+fmt(left);}
 show();
 if(b)b.onclick=()=>{if(timer){clearInterval(timer);timer=null;b.textContent="🍅";return;}
  b.textContent="⏸";timer=setInterval(()=>{left--;
   if(left<0){if(mode==="focus"){mode="break";left=5*60;if(typeof toast==="function")toast("🎉 Focus done! 5 min break teesuko.");}
    else{mode="focus";left=25*60;if(typeof toast==="function")toast("☕ Break over — next 25 min focus start!");}}
   show();},1000);};
 if(r)r.onclick=()=>{left=mode==="focus"?25*60:5*60;show();};
})();

/* Header font size + dark mode */
(function(){ensureState();applyPrefs();updateExamChip();
 const dec=document.getElementById("fontDec"),inc=document.getElementById("fontInc"),dk=document.getElementById("darkToggle");
 if(dec)dec.onclick=()=>{S.fontScale=Math.max(0.85,Math.round(((S.fontScale||1)-0.1)*10)/10);savePrefs();};
 if(inc)inc.onclick=()=>{S.fontScale=Math.min(1.4,Math.round(((S.fontScale||1)+0.1)*10)/10);savePrefs();};
 if(dk)dk.onclick=()=>{S.dark=!S.dark;savePrefs();};
})();

/* ===== PWA: service worker + Install App ===== */
(function(){
 if("serviceWorker" in navigator){
  window.addEventListener("load",function(){
   navigator.serviceWorker.register("sw.js").catch(function(){});
  });
 }
 var deferredPrompt=null;
 var hdrBtn=document.getElementById("hdrInstall");
 var helpBtn=document.getElementById("helpInstall");
 var isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
 var isStandalone=window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;
 function showInstall(show){
  if(hdrBtn)hdrBtn.style.display=show?"":"none";
 }
 /* iOS has no install prompt: keep the Help button, explain the manual steps. */
 if(isIOS&&!isStandalone&&helpBtn)helpBtn.style.display="";
 window.addEventListener("beforeinstallprompt",function(e){
  e.preventDefault();
  deferredPrompt=e;
  if(!isStandalone)showInstall(true);
 });
 window.addEventListener("appinstalled",function(){
  deferredPrompt=null;
  showInstall(false);
  if(typeof toast==="function")toast("✅ ConceptBook app installed! Open it from your home screen.");
 });
 function installClick(){
  if(deferredPrompt){
   deferredPrompt.prompt();
   deferredPrompt.userChoice.then(function(choice){
    if(choice&&choice.outcome==="accepted")showInstall(false);
    deferredPrompt=null;
   }).catch(function(){deferredPrompt=null;});
   return;
  }
  if(isIOS){
   if(typeof toast==="function")toast("📱 iPhone: tap the Share button in Safari, then 'Add to Home Screen'.");
   return;
  }
  if(typeof toast==="function")toast("📱 Open your browser menu and tap 'Install app' / 'Add to Home screen'.");
 }
 if(hdrBtn)hdrBtn.onclick=installClick;
 if(helpBtn)helpBtn.onclick=installClick;
})();
