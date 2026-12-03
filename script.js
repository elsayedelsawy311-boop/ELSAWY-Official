const EMAIL='elsawye183@gmail.com';
const WHATSAPP='201004362483';
const translations={ar:{dir:'rtl',lang:'EN'},en:{dir:'ltr',lang:'عربي'}};
let currentLang='ar';
const langBtn=document.getElementById('langBtn');
function setLanguage(lang){currentLang=lang;document.documentElement.lang=lang;document.documentElement.dir=translations[lang].dir;document.querySelectorAll('[data-ar]').forEach(el=>{el.textContent=el.dataset[lang]});langBtn.textContent=translations[lang].lang;document.title=lang==='ar'?'ELSAWY | Web Studio':'ELSAWY | Web Studio';}
langBtn.addEventListener('click',()=>setLanguage(currentLang==='ar'?'en':'ar'));
const menuBtn=document.getElementById('menuBtn'),nav=document.getElementById('nav');menuBtn.addEventListener('click',()=>nav.classList.toggle('show'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('show')));
document.getElementById('year').textContent=new Date().getFullYear();
const projectData={
 ai:{ar:['أدوات وذكاء اصطناعي','مساحة أدوات رقمية تجمع واجهة مساعد ذكي، تنظيم المحادثات، وأدوات إنتاجية. يشمل التصور مشروع ELSAWY AI وCraftOS.','AI UI','Dashboard','JavaScript','Responsive'],en:['AI tools & workspace','A digital workspace concept combining an AI assistant interface, organized conversations and productivity tools. Includes ELSAWY AI and CraftOS concepts.','AI UI','Dashboard','JavaScript','Responsive']},
 academy:{ar:['منصة تعليمية','تصور لمنصة تعليم إلكتروني تعرض الدورات، مسارات التعلم، حسابات الطلاب ولوحة متابعة التقدم.','Education','Courses','Dashboard','Responsive'],en:['Education platform','An e-learning platform concept for courses, learning paths, student accounts and progress tracking.','Education','Courses','Dashboard','Responsive']},
 portfolio:{ar:['بورتفوليو شخصي','موقع شخصي لعرض نبذة عن صاحب العمل ومهاراته ومشاريعه وطرق التواصل معه بتصميم متجاوب.','Portfolio','Personal brand','HTML','CSS','JavaScript'],en:['Personal portfolio','A responsive personal website presenting an introduction, skills, selected projects and contact details.','Portfolio','Personal brand','HTML','CSS','JavaScript']},
 landing:{ar:['صفحات هبوط','نماذج صفحات تسويقية للمنتجات والأنشطة التجارية مع دعوة واضحة لاتخاذ إجراء.','Landing page','Business','Conversion','Responsive'],en:['Landing pages','Marketing page concepts for products and businesses, with clear calls to action.','Landing page','Business','Conversion','Responsive']},
 logos:{ar:['اللوجوهات والهوية','نماذج أولية لشعارات وأنظمة ألوان وخطوط تساعد العلامة التجارية على الظهور بشكل متناسق.','Branding','Logo concepts','Visual identity'],en:['Logos & identity','Logo, color-system and typography concepts that help a brand look consistent.','Branding','Logo concepts','Visual identity']},
 websites:{ar:['نماذج مواقع متنوعة','أفكار لمواقع متاجر وخدمات وشركات وصفحات تعريفية، قابلة للتخصيص حسب احتياج كل مشروع.','Web design','Business sites','UI concepts','Responsive'],en:['Website concepts','Concepts for stores, services, businesses and profile pages, customizable to each project.','Web design','Business sites','UI concepts','Responsive']}
};
const modal=document.getElementById('projectModal');
document.querySelectorAll('.project-card').forEach(card=>card.addEventListener('click',()=>{const d=projectData[card.dataset.project][currentLang];document.getElementById('modalTitle').textContent=d[0];document.getElementById('modalDesc').textContent=d[1];document.getElementById('modalEyebrow').textContent=currentLang==='ar'?'تفاصيل المشروع':'PROJECT DETAILS';document.getElementById('modalTags').innerHTML=d.slice(2).map(t=>`<span>${t}</span>`).join('');document.getElementById('projectPageLink').href='project.html?id='+card.dataset.project;modal.classList.add('open');modal.setAttribute('aria-hidden','false');}));
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
document.getElementById('modalClose').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
const glow=document.querySelector('.cursor-glow');window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');revealObserver.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.section-heading,.service-card,.project-card,.process-grid>div,.contact-panel').forEach(el=>{el.classList.add('reveal');revealObserver.observe(el)});
const style=document.createElement('style');style.textContent='.reveal{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}.reveal.revealed{opacity:1;transform:translateY(0)}';document.head.appendChild(style);

