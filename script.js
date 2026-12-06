{
const events=[
  {d:"Dec 9",w:"Wed, 6 pm",t:"End-of-term demo night",p:"Fall project teams show what they shipped. Pizza and voting for the crowd favourite.",tag:"Room 214"},
  {d:"Jan 21",w:"Thu, 6 pm",t:"Spring kickoff and team pitches",p:"Meet the club, hear project pitches and pick a team for the semester.",tag:"Room 214"},
  {d:"Jan 28",w:"Thu, 6 pm",t:"Workshop: your first AI app",p:"Call a language model from Python and build a small chatbot in 90 minutes.",tag:"Bring a laptop"},
  {d:"Feb 6–7",w:"Sat–Sun",t:"Build-a-thon 2027",p:"24 hours to build something useful with AI. Teams up to four, prizes for three tracks.",tag:"Registration opens Jan 21",big:1},
  {d:"Feb 18",w:"Thu, 6 pm",t:"Reading group: AI and fairness",p:"A short reading and an open discussion on bias in automated decisions.",tag:"Library seminar room"}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
document.getElementById('eventList').innerHTML=events.map(e=>`<li><div class="when">${esc(e.d)}<small>${esc(e.w)}</small></div><div><h3>${esc(e.t)}</h3><p>${esc(e.p)}</p></div><span class="tag${e.big?' big':''}">${esc(e.tag)}</span></li>`).join('');

const projects=[
  {t:"Study buddy",p:"A tutor that quizzes you from your own lecture notes and tracks which topics you keep missing.",s:"Python · LLM API · React",k:0},
  {t:"Campus sign reader",p:"A phone app that reads posters and signs aloud for students with low vision.",s:"Vision model · Swift",k:1},
  {t:"Dining hall forecast",p:"Predicts how busy each dining hall will be in the next hour from card-swipe trends.",s:"Time series · scikit-learn",k:2}
];
const art=[
  `<rect x="0" y="0" width="300" height="150" fill="none"/><g fill="var(--bg)" stroke="var(--blue)" stroke-width="2"><rect x="70" y="28" width="160" height="96" rx="6"/></g><path d="M86 52h90M86 70h120M86 88h70" stroke="var(--rule)" stroke-width="6" stroke-linecap="round"/><circle cx="208" cy="102" r="16" fill="var(--red)"/><path d="M200 102l6 6 10-12" fill="none" stroke="#fff" stroke-width="3"/>`,
  `<rect x="118" y="18" width="64" height="118" rx="10" fill="var(--ink)"/><rect x="124" y="28" width="52" height="92" rx="3" fill="var(--bg)"/><rect x="132" y="44" width="36" height="24" fill="var(--blue)"/><path d="M132 80h36M132 90h26M132 100h32" stroke="var(--rule)" stroke-width="4"/><path d="M200 60q14 15 0 30M212 50q24 25 0 50" fill="none" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/>`,
  `<path d="M40 120h220" stroke="var(--rule)" stroke-width="2"/>${[30,52,80,96,70,44,60,88,110,74].map((h,i)=>`<rect x="${50+i*21}" y="${120-h}" width="14" height="${h}" fill="${i===8?'var(--red)':'var(--blue)'}" opacity="${i===8?1:.75}"/>`).join('')}`
];
document.getElementById('projList').innerHTML=projects.map(p=>`<article class="proj"><svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${art[p.k]}</svg><div><h3>${esc(p.t)}</h3><p>${esc(p.p)}</p><div class="stack">${esc(p.s)}</div></div></article>`).join('');

/* the plate: a small neural network, layers named for the club's semester */
const s=document.getElementById('net');
const layers=[{n:3,l:"Curiosity"},{n:5,l:"Learn"},{n:5,l:"Build"},{n:4,l:"Test"},{n:2,l:"Ship"}];
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const draw=()=>{
  const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;
  const narrow=W<520,padX=narrow?30:70,top=46,bot=26;
  const xs=layers.map((_,i)=>padX+i*(W-2*padX)/(layers.length-1));
  const pts=layers.map((L,i)=>Array.from({length:L.n},(_,j)=>[xs[i],top+(j+1)*(H-top-bot)/(L.n+1)]));
  const r=narrow?9:Math.min(15,H/30);
  seed=7;let edges='',ids=[];
  for(let i=0;i<pts.length-1;i++)for(const a of pts[i])for(const b of pts[i+1]){const w=rnd();edges+=`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${w>.82?'var(--red)':'var(--blue)'}" stroke-opacity="${w>.82?.85:.22+w*.25}" stroke-width="${w>.82?2:1}"/>`}
  /* one route the pulse follows */
  const route=[pts[0][1],pts[1][2],pts[2][1],pts[3][2],pts[4][0]];
  const rd='M'+route.map(p=>p.join(' ')).join('L');
  const nodes=pts.map((col,i)=>col.map(([x,y],j)=>`<circle cx="${x+2}" cy="${y+3}" r="${r}" fill="var(--ink)" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="${i===layers.length-1?'var(--red)':'var(--bg)'}" stroke="${i===layers.length-1?'var(--red)':'var(--blue)'}" stroke-width="2"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.32}" fill="${i===layers.length-1?'#fff':'var(--blue)'}" opacity=".55"/>`).join('')).join('');
  const labels=layers.map((L,i)=>`<text x="${xs[i]}" y="24" text-anchor="${i===0?'start':i===layers.length-1?'end':'middle'}" dx="${i===0?-r:i===layers.length-1?r:0}" fill="${i===layers.length-1?'var(--red)':'var(--ink)'}">${narrow&&L.l.length>6?L.l.slice(0,5)+'.':L.l}</text>`).join('');
  s.innerHTML=`${edges}<path id="route" d="${rd}" fill="none" stroke="var(--red)" stroke-width="3" stroke-linejoin="round"/>${nodes}${labels}<circle class="pulse" r="${r*.55}"><animateMotion dur="4.5s" repeatCount="indefinite" path="${rd}"/></circle>`;
};
const ro=new ResizeObserver(draw);ro.observe(s);

/* join form: no server yet, so keep the sign-up in this browser and say so */
const f=document.getElementById('joinForm'),err=document.getElementById('fErr'),ok=document.getElementById('fOk');
f.addEventListener('submit',ev=>{
  ev.preventDefault();
  const E=f.elements,name=E.name.value.trim(),email=E.email.value.trim();
  if(!name){err.textContent='Please add your name.';E.name.focus();return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent='Please add a valid email address.';E.email.focus();return}
  err.textContent='';
  const picks=[...f.querySelectorAll('.chk input:checked')].map(c=>c.value);
  try{localStorage.setItem('aiclub-signup',JSON.stringify({name,email,year:E.year.value,major:E.major.value,picks,idea:E.idea.value,at:new Date().toString()}))}catch(e){}
  ok.style.display='block';
  ok.textContent=`Thanks, ${name}! This form isn't connected to a mailing list yet, so to finish joining, email aiclub@example.edu from ${email}.`;
});
}
