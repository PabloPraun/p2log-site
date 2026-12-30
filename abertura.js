/* ABERTURA DO SITE P2 LOG
   Tudo é função do tempo t (segundos): quadro(t) desenha a montagem, historia(t) move o caminhão no mapa.
   Os cursores não têm trajeto escrito à mão: cada um segue as peças que ele carrega. */
{
const CFG={botaoDeNovo:false}; // a abertura roda toda vez que o site abre
// só não roda ao voltar de outra página do próprio site (ex.: /motorista/), nem com link direto para uma seção
const nav0=performance.getEntriesByType('navigation')[0]?.type,interna=nav0==='back_forward'||(nav0!=='reload'&&document.referrer.startsWith(location.origin+'/'));
const FIM=4.4,raiz=document.documentElement,$=s=>document.querySelector(s),NS='http://www.w3.org/2000/svg';
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,k)=>a+(b-a)*k;
const sai=k=>1-(1-k)**3,vai=k=>k<.5?4*k**3:1-(-2*k+2)**3/2;
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,manual=/[?&]manual/.test(location.search);

/* ---------- caminhão no mapa ---------- */
const rota=$('.r-base'),feito=$('.r-feito'),desv=$('.r-desvio'),cam=$('.r-cam'),pulso=$('.r-pulso');
const LR=rota.getTotalLength(),pill=$('.r-pill'),det=$('.r-info small'),passos=[...document.querySelectorAll('.r-passos div')];
const TH=9.6;
feito.style.strokeDasharray=LR;
let estado='';
function historia(t){
  const u=t<2?mix(0,.5,vai(lim(t/2))*.96+.04*lim(t/2)):t<3?mix(.5,.62,(t-2)):t<6?.62:mix(.62,1,vai(lim((t-6.4)/3)));
  const off=36*(t<3.2?vai(lim((t-2)/1)):1-vai(lim((t-5.8)/.8)));
  const p=rota.getPointAtLength(LR*u),q=rota.getPointAtLength(Math.min(LR,LR*u+2)),p0=rota.getPointAtLength(Math.max(0,LR*u-2));
  let a=Math.atan2(q.y-p0.y,q.x-p0.x);
  const x=p.x-off,y=p.y;
  if(t>2&&t<3)a+=.9*Math.sin(Math.PI*lim(t-2));
  if(t>5.8&&t<6.6)a-=.9*Math.sin(Math.PI*lim((t-5.8)/.8));
  cam.setAttribute('transform',`translate(${x} ${y}) rotate(${a*57.2958}) scale(.92)`);
  feito.style.strokeDashoffset=LR*(1-u);
  if(off>1){const s=rota.getPointAtLength(LR*.5);desv.setAttribute('d',`M${s.x} ${s.y}Q${s.x-4} ${(s.y+y)/2} ${x} ${y}`);desv.style.opacity=t>5.8?1-lim((t-5.8)/.6):1}else desv.setAttribute('d','');
  const al=t>2.6&&t<5.6;pulso.setAttribute('cx',x);pulso.setAttribute('cy',y);
  const f=(t*1.1)%1;pulso.setAttribute('r',al?14+f*30:0);pulso.style.opacity=1-f;
  const e=t<2.6?'via':t<4.1?'alerta':t<5.6?'contato':t<TH-.2?'livre':'fim';
  if(e!==estado){estado=e;
    const m={via:['Em viagem','','Saiu de Rio Verde às 6h10'],alerta:['Fora da rota','laranja','O sistema avisa a central na hora'],contato:['Em contato','','Motorista: obra na pista'],livre:['Viagem liberada','lima','De volta à rota para Santos'],fim:['Entregue','lima','Chegou a Santos']}[e];
    pill.textContent=m[0];pill.dataset.c=m[1];det.textContent=m[2];
    const n={via:0,alerta:1,contato:2,livre:3,fim:3}[e];passos.forEach((d,i)=>d.classList.toggle('on',i<n))}
}