// Animated intro
const intro=document.getElementById('introScreen');
if(intro){const finish=()=>intro.classList.add('done');window.addEventListener('load',()=>setTimeout(finish,1700));setTimeout(finish,3500)}
// Smart local assistant + optional secure AI endpoint integration.
// Set AI_ENDPOINT to your own server endpoint after configuring a provider securely.
const AI_ENDPOINT = '';
const chatForm=document.getElementById('chatForm');
if(chatForm){
 const input=document.getElementById('chatInput'),box=document.getElementById('chatMessages');
 const add=(text,who)=>{const el=document.createElement('div');el.className='chat-bubble '+who;el.textContent=text;box.appendChild(el);box.scrollTop=box.scrollHeight;return el};
 const localAnswer=(q)=>{
  const t=q.toLowerCase();
  if(/سلام|اهلا|أهلا|مرحبا|hello|hi/.test(t))return 'أهلًا بيك! سعيد بوجودك. تحب تعرف عن ELSAWY أو تسأل عن موضوع عام؟';
  if(/خدم|service|تصميم|برمج|موقع/.test(t))return 'خدمات ELSAWY تشمل تصميم وتطوير المواقع، واجهات متجاوبة، صفحات الهبوط، وتجهيز الهوية البصرية. تقدر تشوف النماذج في قسم المشاريع.';
  if(/مشروع|project|اعمال|أعمال/.test(t))return 'المعروض حاليًا نماذج وأفكار: ELSAWY AI، CyberPro Academy، بورتفوليو شخصي، صفحات هبوط، هويات بصرية، ونماذج مواقع. اضغط على بطاقة المشروع للتفاصيل.';
  if(/تواصل|واتس|رقم|email|ايميل|بريد/.test(t))return 'للتواصل: elsawye183@gmail.com أو واتساب +20 100 436 2483.';
  if(/اسمك|مين|who|elsawy/.test(t))return 'أنا مساعد موقع ELSAWY. أقدر أوضح أقسام الموقع ومشاريعه وطرق التواصل.';
  if(/html|css|javascript|جافاسكربت|برمجة|كود/.test(t))return 'HTML لبناء هيكل الصفحة، وCSS لتنسيقها، وJavaScript لإضافة التفاعل. لو تبعتلي سؤالك البرمجي بالتفصيل أقدر أساعدك بخطوات واضحة.';
  return 'سؤالك وصلني. أقدر حاليًا أجاوب عن معلومات ELSAWY وبعض الأسئلة الشائعة. للإجابة الحرة والدقيقة عن أي موضوع خارج الموقع، يجب ربط الموقع بخدمة ذكاء اصطناعي عبر خادم آمن؛ هذه النسخة لا تدّعي أنها متصلة بها الآن.';
 };
 chatForm.addEventListener('submit',async e=>{
  e.preventDefault();const q=input.value.trim();if(!q)return;add(q,'user');input.value='';const pending=add('بفكر في سؤالك…','bot');
  try{
   if(AI_ENDPOINT){const res=await fetch(AI_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q,language:currentLang})});if(!res.ok)throw new Error('AI endpoint error');const data=await res.json();pending.textContent=data.reply||'لم يصل رد من المساعد.';}
   else pending.textContent=localAnswer(q);
  }catch(err){pending.textContent='تعذر الاتصال بالمساعد الآن. تأكد من إعداد خادم الذكاء الاصطناعي ثم حاول مرة أخرى.';}
 });
}

// Cursor proximity interaction: the portrait leans and lifts toward the pointer.
(()=>{
 const card=document.querySelector('.portrait-card');
 const stage=document.querySelector('.hero-visual');
 if(!card||!stage||!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 let raf=0,last=null;
 stage.addEventListener('pointermove',e=>{
  const r=card.getBoundingClientRect();
  const cx=r.left+r.width/2,cy=r.top+r.height/2;
  const dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);
  const distance=Math.min(1,Math.hypot(dx,dy));
  const strength=1-distance;
  last={x:Math.max(-1,Math.min(1,dx)),y:Math.max(-1,Math.min(1,dy)),s:strength};
  if(!raf)raf=requestAnimationFrame(()=>{
   if(last){const {x,y,s}=last;card.style.transform=`perspective(850px) rotateX(${-y*(7+10*s)}deg) rotateY(${x*(9+13*s)}deg) translate3d(${x*7*s}px,${y*7*s}px,${10+18*s}px) scale(${1+.025*s})`;card.style.setProperty('--pointer-power',s.toFixed(2));}
   raf=0;
  });
 });
 stage.addEventListener('pointerleave',()=>{last=null;card.style.transform='';card.style.removeProperty('--pointer-power');});
})();
