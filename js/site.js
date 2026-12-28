const Q=(s,e=document)=>e.querySelector(s),QA=(s,e=document)=>[...e.querySelectorAll(s)];
const FONE='5586988308838',wa=t=>`https://wa.me/${FONE}?text=${encodeURIComponent(t)}`;
QA('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;


/* perguntas para o corretor */
const PG=QA('.perg'),R={},DT=QA('#dentes .dente'),ROT={cidade:'Quero morar em',procura:'Procuro',renda:'Minha renda',entrada:'Entrada',jeito:'Atendimento'};
let at=0,edita=false;
gsap.set(DT,{scaleY:0,transformOrigin:'50% 0%'});
function msg(){const n=Q('#nome').value.trim(),loja=R.jeito==='Quero ir à loja';
  Q('#enviar').textContent=loja?'Marcar minha visita':'Chamar o corretor';Q('#rota').hidden=!loja;Q('#rota').style.display=loja?'':'none';
  Q('#enviar').href=wa(`Olá! ${n?`Meu nome é ${n}. `:''}Vim pelo site da SRocha.\n\n${Object.keys(ROT).filter(k=>R[k]&&k!=='jeito').map(k=>`${ROT[k]}: ${R[k]}`).join('\n')}\n\n${loja?'Quero ir à loja conversar com um corretor. Qual o melhor dia e horário?':'Quero falar com um corretor sobre o meu caso.'}`)}
function mostra(k,foco){at=k;const fim=k>=PG.length;PG.forEach((p,i)=>p.hidden=i!==k);Q('#fim').hidden=!fim;
  Q('#passo').textContent=fim?'':edita?'Mude sua resposta':`Pergunta ${k+1} de ${PG.length}`;Q('#volta').hidden=k===0&&!edita;
  const f=PG.filter(p=>R[p.dataset.k]).length;Q('#mt').textContent=f===0?'Cada resposta forma um dente da sua chave.':f<PG.length?`Faltam ${PG.length-f} para a chave ficar pronta.`:'Agora é só falar com o corretor.';
  if(fim){Q('#resumo').innerHTML=PG.map((p,i)=>`<div><dt>${R[p.dataset.k]}</dt><dd><button type="button" data-i="${i}" aria-label="Mudar resposta: ${p.querySelector('legend').textContent}">Mudar</button></dd></div>`).join('');msg()}
  const el=fim?Q('#fim'):PG[k];if(foco){Q('legend,h3',el).focus({preventScroll:true});
    if(!calmo)gsap.from(fim?el.children:QA('legend,.res button',el),{x:46,autoAlpha:0,duration:.4,stagger:.04,ease:'power3.out',clearProps:'all'});
    const c=innerWidth<900?'.molde':'#form',t=Q(c).getBoundingClientRect().top;if(t<0||t>innerHeight*.4)vai(c)}}
function responde(i,v,espera=260){const p=PG[i],k=p.dataset.k,novo=!R[k];R[k]=v;
  QA('.res button',p).forEach(o=>{o.classList.toggle('sim-o',o.value===v);o.setAttribute('aria-pressed',o.value===v)});
  if(novo)gsap.to(DT[i],{scaleY:1,duration:calmo?0:.6,ease:'back.out(2.4)',delay:calmo?0:espera/1000-.2});
  let prox=PG.findIndex(q=>!R[q.dataset.k]);if(prox<0)prox=PG.length;edita=false;
  setTimeout(()=>{mostra(prox,true);if(prox===PG.length&&novo&&!calmo)gsap.fromTo('#mk',{rotation:0},{rotation:-10,yoyo:true,repeat:1,duration:.35,ease:'power2.inOut',svgOrigin:'200 200'})},calmo?0:espera)}
PG.forEach((p,i)=>p.addEventListener('click',e=>{const b=e.target.closest('.res button');if(b)responde(i,b.value)}));
Q('#volta').addEventListener('click',()=>{const p=edita?PG.length:at-1;edita=false;mostra(p,true)});
Q('#resumo').addEventListener('click',e=>{const b=e.target.closest('button');if(b){edita=true;mostra(+b.dataset.i,true)}});
Q('#nome').addEventListener('input',msg);mostra(0);

let lenis=null;
const vai=s=>lenis?lenis.scrollTo(s):Q(s).scrollIntoView({behavior:calmo?'auto':'smooth'});

QA('.linha').forEach(b=>b.addEventListener('click',()=>{QA('.linha').forEach(o=>o.classList.toggle('vai',o===b));
  setTimeout(()=>{vai(innerWidth<900?'.molde':'#corretor');responde(1,b.dataset.v,900)},calmo?0:520)}));

function docs(){const t=QA('#docs input').filter(i=>i.checked).map(i=>i.value),f=QA('#docs input').filter(i=>!i.checked).map(i=>i.value);
  const b=Q('#mandadoc');b.textContent=t.length?(f.length?'Perguntar o que falta':'Pedir minha análise de crédito'):'Perguntar quais documentos levar';
  b.href=wa(t.length?`Olá! Vim pelo site da SRocha e quero fazer a análise de crédito.\n\nJá tenho: ${t.join(', ')}${f.length?`\nAinda falta: ${f.join(', ')}`:''}\n\nO que mais preciso levar?`:'Olá! Vim pelo site da SRocha. Quais documentos preciso para a análise de crédito?')}
Q('#mandadoc').target='_blank';Q('#mandadoc').rel='noopener';Q('#docs').addEventListener('change',docs);docs();

const toca=()=>{const c=Q('.confete');QA('i',c).forEach(e=>e.remove());if(calmo)return;const w=c.offsetWidth,h=c.offsetHeight,cor=['#F6C560','#FFDC8F','#800080','#fff'];
  for(let k=0;k<54;k++){const e=document.createElement('i');e.style.cssText=`width:${7+Math.random()*8}px;height:${10+Math.random()*12}px;background:${cor[k%4]}`;c.append(e);
    gsap.fromTo(e,{x:Math.random()*w,y:-30-Math.random()*h*.35,rotation:Math.random()*360},{x:'+='+(Math.random()*120-60),y:h+30,rotation:'+='+(Math.random()*900-450),rotationX:Math.random()*900,duration:2+Math.random()*1.8,delay:Math.random()*.7,ease:'sine.in',onComplete:()=>e.remove()})}};
Q('#solta').addEventListener('click',toca);

Q('#copia').addEventListener('click',async()=>{const e='Av. Higino Cunha, 514, Piçarra, Teresina';let ok=false;
  try{await navigator.clipboard.writeText(e);ok=true}catch(x){const t=document.createElement('textarea');t.value=e;document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch(y){}t.remove()}
  Q('#aviso').textContent=ok?'Endereço copiado. Cole no destino do 99.':'Digite no 99: '+e});

/* histórias dentro do celular */
const CV=Q('.casinha'),TL=Q('.tela'),HS=QA('.hist'),BR=QA('.barras b'),FOTO=4;
let hi=-1,ht=0,rodando=false,segura=false;
/* fotos: a primeira vem com a página; as próximas duas carregam depois que a pessoa rola */
let rolou=false;
function carrega(){for(let k=hi;k<=hi+(rolou?2:0);k++){const f=HS[k]&&Q('img[data-src]',HS[k]);if(f){f.src=f.dataset.src;f.removeAttribute('data-src')}}}
addEventListener('scroll',()=>{rolou=true;carrega()},{once:true,passive:true});
function abreH(i){i=Math.max(0,Math.min(HS.length-1,i));if(i===hi)return;const de=HS[hi],para=HS[i],d=i>hi?1:-1;hi=i;ht=0;carrega();
  gsap.killTweensOf(HS);HS.forEach(h=>{if(h!==de&&h!==para)h.classList.remove('on')});para.classList.add('on');
  gsap.set(para,{zIndex:1,xPercent:0});if(de){gsap.set(de,{zIndex:0,xPercent:0});
    if(calmo)de.classList.remove('on');else{gsap.fromTo(para,{xPercent:100*d},{xPercent:0,duration:.38,ease:'power3.out'});gsap.to(de,{xPercent:-28*d,duration:.38,ease:'power3.out',onComplete:()=>de.classList.remove('on')})}}
  BR.forEach((b,k)=>b.style.transform=`scaleX(${k<hi||calmo&&k===hi?1:0})`);
  Q('#quem').textContent=para.dataset.q;const u=hi===HS.length-1;TL.classList.toggle('fim',u);Q('#hp').style.display=u?'none':''}
function liga(x){rodando=x}
gsap.ticker.add((t,d)=>{if(calmo||!rodando||segura||hi===HS.length-1)return;ht+=Math.min(d,100)/1000;if(ht>=FOTO)return abreH(hi+1);BR[hi].style.transform=`scaleX(${ht/FOTO})`});
/* tocar passa, segurar pausa, arrastar passa */
QA('.toque').forEach(b=>{let t0=0,x0=0,longo=false,h;const dir=b.id==='hp'?1:-1;
  b.addEventListener('pointerdown',e=>{t0=performance.now();x0=e.clientX;longo=false;h=setTimeout(()=>{longo=segura=true},260)});
  const solta=()=>{clearTimeout(h);segura=false};
  b.addEventListener('pointerup',e=>{const dx=e.clientX-x0,l=longo;solta();b.dataset.pula='';if(l)b.dataset.pula='1';else if(Math.abs(dx)>34){b.dataset.pula='1';abreH(hi+(dx<0?1:-1))}});
  b.addEventListener('pointercancel',solta);b.addEventListener('pointerleave',solta);b.addEventListener('contextmenu',e=>e.preventDefault());
  b.addEventListener('click',()=>{if(b.dataset.pula){b.dataset.pula='';return}abreH(hi+dir)})});
abreH(0);
/* contorno: o círculo da chave vira celular */
const NP=360;let guarda='',telaPts=[];
function pontos(w,h){const k=w+'x'+h;if(k===guarda)return telaPts;guarda=k;const R=Math.min(w*.13,46);
  const d=(x,y)=>{const a=Math.abs(x)-(w/2-R),b=Math.abs(y)-(h/2-R);return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-R};
  /* mais pontos nos cantos: distribui pelo perímetro */
  const den=[];for(let i=0;i<1440;i++){const a=i/1440*2*Math.PI-Math.PI/2;let lo=0,hi=h;for(let j=0;j<22;j++){const m=(lo+hi)/2;d(Math.cos(a)*m,Math.sin(a)*m)<0?lo=m:hi=m}den.push([Math.cos(a)*lo,Math.sin(a)*lo])}
  const ac=[0];for(let i=1;i<=1440;i++){const p=den[i%1440],q=den[i-1];ac.push(ac[i-1]+Math.hypot(p[0]-q[0],p[1]-q[1]))}
  const T=ac[1440];telaPts=[];let j=0;for(let i=0;i<NP;i++){while(ac[j+1]<i/NP*T)j++;telaPts.push(den[j%1440])}return telaPts}
function forma(m,r){const w=CV.offsetWidth,h=CV.offsetHeight,P=pontos(w,h).map((p,i)=>{const a=i/NP*2*Math.PI-Math.PI/2,x=Math.cos(a)*r,y=Math.sin(a)*r;return[(w/2+x+(p[0]-x)*m).toFixed(1),(h/2+y+(p[1]-y)*m).toFixed(1)]});
  TL.style.clipPath=`polygon(${P.map(p=>p[0]+'px '+p[1]+'px').join(',')})`;const o=P.map(p=>p.join()).join(' ');Q('#fora').setAttribute('points',o);Q('#dentro').setAttribute('points',o)}
forma(1,0);

/* barra fixa */
const some=new Set();
const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?some.add(e.target.id):some.delete(e.target.id));Q('#fixo').classList.toggle('on',!some.size)});
['#inicio','#corretor','#hoje','#docs','#onde'].forEach(s=>io.observe(Q(s)));