/* ---------- montagem ---------- */
let desfaz=null,volta=0;
function separa(el,porPalavra){ // letras ou palavras em <span>, sem mudar a quebra de linha
  const orig=el.innerHTML,partes=[];
  const anda=n=>[...n.childNodes].forEach(c=>{
    if(c.nodeType!==3)return anda(c);
    const f=document.createDocumentFragment();
    c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}
      const s=document.createElement('span');s.style.cssText='display:inline-block;white-space:nowrap';
      if(porPalavra){s.textContent=w;partes.push(s)}else for(const ch of w){const l=document.createElement('span');l.textContent=ch;s.append(l);partes.push(l)}
      f.append(s)});
    c.replaceWith(f)});
  el.setAttribute('aria-label',el.textContent);anda(el);
  return{partes,desfaz(){el.innerHTML=orig;el.removeAttribute('aria-label')}};
}
function monta(){
  const W=innerWidth,H=innerHeight,cel=W<=980,limpa=[],pecas=[];
  raiz.classList.add('ab-on');document.querySelectorAll('#inicio .fade').forEach(e=>e.classList.add('on'));
  const camada=document.createElement('div');camada.className='ab-camada';camada.setAttribute('aria-hidden','true');document.body.append(camada);
  const caixa=e=>{const r=e.getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height}};
  const escreve=(el,quem,t0,d,porPalavra)=>{const s=separa(el,porPalavra);const pos=s.partes.map(caixa);limpa.push(s.desfaz);
    pecas.push({quem,t0,d,pinta(k){const n=k*s.partes.length;s.partes.forEach((p,i)=>p.style.opacity=lim(n-i))},
      em(k){const b=pos[Math.min(pos.length-1,Math.floor(k*pos.length))];return{x:b.x+b.w+2,y:b.y+b.h*.62}}})};
  const traz=(el,quem,t0,d,dx,dy,planta=1,giro=5)=>{if(!el)return;const b=caixa(el);if(!b.w)return;el.classList.add('ab-peca');let g;
    if(planta){g=document.createElement('div');g.className='ab-planta';g.style.cssText=`left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px`;camada.append(g)}
    limpa.push(()=>{el.style.transform=el.style.opacity='';el.classList.remove('ab-peca','ab-pega')});
    pecas.push({quem,t0,d,g,pinta(k){const e=vai(k);el.style.opacity=k>0?lim(k*5):0;
        el.style.transform=k<1?`translate(${dx*(1-e)}px,${dy*(1-e)}px) rotate(${giro*Math.sin(Math.PI*k)}deg) scale(${mix(.86,1,e)})`:'';
        el.classList.toggle('ab-pega',quem>=0&&k>0&&k<1);if(g)g.style.opacity=k<1?1:0},
      em(k){const e=vai(k);return{x:b.x+dx*(1-e)+b.w*.82,y:b.y+dy*(1-e)+b.h*.72}}})};
  // quem faz o quê
  const EQ=[['Operação','#B8F04A','#0E2A2F'],['IA','#FFFFFF','#0E2A2F'],['Frota','#FF8A3D','#2b1200'],['Financeiro','#8FD3FF','#06283b'],['Motorista','#FFD84D','#2e2500'],['Fiscal','#9FBDB8','#0E2A2F']];
  const bt=[...document.querySelectorAll('.hero-acoes .btn')],menu=[...document.querySelectorAll('nav .menu>li')];
  traz($('nav .logo'),5,.1,.5,W*.12,150,0,0);
  if(!cel)menu.forEach((m,i)=>traz(m,5,.7+i*.2,.32,-60+i*20,130,0,3));
  traz($('.nav-acoes'),5,cel?.75:1.75,.45,-120,160);
  escreve($('#inicio .eyebrow'),1,.15,.5);
  escreve($('#inicio h1'),0,.25,1.5);
  escreve($('#inicio .hero2 p'),1,.9,1.5,1);
  traz($('.rast'),2,.25,.85,cel?W*.5:W*.34,cel?120:90,1,-4);
  traz($('.r-map'),2,1.25,.6,cel?-60:120,-150,1,4);
  traz($('.r-top'),1,2.55,.35,0,-60,0,0);
  traz(bt[0],3,1.35,.6,-W*.2,170);traz(bt[1],3,2.1,.6,-W*.1,190);
  traz($('.r-info'),4,1.7,.55,W*.16,130,1,-3);
  passos.forEach((p,i)=>traz(p,4,2.45+i*.38,.34,cel?70:150,110-i*20,1,-3));
  traz($('.hero-foto'),-1,2.9,1.1,0,130,0,0);traz($('.wa-float'),-1,3.4,.6,0,90,0,0);
  // estrada: entra pela esquerda e termina no começo da rota do mapa
  const m=$('.r-map svg').getScreenCTM(),ini=rota.getPointAtLength(0),X=ini.x*m.a+m.e,Y=ini.y*m.d+m.f,esc=m.a*.92;
  const bx=caixa($('.rast')),ac=caixa($('.hero-acoes')),yb=Math.min(ac.y+ac.h+34,H-40),xg=bx.x-30,R=26;
  const svg=document.createElementNS(NS,'svg');
  svg.innerHTML=`<path d="${cel?`M-60 ${Y}H${X}`:`M-60 ${yb}H${xg-R}Q${xg} ${yb} ${xg} ${yb-R}V${Y+R}Q${xg} ${Y} ${xg+R} ${Y}H${X}`}" fill="none" stroke="#B8F04A" stroke-width="3" stroke-linecap="round"/><use href="#cam-topo"/>`;
  camada.append(svg);const via=svg.firstChild,boi=svg.lastChild,LV=via.getTotalLength();via.style.strokeDasharray=LV;
  const T0=cel?2.3:1.7,T1=4.1;
  // cursores
  const cur=EQ.map(([nome,cor,tx],q)=>{const l=pecas.filter(p=>p.quem===q).sort((a,b)=>a.t0-b.t0);if(!l.length)return;
    const el=document.createElement('div');el.className='ab-cur';
    el.innerHTML=`<svg viewBox="0 0 22 24"><path d="M2 2l6.2 18.5 3.6-7.6 7.8-3.2z" fill="${cor}" stroke="#08191c" stroke-width="1.6" stroke-linejoin="round"/></svg><span style="background:${cor};color:${tx}">${nome}</span>`;
    camada.append(el);const lado=l[0].em(0).x>W/2?1:-1;return{el,l,ent:{x:lado>0?W+90:-120,y:H*(.35+.12*q)},sai:{x:lado>0?W+120:-160,y:H*(.2+.13*q)}}}).filter(Boolean);
  const onde=(c,t)=>{let ant={t:-.35,...c.ent};
    for(const p of c.l){if(t<p.t0){const k=vai(lim((t-ant.t)/(p.t0-ant.t))),b=p.em(0);return{x:mix(ant.x,b.x,k),y:mix(ant.y,b.y,k)-Math.sin(Math.PI*k)*18}}
      if(t<=p.t0+p.d)return p.em((t-p.t0)/p.d);ant={t:p.t0+p.d,...p.em(1)}}
    const k=lim((t-ant.t-.12)/.75)**2;return{x:mix(ant.x,c.sai.x,k),y:mix(ant.y,c.sai.y,k)}};
  const barra=document.createElement('div');barra.className='ab-barra';
  barra.innerHTML='<span>Montando o site <b></b></span><button type="button">Pular</button>';document.body.append(barra);
  const pct=barra.querySelector('b');
  cam.style.opacity=0;historia(0);
  return{quadro(t){
      for(const p of pecas)p.pinta(lim((t-p.t0)/p.d));
      for(const c of cur){const o=onde(c,t);c.el.style.transform=`translate(${lim(o.x,-200,W+200)}px,${o.y}px)`}
      const k=vai(lim((t-T0)/(T1-T0))),d=LV*k,a=via.getPointAtLength(Math.max(0,d-3)),b=via.getPointAtLength(d);
      via.style.strokeDashoffset=LV-d;via.style.opacity=1-lim((t-T1)/.3);
      const s=mix(cel?.9:1.25,esc,lim((k-.75)/.25));
      boi.setAttribute('transform',`translate(${b.x} ${b.y}) rotate(${k<=0?0:Math.atan2(b.y-a.y,b.x-a.x)*57.2958}) scale(${s})`);
      const fora=t>=T1;boi.style.opacity=k>0&&!fora?1:0;cam.style.opacity=fora?1:0;
      pct.textContent=Math.round(lim(t/(T1))*100)+'%';
    },
    pular:barra.querySelector('button'),
    fim(){limpa.reverse().forEach(f=>f());camada.remove();barra.remove();cam.style.opacity='';raiz.classList.remove('ab-on')}};
}

/* ---------- relógio ---------- */
if(!interna&&location.hash.length<2)history.scrollRestoration='manual'; // ao recarregar, começa do topo
let ab=null,tH=-1;
const eventos=['wheel','touchmove','keydown','resize'];
function encerra(){if(!ab)return;ab.fim();ab=null;tH=0;eventos.forEach(e=>removeEventListener(e,encerra));
  liga();
  if(CFG.botaoDeNovo&&!$('.ab-denovo')){const b=document.createElement('button');b.type='button';b.className='ab-denovo';b.textContent='Ver de novo';b.onclick=()=>{b.remove();scrollTo({top:0,behavior:'instant'});inicia()};document.body.append(b)}}
function desenha(t){if(ab){if(t<FIM){ab.quadro(t);return}encerra()}historia(Math.min(TH,t-FIM))}
function inicia(){
  const vez=++volta;ab=monta();ab.quadro(0);raiz.classList.remove('ab-espera');estado='';
  ab.pular.onclick=encerra;eventos.forEach(e=>addEventListener(e,encerra,{passive:true}));
  if(manual){window.quadroEm=desenha;return}
  let ant=null,t=0;const passo=agora=>{if(vez!==volta)return;
    if(ant!==null)t+=Math.min(.05,(agora-ant)/1000);ant=agora;
    if(!ab&&t<FIM)t=FIM; // pulou
    desenha(t);if(t<FIM+TH)requestAnimationFrame(passo)};
  requestAnimationFrame(passo);
}