/* movimento */
gsap.registerPlugin(ScrollTrigger,SplitText);
ScrollTrigger.config({ignoreMobileResize:true});
if(calmo){gsap.set('#dentro',{opacity:1});new IntersectionObserver(([e])=>liga(e.isIntersecting),{threshold:.5}).observe(CV);addEventListener('resize',()=>forma(1,0))}
else{
  document.documentElement.classList.add('anima');
  lenis=new Lenis({anchors:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
  const K=Q('.chave'),P=Q('.porta'),PA=Q('.palco'),CP=Q('.capa');
  /* usa a altura visível de verdade e mantém a chave abaixo do botão (celular em pé) */
  let larg=0,alt=0;
  function ajusta(){const h=innerHeight,emPe=innerWidth<900&&h>innerWidth,noApp=emPe&&parseFloat(getComputedStyle(CP).paddingTop)>72;
    if(innerWidth!==larg||!emPe)alt=0;larg=innerWidth;alt=Math.max(alt,h,noApp?screen.height:0);
    document.documentElement.style.setProperty('--ih',alt+'px');K.style.top='';
    if(emPe){const b=Q('.dito .bts'),w=K.offsetWidth,min=Q('.dito').offsetTop+b.offsetTop+b.offsetHeight+28+w*.225;
      if(K.offsetTop+w*.2326<min)K.style.top=min-w*.2326+'px'}}
  ajusta();ScrollTrigger.addEventListener('refreshInit',ajusta);
  addEventListener('resize',()=>{const a=PA.offsetHeight;ajusta();if(PA.offsetHeight!==a)ScrollTrigger.refresh()});
  const cx=()=>CV.offsetLeft+CV.offsetWidth/2,cy=()=>innerHeight*.5;
  const W=()=>K.offsetWidth,dx=()=>cx()-(K.offsetLeft+W()*.2326),dy=()=>cy()-(K.offsetTop+W()*.2326);
  const z={m:0},r=()=>W()*(178/860),sobe=()=>cy()-(CV.offsetTop+CV.offsetHeight*.5),muda=()=>forma(z.m,r());
  let perto=false,vis=true;const olha=()=>liga(perto&&vis&&!document.hidden);
  new IntersectionObserver(([e])=>{vis=e.isIntersecting;olha()},{threshold:.35}).observe(CV);document.addEventListener('visibilitychange',olha);
  const H=document.documentElement,espera=H.classList.contains('abrindo')?1.75:0;
  if(!espera)gsap.from('.chave svg',{x:'60%',rotation:50,transformOrigin:'23% 50%',duration:1.5,ease:'elastic.out(1,.75)',delay:.15});
  /* entrada: a logo se desenha, o roxo encolhe e vira a cabeça da chave, a haste sai */
  const IN=Q('.intro'),IL=Q('#ilogo'),KS=Q('.chave svg');
  function entrada(){H.classList.add('abrindo');lenis.stop();scrollTo(0,0);
    const vw=innerWidth,vh=innerHeight,w=W(),k=w/860,dx0=K.offsetLeft+w*.2326,dy0=K.offsetTop+w*.2326,a=-16*Math.PI/180,ox=1*k,oy=-6*k,
      lx=dx0+ox*Math.cos(a)-oy*Math.sin(a),ly=dy0+ox*Math.sin(a)+oy*Math.cos(a),c={x:vw/2,y:vh/2,r:Math.hypot(vw,vh)*.52};
    const corta=()=>IN.style.clipPath=`circle(${c.r}px at ${c.x}px ${c.y}px)`;
    const fim=()=>{clearTimeout(window.__solta);H.classList.remove('abrindo');IN.style.clipPath='';gsap.set([IN,IL,KS],{clearProps:'opacity,visibility,transform,clipPath'});lenis.start();IN.onclick=null};
    const t=gsap.timeline({onComplete:fim});IN.onclick=()=>t.progress(1);
    t.set(IL,{x:0,y:0,scale:1,rotation:0}).set(IN,{autoAlpha:1}).set(KS,{clipPath:'inset(-10% 60% -20% -6%)'})
     .fromTo('#traco',{strokeDasharray:'100 110',strokeDashoffset:100},{strokeDashoffset:0,duration:.75,ease:'power2.inOut'},.08)
     .fromTo('.il',{y:46,scale:.7,autoAlpha:0,transformOrigin:'50% 100%'},{y:0,scale:1,autoAlpha:1,duration:.5,stagger:.05,ease:'back.out(2)'},.5)
     .fromTo('#iimob',{autoAlpha:0,x:-24},{autoAlpha:1,x:0,duration:.35,ease:'power2.out'},.85)
     .to(c,{r:187*k,x:dx0,y:dy0,duration:.68,ease:'power3.inOut',onUpdate:corta},1.3)
     .to(IL,{x:lx-vw/2,y:ly-vh/2,scale:290*k/IL.getBoundingClientRect().width,rotation:-16,duration:.68,ease:'power3.inOut'},1.3)
     .to(IN,{autoAlpha:0,duration:.16},1.98)
     .to(KS,{clipPath:'inset(-10% -6% -20% -6%)',duration:.5,ease:'back.out(1.5)'},1.92);
    return t}
  /* só começa quando a página terminou de carregar e está à vista, para ninguém perder a entrada */
  const pronta=!espera?Promise.resolve():new Promise(ok=>{lenis.stop();
    const vai=()=>{if(document.hidden)return document.addEventListener('visibilitychange',vai,{once:true});
      setTimeout(()=>{ajusta();if(H.classList.contains('abrindo'))entrada();else lenis.start();ok()},350)};
    document.readyState==='complete'?vai():addEventListener('load',vai,{once:true})});
  Q('.topo svg').addEventListener('click',()=>{if(!H.classList.contains('abrindo'))entrada()});
  gsap.set(K,{rotation:-16});
  const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#inicio',start:'top top',end:'+=210%',scrub:.4,pin:true,invalidateOnRefresh:true,onUpdate:s=>{perto=s.progress>.46;olha()},onRefresh:()=>muda()}});
  tl.to('.dito',{yPercent:-60,autoAlpha:0,duration:.2,ease:'power1.in'},0).to('.topo',{autoAlpha:0,duration:.12},.05)
    .fromTo(K,{x:0,y:0,rotation:-16},{x:dx,y:dy,rotation:0,duration:.26,ease:'power2.inOut'},0)
    .to(K,{rotation:90,duration:.16,ease:'back.inOut(1.6)'},.29)
    .to('#lk',{opacity:0,duration:.05},.44)
    .fromTo(P,{autoAlpha:0},{autoAlpha:1,duration:.05},.45)
    .fromTo(CV,{y:sobe},{y:0,duration:.3,ease:'power2.inOut'},.54)
    .fromTo(z,{m:0},{m:1,duration:.3,ease:'power2.inOut',onUpdate:muda},.54)
    .fromTo('#fora',{strokeWidth:()=>W()*17/860},{strokeWidth:20,duration:.2},.62).fromTo('#dentro',{opacity:0},{opacity:1,duration:.12},.72)
    .fromTo('.barras,.quem',{autoAlpha:0},{autoAlpha:1,duration:.06},.8)
    .fromTo('.mancha',{x:()=>cx()-100,y:()=>cy()-100,scale:()=>r()/100},{x:()=>cx()-100,y:()=>cy()-100,scale:()=>Math.hypot(Math.max(cx(),innerWidth-cx()),Math.max(cy(),PA.offsetHeight-cy()))/100*1.05,duration:.24,ease:'power2.in'},.5)
    .from('.entra h2,.entra p,.entra .bt',{y:50,autoAlpha:0,stagger:.025,duration:.1,ease:'power2.out'},.78)
    .to({},{duration:.06},.96);
  Promise.all([document.fonts.ready,pronta]).then(()=>{
    SplitText.create('#titulo',{type:'words,lines',mask:'lines',linesClass:'ln',autoSplit:true,onSplit:s=>gsap.from(s.words,{yPercent:115,delay:espera,duration:.9,stagger:.05,ease:'power4.out'})});
    SplitText.create('#frase',{type:'words',onSplit:s=>gsap.fromTo(s.words,{opacity:.16},{opacity:1,stagger:.1,duration:.2,ease:'none',scrollTrigger:{trigger:'#frase',start:'top 78%',end:'bottom 48%',scrub:true}})});
    ScrollTrigger.refresh();
  });
  gsap.from('.trilha i',{scaleY:0,ease:'none',scrollTrigger:{trigger:'.trilha',start:'top 70%',end:'bottom 65%',scrub:true}});
  gsap.from('.trilha li',{'--x':0,scrollTrigger:{trigger:'.trilha'}});

  gsap.from('.estrelas .c',{scale:0,rotation:-70,transformOrigin:'50% 50%',duration:.7,stagger:.13,ease:'back.out(2.2)',scrollTrigger:{trigger:'.estrelas',start:'top 82%'}});
  ScrollTrigger.create({trigger:'.confete',start:'top 65%',once:true,onEnter:toca});
}