/* ---------- as seções se montam ao descer a tela ----------
   Cada peça espera escondida (.mt). Ao entrar na tela, as que chegam juntas são carregadas por um cursor. */
const CORES={'Operação':['#B8F04A','#0E2A2F'],IA:['#FFFFFF','#0E2A2F'],Frota:['#FF8A3D','#2b1200'],Financeiro:['#8FD3FF','#06283b'],Motorista:['#FFD84D','#2e2500'],Fiscal:['#9FBDB8','#0E2A2F'],Oficina:['#FF8A3D','#2b1200']};
const GRUPOS=[['.num-card','Operação'],['.eco','Frota','Oficina'],['.prob','Fiscal','Operação'],['.sol','Operação','Financeiro'],['.note','IA'],['.fone2','Motorista'],['.tab','Operação'],
  ['.painel-mod.ativo>div','Frota','Operação'],['#consulta-clientes','Financeiro'],['.con-lin','Fiscal','Financeiro'],['.con-res','Financeiro'],['.func-ia','IA'],['.func-ia .balao','IA'],['.func','Fiscal'],['.celulares>div','Motorista'],['.acesso','Motorista'],['.acesso-grid>div','Motorista','Frota'],
  ['.fotos figure','Frota'],['.ideia','IA','Operação'],['.citacao','IA'],['.cta .wrap>*','Financeiro'],['.itens>*','Operação'],['#form','Fiscal']];
const CURVA='cubic-bezier(.3,0,.2,1)',quem=new Map();let rolo,fila=[],olho=null;
function prepara(){
  rolo=document.createElement('div');rolo.className='ab-rolo';rolo.setAttribute('aria-hidden','true');document.body.append(rolo);
  const poe=(el,g)=>{if(quem.has(el)||el.closest('#inicio'))return;quem.set(el,g);el.classList.remove('fade');el.classList.add('mt')};
  GRUPOS.forEach(([sel,...n],i)=>document.querySelectorAll(sel).forEach(e=>poe(e,{tipo:'peca',id:i,n})));
  document.querySelectorAll('section .eyebrow,section .lead').forEach(e=>poe(e,{tipo:'sobe'}));
  document.querySelectorAll('section h2').forEach((e,i)=>poe(e,{tipo:'titulo',n:[['Operação','IA','Financeiro','Frota'][i%4]]}));
  document.querySelectorAll('.con-cnpj').forEach(e=>poe(e,{tipo:'titulo',n:['Financeiro']}));
  document.querySelectorAll('.estrada').forEach(e=>poe(e,{tipo:'estrada'}));
}
function liga(){
  if(olho||!rolo)return;
  olho=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){olho.unobserve(e.target);fila.push(e.target)}});if(fila.length){const f=fila;fila=[];toca(f)}},{rootMargin:'0px 0px -9% 0px',threshold:.05});
  quem.forEach((g,el)=>olho.observe(el));
}
const naPagina=e=>{let x=0,y=0,o=e;while(o){x+=o.offsetLeft;y+=o.offsetTop;o=o.offsetParent}return{x,y,w:e.offsetWidth,h:e.offsetHeight}}; // posição final, sem contar animação em andamento
function toca(els){
  const lotes=new Map();
  els.forEach(el=>{const g=quem.get(el);
    if(g.tipo==='sobe'){el.classList.remove('mt');el.animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],{duration:450,easing:'ease-out'})}
    else if(g.tipo==='titulo')titulo(el,g.n[0],els.some(o=>o!==el&&o.contains(el))?600:0);
    else if(g.tipo==='estrada')estrada(el);
    else{if(!lotes.has(g.id))lotes.set(g.id,{n:g.n,l:[]});lotes.get(g.id).l.push(el)}});
  let atraso=0;const antes=[];
  lotes.forEach(({n,l})=>{if(antes.some(p=>p.contains(l[0])))atraso+=420;antes.push(...l);const eq=l.length>3&&n.length>1?2:1,meio=Math.ceil(l.length/eq);
    for(let i=0;i<eq;i++)carrega(l.slice(i*meio,(i+1)*meio),n[i],i?1:-1,atraso+i*90);
    atraso+=Math.min(260,meio*130)});
}
function cursor(nome,pts,atraso,total){ // pts: [ms,x,y,curva até o próximo]
  const [cor,tx]=CORES[nome],el=document.createElement('div');el.className='ab-cur';
  el.innerHTML=`<svg viewBox="0 0 22 24"><path d="M2 2l6.2 18.5 3.6-7.6 7.8-3.2z" fill="${cor}" stroke="#08191c" stroke-width="1.6" stroke-linejoin="round"/></svg><span style="background:${cor};color:${tx}">${nome}</span>`;
  rolo.append(el);
  el.animate(pts.map(([ms,x,y,c],i)=>({offset:lim(ms/total),transform:`translate(${lim(x,4,innerWidth-24)}px,${y}px)`,easing:c||'ease-in-out',opacity:i===0||i===pts.length-1?0:1})),{duration:total,delay:atraso,fill:'both'}).finished.finally(()=>el.remove());
}
function carrega(l,nome,lado,atraso){
  const b=l.map(naPagina),d=l.length>2?300:420,vao=90,ini=160,pts=[];
  l.forEach((el,i)=>{const c=b[i],dx=lado*(i%2?.6:1)*Math.min(150,innerWidth*.16),dy=80+i*14,t=ini+i*(d+vao),g=document.createElement('div');
    g.className='ab-planta';g.style.cssText=`left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px`;rolo.append(g);
    g.animate([{opacity:0},{opacity:1}],{duration:140});setTimeout(()=>g.remove(),atraso+t+d);
    el.classList.remove('mt');
    el.animate([{opacity:0,translate:`${dx}px ${dy}px`,rotate:'0deg',scale:.92},{opacity:1,rotate:`${-lado*2.5}deg`,offset:.45},{opacity:1,translate:'0 0',rotate:'0deg',scale:1}],{duration:d,delay:atraso+t,easing:CURVA,fill:'backwards'});
    const x=c.x+c.w*.8,y=c.y+Math.min(c.h*.7,innerHeight*.5);
    if(!i)pts.push([0,x+dx*1.6,y+dy+60]);
    pts.push([t,x+dx,y+dy,CURVA],[t+d,x,y]);
    if(el.matches('.note'))el.querySelectorAll('.barras span').forEach((s,k)=>s.animate([{scale:'1 0',transformOrigin:'bottom'},{scale:'1 1',transformOrigin:'bottom'}],{duration:450,delay:atraso+t+d+k*50,easing:'ease-out',fill:'backwards'}))});
  const f=pts[pts.length-1],T=f[0]+420;pts.push([T,f[1]+90*(lado||1),f[2]+120]);cursor(nome,pts,atraso,T);
}
function titulo(el,nome,espera=0){
  const s=separa(el),n=s.partes.length,d=Math.min(850,n*20),pos=s.partes.map(naPagina),pts=[];el.classList.remove('mt');
  s.partes.forEach((p,i)=>p.animate([{opacity:0},{opacity:1}],{duration:60,delay:espera+120+i/n*d,fill:'backwards'}));
  el.querySelectorAll('em').forEach(m=>{const i=s.partes.findIndex(p=>m.contains(p));m.style.backgroundRepeat='no-repeat';m.animate([{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%'}],{duration:(1-i/n)*d,delay:espera+120+i/n*d,fill:'backwards'})});
  for(let i=0;i<n;i+=2){const c=pos[i];pts.push([120+i/n*d,c.x+c.w,c.y+c.h*.62,'linear'])}
  pts.unshift([0,pts[0][1]-30,pts[0][2]+60]);const f=pts[pts.length-1];pts.push([d+520,f[1]+70,f[2]+90]);
  cursor(nome,pts,espera,d+520);setTimeout(s.desfaz,espera+d+260);
}
function estrada(el){ // o caminhão passa, a estrada aparece atrás dele e os pinos caem quando ele chega
  const svg=el.querySelector('svg'),rua=el.querySelector('#rua'),L=rua.getTotalLength(),D=2000,pinos=[...el.querySelectorAll('.pino')];
  const c=document.createElementNS(NS,'g');c.innerHTML='<use href="#cam-topo"/>';svg.append(c);el.classList.remove('mt');
  pinos.forEach(p=>p.animate([{opacity:0,scale:.2},{opacity:1,scale:1.25,offset:.6},{opacity:1,scale:1}],{duration:320,delay:p.dataset.f*D,fill:'backwards'}));
  const k=innerWidth<700?2.6:1.7,fundo=[...svg.children].filter(x=>x!==c);let t0=null;
  const passo=a=>{t0??=a;const u=lim((a-t0)/D),p=rua.getPointAtLength(L*u),q=rua.getPointAtLength(Math.min(L,L*u+4)),o=rua.getPointAtLength(Math.max(0,L*u-4));
    c.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${Math.atan2(q.y-o.y,q.x-o.x)*57.2958}) scale(${k})`);
    fundo.forEach(x=>x.style.clipPath=u<1?`path('M-80-80H${p.x}V400H-80Z')`:'');
    if(u<1)requestAnimationFrame(passo);else c.remove()};
  requestAnimationFrame(passo);
}
const pronto=()=>{raiz.classList.remove('ab-espera');historia(TH);liga()};
if(calmo)pronto();
else Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,900))]).then(()=>{
  try{
    prepara();
    if(interna||scrollY>40||location.hash.length>1){raiz.classList.remove('ab-espera');
      // as fontes mudam a altura da página: acerta o ponto do link até a pessoa rolar
      let mexeu=false;['wheel','touchstart','keydown','pointerdown'].forEach(e=>addEventListener(e,()=>mexeu=true,{once:true,passive:true}));
      const acerta=()=>{if(!mexeu&&location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})};
      acerta();document.fonts.ready.then(acerta);document.fonts.addEventListener('loadingdone',acerta);addEventListener('load',acerta);
      setTimeout(()=>raiz.style.scrollBehavior='',3000);
      liga();
      const vez=++volta;let i=null;const p=a=>{if(vez!==volta)return;i??=a;historia(Math.min(TH,(a-i)/1000));if(a-i<TH*1000)requestAnimationFrame(p)};requestAnimationFrame(p)}
    else inicia();
  }catch(e){console.error(e);if(ab)encerra();pronto()}
});
}
