/* JM Authenticator 1.5 reader. The translated guide remains the source of every
   article, anchor, figure and menu label. All lookups run on the device. */
(() => {
'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
const el = (tag, cls, text) => {
  const x = document.createElement(tag);
  if (cls) x.className=cls;
  if (text!=null) x.textContent=text;
  return x;
};
const link = (href,cls,text) => {const a=el('a',cls,text); a.href=href;return a;};
const clean = v => v.replace(/\s+/g,' ').trim();
const plain = x => clean(x.textContent);
const pad = n => String(n).padStart(2,'0');
const locale = document.documentElement.lang;
const words = {
 en:'Home screen|Overview|Toolbar|Views|Categories & records|Contents|Search the guide|In this chapter|Previous|Next|Close|No matching topics|Enlarge image|Fit to screen|Actual size|Interactive guide|Select a number on the screen or choose a topic to learn how it works.|Select a setting to see how to use it. The illustration shows the iPhone layout.|Back to top',
 de:'Startseite|Übersicht|Werkzeugleiste|Ansichten|Kategorien & Einträge|Inhalt|Im Handbuch suchen|In diesem Kapitel|Zurück|Weiter|Schließen|Keine passenden Themen|Bild vergrößern|An Bildschirm anpassen|Originalgröße|Interaktives Handbuch|Wählen Sie eine Zahl auf dem Bildschirm oder ein Thema, um die Funktion kennenzulernen.|Wählen Sie eine Einstellung, um mehr zu erfahren. Die Abbildung zeigt das iPhone-Layout.|Nach oben',
 es:'Inicio|Vista general|Barra de herramientas|Vistas|Categorías y registros|Contenido|Buscar en la guía|En este capítulo|Anterior|Siguiente|Cerrar|No se encontraron temas|Ampliar imagen|Ajustar a la pantalla|Tamaño real|Guía interactiva|Selecciona un número en la pantalla o elige un tema para ver cómo funciona.|Selecciona un ajuste para ver cómo se usa. La imagen muestra la interfaz del iPhone.|Volver arriba',
 fr:'Accueil|Vue d’ensemble|Barre d’outils|Vues|Catégories et fiches|Sommaire|Rechercher dans le guide|Dans ce chapitre|Précédent|Suivant|Fermer|Aucun sujet trouvé|Agrandir l’image|Adapter à l’écran|Taille réelle|Guide interactif|Sélectionnez un numéro sur l’écran ou un sujet pour découvrir son fonctionnement.|Sélectionnez un réglage pour savoir comment l’utiliser. L’illustration montre l’interface de l’iPhone.|Haut de page',
 pt:'Início|Visão geral|Barra de ferramentas|Vistas|Categorias e registos|Índice|Pesquisar no guia|Neste capítulo|Anterior|Seguinte|Fechar|Nenhum tópico encontrado|Ampliar imagem|Ajustar ao ecrã|Tamanho real|Guia interativo|Selecione um número no ecrã ou um tópico para saber como funciona.|Selecione uma definição para saber como usá-la. A imagem mostra a interface do iPhone.|Voltar ao início',
 ru:'Главная|Обзор|Панель инструментов|Режимы просмотра|Категории и записи|Содержание|Поиск по руководству|В этой главе|Назад|Далее|Закрыть|Ничего не найдено|Увеличить изображение|По размеру экрана|Исходный размер|Интерактивное руководство|Выберите номер на экране или тему, чтобы узнать, как работает эта функция.|Выберите настройку, чтобы узнать, как её использовать. На иллюстрации показан интерфейс iPhone.|Наверх',
 vi:'Trang chủ|Tổng quan|Thanh công cụ|Chế độ xem|Danh mục và bản ghi|Mục lục|Tìm trong hướng dẫn|Trong chương này|Trước|Tiếp theo|Đóng|Không tìm thấy chủ đề|Phóng to hình ảnh|Vừa màn hình|Kích thước gốc|Hướng dẫn tương tác|Chọn một số trên màn hình hoặc một chủ đề để tìm hiểu cách sử dụng.|Chọn một mục cài đặt để xem cách sử dụng. Hình minh họa giao diện trên iPhone.|Lên đầu trang',
 'zh-Hans':'主屏幕|概览|工具栏|视图|类别与记录|目录|搜索指南|本章目录|上一项|下一项|关闭|未找到相关主题|放大图片|适应屏幕|实际大小|交互式指南|选择屏幕上的数字或目录中的主题，了解相应功能的使用方法。|选择设置项，了解其使用方法。图中显示的是 iPhone 界面。|返回顶部',
 'zh-Hant':'主畫面|概覽|工具列|檢視方式|類別與記錄|目錄|搜尋指南|本章目錄|上一項|下一項|關閉|找不到相關主題|放大圖片|符合螢幕大小|實際大小|互動式指南|選取畫面上的數字或目錄中的主題，了解對應功能的使用方式。|選取設定項目，了解其使用方式。圖中顯示的是 iPhone 介面。|回到頂端'
};
const [home,overview,tools,views,records,contents,search,inside,previous,next,close,noResults,large,fit,actual,interactive,hint,settingsHint,backTop]=(words[locale]||words.en).split('|');
const paths={
 home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z',
 gear:'M10 2h4l.6 2.4 2 .9 2.2-1.2 2.8 3-1.3 2.1.8 2 2 .6v3.7l-2.3.6-.9 2 1.2 2.1-2.8 2.8-2.1-1.2-2 .8-.6 2.4H10l-.6-2.4-2-.8-2.1 1.2-2.8-2.8 1.2-2.1-.9-2-2.3-.6v-3.7l2.4-.6.8-2-1.2-2.1 2.8-3 2.1 1.2 2-.9Z M15.7 13.5a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 1 1 7.6 0',
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2.1 5.4 5 5',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c-5.8 5-5.8 15 0 20 5.8-5 5.8-15 0-20Z',
 menu:'M5 11.4a.6.6 0 1 1 0 1.2.6.6 0 1 1 0-1.2 M12 11.4a.6.6 0 1 1 0 1.2.6.6 0 1 1 0-1.2 M19 11.4a.6.6 0 1 1 0 1.2.6.6 0 1 1 0-1.2', down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',up:'m6 15 6-6 6 6',
 arrow:'M4 12h16m-7-7 7 7-7 7',close:'M5 5l14 14M19 5 5 19',check:'m4 12 5 5L20 6',
 list:'M4 5h.3M4 12h.3M4 19h.3M9 5h12M9 12h12M9 19h12',
 shield:'M12 2 4 5v6c0 5 3.8 9.2 8 11 4.2-1.8 8-6 8-11V5ZM8.5 11.6l2.3 2.4 4.7-5',
 chip:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
 wifi:'M2 8q10-8 20 0M5.5 12q6.5-5.5 13 0M9 16q3-2.6 6 0M12 19h.1',
 plane:'M3 14.5l-1 2 5.5 1L9 22l1.5-1 1-4.5 4-4L20 19l1-2-2.5-8 3-3c2-3-1-5-3.5-3l-3.5 3L6 4 4 5.5 11 9l-4.5 5Z',
 card:'M2 5h20v14H2zM11 10a2.1 2.1 0 1 1-4.2 0 2.1 2.1 0 1 1 4.2 0ZM5 16q3.7-5 8 0m2-6h4m-4 4h3',
 expand:'M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5M4 4l5 5m11-5-5 5M4 20l5-5m11 5-5-5',
 zoom:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2.1 5.4 5 5M7 10.5h7m-3.5-3.5v7',
 external:'M14 4h6v6m0-6L10 14m0-9H4v15h15v-6',
 pointer:'M4 3l6.5 17 2.3-7L20 10Z M15 3V1 M19 6l2-2 M21 11h2'
};
function icon(name,size=18){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 for(const [k,v] of Object.entries({viewBox:name==='gear'?'-2 -1 28 29':'0 0 24 24',width:size,height:size,fill:'none',stroke:'currentColor','stroke-width':1.85,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':true,class:'ri ri-'+name})) svg.setAttribute(k,v);
 const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',paths[name]);svg.append(path);return svg;
}
function btn(cls,svg,title,size=18){
 const b=el('button',cls); b.type='button'; b.title=title; b.setAttribute('aria-label',title);
 if(svg)b.append(icon(svg,size));
 return b;
}
function labelFor(a){
 const c=a.cloneNode(true);
 $$('.explore-number,.explore-sr-only',c).forEach(n=>n.remove());
 return plain(c);
}
const main=$('#guide'), article=$('.interactive-guide'), homeMap=$('.explore-overview'), docs=$('.documentation-content');
const setDoc=$('#home-control-settings'), settings=$('.settings-guide'), shared=$('.visibility-guide'), welcome=$('.settings-welcome');
const menuLinks=$$('#explore-index li a'),settingLinks=$$('#settings-index li a');
if(!main||!settings||menuLinks.length!==16||settingLinks.length!==17||!window.HTMLDialogElement) return;
const siteHeader=$('.jm-policy-navigation'), guideName=plain($('#site-nav a[href*="/guide/"]')), siteName=plain($('.nav-toggle'));
const langName=$('#jm-language').getAttribute('aria-label'), setting=labelFor(menuLinks[1]);
const languageLinks=$$('.footer-languages a'), pageTitle=document.title;
const sites=$$('#site-nav a');
const menuQuery=matchMedia('(max-width: 959px)');
const data = (links,mode)=>links.map((a,i)=>({
  id:a.hash.slice(1),title:labelFor(a),mode,num:i+1,node:$(a.hash),steps:[]
}));
const hi=data(menuLinks,0), si=data(settingLinks,1);
const homeOverview={id:'explore-home-screen',title:overview,mode:0,num:0,steps:[],node:homeMap};
const setOverview={id:'home-control-settings',title:overview,mode:1,num:0,steps:[],node:setDoc};
const lists=[[homeOverview,...hi],[setOverview,...si]];
const groups=[[[tools,1,7],[views,8,12],[records,13,16]],$$('.settings-index-group').map(g=>{
 const a=$$('a',g);return [plain($('h5',g)),settingLinks.indexOf(a[0])+1,settingLinks.indexOf(a.at(-1))+1];
})];
const topics=[...hi.filter(t=>t.num!==2),...si];
const byNode=new Map(topics.map(t=>[t.node,t]));
const modeTitle=[home,setting];
const byId=id=>document.getElementById(id);
const getHeading=t=>$(t.mode?'h5':'h3',t.node);
const textOnly=x=>clean(x.replace(/^\s*\d+(?:\.\d+)?\s*[·:：.—–-]\s*/,''));
for(const t of topics){
 const headings=$$(t.mode?'h6':'.documentation-body h4',t.node);
 t.steps=headings.map((h,i)=>{
  if(!h.id)h.id=t.id+'-part-'+(i+1);
  h.classList.add('r-heading');
  let label=textOnly(labelFor(h));
  if(t.mode && !i && label===t.title){
   // Avoid repeating the title and breadcrumb as the first section title.
   const last=h.lastChild;
   if(last?.nodeType===3&&last.data.endsWith(label)){
    last.data=last.data.slice(0,-label.length)+overview;label=overview;
   }
  }
  return {id:h.id,node:h,title:label};
 });
}
const info=hi[12];
let active=homeOverview,currentStep=-1,pop=null;
const dlg=el('dialog','r-dialog');
const header=el('header','r-header'), frame=el('div','r-frame'), rail=el('aside','r-rail'), page=el('div','r-page');
const bar=el('div','r-bar'),trail=el('nav','r-trail'), right=el('div','r-steps'), pager=el('nav','r-pager');
const sectionNav=el('nav','r-sectionNav'), sectionTabs=el('div','r-tabs'), scroller=el('div','r-scroll');
const drawer=btn('r-open','list',contents,20);drawer.append(el('span','',contents));
const action=btn('r-find','search',search,19);
action.append(el('span','',search),el('kbd','', '/'));
const country=btn('r-language','globe',langName,18);
country.append(el('span','',plain(languageLinks.find(l=>l.hreflang===locale)||languageLinks[0])),icon('down',14));
const other=btn('r-site','menu',siteName,21);
const brand=$('.jm-brand'), version=$('.hero .back-link').cloneNode(true);
version.title=plain(version).replace('←','').trim();version.setAttribute('aria-label',version.title);
version.className='r-version';version.replaceChildren('v1.5',icon('down',13));
const logo=el('div','r-logo');
logo.append(brand,link('#explore-home-screen','r-name',guideName),version);
const headInner=el('div','r-headInner');headInner.append(logo,action,country,other);header.append(headInner);
const stepToggle=btn('r-jump','list',inside,17), up=btn('r-up','left',previous,18), down=btn('r-down','right',next,18);
const stepLabel=el('span','r-stepLabel',inside), count=el('span','r-stepNo');
stepToggle.append(stepLabel,count,icon('down',14));
right.append(stepToggle,up,down);
bar.append(drawer,trail,right);
const toolTop=btn('r-toTop','up',backTop,20);
const originalFooter=$('footer');
siteHeader.before(header,frame,dlg);
frame.append(rail,page);rail.append(sectionNav);
page.append(bar,main,pager,originalFooter,toolTop);
siteHeader.hidden=true;
$('.hero').classList.add('r-off');
$('.documentation-nav').remove();
sectionNav.setAttribute('aria-label',contents);sectionNav.append(sectionTabs,scroller);
const tabs=lists.map((lst,i)=>{
 const a=link('#'+lst[0].id,'r-tab');a.append(icon(i?'gear':'home',17),el('span','',modeTitle[i]));sectionTabs.append(a);return a;
});
const navSet=lists.map((lst,i)=>{
 const node=el('div','r-menu');
 function row(t){
  const a=link('#'+t.id,'r-item');
  a.append(t.num?el('span','r-num',pad(t.num)):icon('grid',17),el('span','r-caption',t.title));
  if(!i&&t.num===2)a.append(icon('right',15));
  t.a=a;node.append(a);
 }
 row(lst[0]);
 for(const [name,start,end] of groups[i]){
   node.append(el('div','r-group',name));
   for(let j=start;j<=end;j++)row(lst[j]);
 }
 scroller.append(node);
 return node;
});
function switchRail(mode){
 navSet.forEach((v,i)=>{
  v.hidden=i!==mode;
  if(i===mode)tabs[i].setAttribute('aria-current','true');
  else tabs[i].removeAttribute('aria-current');
 });
}
const go=(id)=>navigate('#'+id);
const areaMap=el('div','r-setMap');
setDoc.prepend(areaMap);
const mapHeadings=[];
function drawMap(parent,mode){
 const map=$('.explore-figure',mode?settings:homeMap);
 const title=mode?$('.settings-guide > h4'):$('#explore-home-title');
 const top=el('div','r-intro'), tag=el('div','r-kicker');
 tag.append(icon(mode?'gear':'pointer',16),interactive);
 title.textContent=textOnly(plain(title));title.className='r-headingMap';title.setAttribute('role','heading');title.setAttribute('aria-level',1);
 const lead=el('p','r-lead',mode?settingsHint:hint);
 top.append(tag,title,lead); mapHeadings.push(title);
 const panel=el('div','r-stage'), box=el('div','r-device'), mapImage=$('img',map);
 const zoom=btn('r-enlarge','expand',large,17);
 zoom.onclick=()=>openImage(mapImage,zoom);
 box.append(map);panel.append(box,zoom);
 const setOptions=[];
 for(const a of $$('.explore-marker',map)){
   // Include the control directly under the number in the touch target.
   if(mode)setOptions.push(a);
   else a.classList.add('r-tap');
 }
 setOptions.forEach((a,i)=>{
   const y=parseFloat(a.style.getPropertyValue('--marker-y'));
   const nextY=parseFloat(setOptions[i+1]?.style.getPropertyValue('--marker-y')||100);
   const prevY=parseFloat(setOptions[i-1]?.style.getPropertyValue('--marker-y')||0);
   a.style.setProperty('--row-half',Math.min(1.95,(nextY-y)/2,(y-prevY)/2)+'%');
 });
 const index=el('div','r-catalog');
 if(!mode){
  index.append($('#explore-categories-title'));
  const glyphs=['shield','chip','wifi','plane','card'];
  $$('.explore-categories dl > div').forEach((row,i)=>{
    const a=link('#'+info.steps[i].id,'r-category'), square=el('span','r-symbol'), text=el('span','r-copy');
    square.append(icon(glyphs[i],22));
    text.append(el('strong','',plain($('dt',row))),el('span','',plain($('dd',row))));
    a.append(square,text,icon('right',16));index.append(a);
  });
 } else{
  // Preserve the actual in-app entry point and the five localized groups.
  const path=el('p','r-path');
  path.append(icon('home',15),home,icon('right',13),icon('gear',17),setting);top.append(path);
  const intro=$('.documentation-prose',setDoc);
  $('p',intro).classList.add('r-off');index.append(intro);
  for(const [name,start,end] of groups[1]){
    index.append(el('div','r-group',name));
    for(let i=start;i<=end;i++){
      const t=lists[1][i], a=link('#'+t.id,'r-option');
      const sig=$(':scope>img,:scope>svg',getHeading(t));
      const badge=el('span','r-badge');
      if(sig){
        const copy=sig.cloneNode(true);
        $$('[id]',copy).forEach(x=>x.removeAttribute('id'));
        badge.append(copy);
      }else badge.append(icon('gear'));
      a.append(badge,el('span','',t.title),icon('right',15));index.append(a);
    }
  }
 }
 const grid=el('div','r-layout');grid.append(top,panel,index);
 parent.prepend(grid);
 // Real hotspot links and the corresponding menu share a hover state.
 for(const a of $$('.explore-marker',map)){
   const t=lists[mode].find(t=>t.id===a.hash.slice(1));
   if(!t)continue;
   a.title=t.title;
   for(const node of [t.a,a]){
     for(const name of ['pointerenter','focus','pointerleave','blur']){
       node.addEventListener(name,()=>{
         const on=name==='pointerenter'||name==='focus';
         t.a.classList.toggle('r-over',on);a.classList.toggle('r-over',on);
       });
     }
   }
 }
}
drawMap(homeMap,0);drawMap(areaMap,1);
for(const t of topics){
 const h=getHeading(t);h.classList.add('r-title');h.setAttribute('role','heading');h.setAttribute('aria-level',1);
 const symbol=$(':scope > img, :scope > svg',h);
 if(symbol){symbol.classList.add('r-titleIcon');h.prepend(symbol);}
 for(const s of t.steps) {
  s.node.setAttribute('role','heading');s.node.setAttribute('aria-level',2);
  if(!t.mode)continue;
  const walker=document.createTreeWalker(s.node,NodeFilter.SHOW_TEXT);
  let txt;while((txt=walker.nextNode()))if(txt.data.trim())break;
  const match=txt?.data.match(/^\s*(\d{1,2}\.\d+)\s*[·:：.—–-]\s*/);
  if(match){txt.data=txt.data.slice(match[0].length);s.node.prepend(el('b','r-sectionNo',match[1]));}
 }
}
for(const a of $$('.explore-back,.settings-topic > div > a[href="#settings-index"]')){
 if(a.hash==='#settings-index'||a.hash.slice(1)===a.closest('.settings-detail')?.id)a.classList.add('r-off');
 else a.hidden=false;
}
for(const a of $$('.documentation-figure > a:not(.explore-marker)')){
 if(a.closest('.r-stage')||!$('img',a))continue;
 a.classList.add('r-zoomLink');a.title=large;
 const z=el('span','r-zoomMark');z.append(icon('zoom',17));a.append(z);
}
// Dialogs share keyboard dismissal, scroll locking and focus restoration.
function dismiss(restore=true){
 if(!pop)return;
 const {source,type,scroll}=pop; pop=null;
 if(type==='drawer'){
  switchRail(active.mode);
  rail.append(sectionNav);scroller.scrollTop=scroll;
 }
 dlg.close();dlg.replaceChildren();
 document.documentElement.classList.remove('r-lock');
 source?.setAttribute('aria-expanded','false');
 if(restore)source?.focus({preventScroll:true});
}
function focusVisible(node,parent){
 if(!node||!parent.clientHeight)return;
 const a=node.getBoundingClientRect(),b=parent.getBoundingClientRect();
 if(a.top<b.top+6)parent.scrollTop+=a.top-b.top-8;
 if(a.bottom>b.bottom-6)parent.scrollTop+=a.bottom-b.bottom+8;
}
function modal(type,title,source,body,initial){
 const pos=scroller.scrollTop;
 dismiss(false);
 pop={source,type,scroll:pos};
 dlg.className='r-dialog r-'+type+'Dialog';dlg.setAttribute('aria-label',title);
 const head=el('div','r-dialogHead'), x=btn('r-x','close',close,21);
 x.onclick=()=>dismiss();head.append(el('strong','',title),x);
 if(type==='image')head.prepend(body.controls);
 if(type==='search')head.firstElementChild.replaceWith(body.search);
 dlg.append(head,body);document.documentElement.classList.add('r-lock');
 dlg.showModal();source?.setAttribute('aria-expanded','true');
 (initial||x).focus({preventScroll:true});
 if(type==='drawer'){
  scroller.scrollTop=pos;focusVisible(active.a,scroller);
 }
}
dlg.addEventListener('cancel',e=>{e.preventDefault();dismiss();});
dlg.addEventListener('click',e=>{
 if(e.target!==dlg)return;
 const r=dlg.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
});
for(const b of [drawer,action,country,other,stepToggle]){
 b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');
}
drawer.onclick=()=>modal('drawer',contents,drawer,sectionNav,active.a);
function showLinks(lang){
 const list=el('div','r-options');
 for(const a of lang?languageLinks:sites){
  const n=link(a.getAttribute('href'),'r-choice',plain(a));
  if(lang){
    n.lang=a.hreflang;n.hreflang=a.hreflang;n.hash=location.hash;
    if(a.hreflang===locale){
      n.append(icon('check',16));n.setAttribute('aria-current','page');
      n.onclick=e=>{e.preventDefault();dismiss();};
    }else n.onclick=()=>{try{localStorage.setItem('jm-authenticator:website-language',a.hreflang);}catch{}};
  }else{
    if(a.target){n.target=a.target;n.rel='noopener';}
    const glyph=$('svg',a);
    if(glyph)n.prepend(glyph.cloneNode(true));
  }
  list.append(n);
 }
 modal('links',lang?langName:siteName,lang?country:other,list);
}
country.onclick=()=>showLinks(true);other.onclick=()=>showLinks(false);
stepToggle.onclick=()=>{
 const list=el('div','r-options');
 active.steps.forEach((s,i)=>{
  const a=link('#'+s.id,'r-choice');
  a.append(el('span','r-num',pad(i+1)),el('span','',s.title));
  if(i===currentStep)a.setAttribute('aria-current','step');
  list.append(a);
 });
 const option=$('[aria-current]',list);
 modal('steps',active.title,stepToggle,list,option);
 focusVisible(option,list);
};
function openImage(img,trigger){
 const area=el('div','r-canvas'), full=el('img');
 const action=btn('r-magnify','zoom',actual,18);
 full.src=img.closest('a')?.href||img.src;full.alt=img.alt;
 const txt=el('span','',actual);
 action.append(txt);area.controls=action;
 area.append(full);area.tabIndex=0;
 modal('image',img.alt||large,trigger,area,action);
 function scale(e){
  const r=full.getBoundingClientRect(),pointer=e.target===full;
  const x=pointer?(e.clientX-r.left)/r.width:0.5,y=pointer?(e.clientY-r.top)/r.height:0.5;
  const expanded=area.classList.toggle('r-actual');
  action.title=txt.textContent=expanded?fit:actual;action.setAttribute('aria-label',action.title);
  if(expanded){area.scrollLeft=full.offsetWidth*x-area.clientWidth/2;area.scrollTop=full.offsetHeight*y-area.clientHeight/2;}
 }
 full.onclick=action.onclick=scale;area.onclick=e=>{if(e.target===area)dismiss();};
}
// Section-level index. Searches remain local, including when a guide is saved offline.
function fold(s){return clean(s.toLocaleLowerCase(locale).normalize('NFD').replace(/\p{M}/gu,'')).replace(/[’']/g,'');}
let searchDB;
function buildIndex(){
 const list=[];
 for(const t of [homeOverview,...hi.slice(0,1),setOverview,...hi.slice(2),...si]){
   const rows=[t,...t.steps].map((s,i)=>({
    id:s.id,title:s.title,path:modeTitle[t.mode]+(i?'  /  '+t.title:''),content:''
   }));
   if(t.num){
    const steps=new Map(t.steps.map((s,i)=>[s.node,i+1]));
    let i=0;
    for(const n of $$('h4,h6,p,li,dt,dd,figcaption,td',t.node)){
      if(steps.has(n))i=steps.get(n);
      else if(!n.closest('nav')&&!n.querySelector('p,li'))rows[i].content+=' '+plain(n);
    }
   }
   for(const r of rows){
    r.key=fold(r.title);r.all=fold(r.path+' '+r.title+' '+r.content);list.push(r);
   }
 }
 return list;
}
function findTopics(){
 searchDB??=buildIndex();
 const list=el('div','r-options'),input=el('input','r-input'),row=el('div','r-inputRow');
 input.type='search';input.autocomplete='off';input.placeholder=search;input.setAttribute('aria-label',search);
 row.append(icon('search',20),input);list.search=row;let index=0;
 function refresh(){
  index=0;list.replaceChildren();list.scrollTop=0;
  const q=fold(input.value),parts=q.split(' ');
  const hits=searchDB.filter(r=>q?parts.every(p=>r.all.includes(p)):!r.path.includes('/'));
  if(q){
   const rank=r=>r.key===q?0:r.key.startsWith(q)?1:r.key.includes(q)?2:parts.every(p=>r.key.includes(p))?3:4;
   hits.sort((a,b)=>rank(a)-rank(b));
  }
  for(const r of hits){
   const a=link('#'+r.id,'r-result'),text=el('span','');
   text.append(el('small','',r.path),el('strong','',r.title));a.append(text,icon('right',16));
   list.append(a);
  }
  if(!hits.length){const empty=el('p','r-empty',noResults);empty.setAttribute('role','status');list.append(empty);}
  else list.firstElementChild.classList.add('r-pick');
 }
 input.oninput=refresh;
 input.onkeydown=e=>{
  if(e.isComposing)return;
  const items=$$('a',list);if(!items.length)return;
  if(e.key==='Enter'){e.preventDefault();items[index].click();return;}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();items[index].classList.remove('r-pick');
  index=(items.length+index+(e.key==='ArrowDown'?1:-1))%items.length;
  items[index].classList.add('r-pick');focusVisible(items[index],list);
 };
 refresh();modal('search',search,action,list,input);
}
action.onclick=findTopics;
document.addEventListener('keydown',e=>{
 if(pop||e.isComposing||e.altKey||e.target.matches('input,textarea,[contenteditable]'))return;
 if((e.key==='/'&&!e.metaKey&&!e.ctrlKey)||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){
  e.preventDefault();findTopics();
 }
});
const positions = new Map(), railPos=[0,0];
let initial=true, seq=0, rendered='', savedKey=0, stepOffsets=[], ticking=false;
try{
 history.scrollRestoration='manual';
 history.replaceState({...history.state,reader:0},'');
}catch{}
function drawPager(t){
 pager.replaceChildren();
 const order=t.mode?[setOverview,...si]:[homeOverview,...hi.filter(x=>x.num!==2),setOverview];
 const idx=order.indexOf(t);
 for(const offset of [-1,1]){
  const n=order[idx+offset];
  if(!n)continue;
  const a=link('#'+n.id,offset===-1?'r-prevTopic':'r-nextTopic'),span=el('span','');
  span.append(el('small','',offset===1?next:previous),el('strong','',n.num?n.title:modeTitle[n.mode]));
  a.append(icon(offset===-1?'left':'right',18),span);pager.append(a);
 }
}
function getTopic(target){
 const item=target?.closest('.settings-detail,.documentation-panel');
 if(item===setDoc)return setOverview;
 if(target?.closest('.visibility-guide'))return hi[5];
 return byNode.get(item)||homeOverview;
}
function pathbar(t){
 const area=link('#'+lists[t.mode][0].id,'r-area',modeTitle[t.mode]);
 trail.replaceChildren(area,icon('right',14));
 const end=link('#'+t.id,'r-here',t.title);end.title=t.title;end.setAttribute('aria-current','page');
 trail.append(end);bar.classList.toggle('r-prime',!t.num);
 right.hidden=t.steps.length<2;
 const title=t.num?t.title+' · ':t.mode?setting+' · ':'';
 document.title=title+pageTitle;
}
function offset(){
 return Math.round(header.getBoundingClientRect().height + bar.offsetHeight);
}
function measure(){
 stepOffsets=active.steps.map(s=>s.node.getBoundingClientRect().top+window.scrollY);
 document.documentElement.style.setProperty('--anchor',(offset()+20)+'px');
 track();
}
function track(){
 const y=scrollY+offset()+46;
 let i=stepOffsets.length-1;while(i>0&&stepOffsets[i]>y)i--;
 if(i<0)i=0;
 // An explicit choice takes priority when two labels share a line.
 const selected=active.steps.findIndex(s=>location.hash==='#'+s.id);
 if(selected>=0 && Math.abs(stepOffsets[selected]-stepOffsets[i])<3)i=selected;
 if(scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-3){
  i=(selected>=0&&stepOffsets[selected]>scrollY+offset()-4)?selected:stepOffsets.length-1;
 }
 if(i!==currentStep&&stepOffsets.length){
  currentStep=i; count.textContent=(i+1)+' / '+stepOffsets.length;
  up.disabled=i===0;down.disabled=i===stepOffsets.length-1;
  stepToggle.title=inside+' · '+active.steps[i].title;
  stepToggle.setAttribute('aria-label',inside+' · '+count.textContent+' · '+active.steps[i].title);
 }
 toolTop.hidden=scrollY<innerHeight*0.8;
}
window.addEventListener('scroll',()=>{
 if(!ticking){ticking=true;requestAnimationFrame(()=>{track();ticking=false;});}
},{passive:true});
toolTop.onclick=()=>go(active.id);
up.onclick=()=>go(active.steps[currentStep-1].id);
down.onclick=()=>go(active.steps[currentStep+1].id);
function render(hash,restore,shouldFocus){
 const target=byId(hash.slice(1)), t=getTopic(target);
 const was=active;
 railPos[was.mode]=scroller.scrollTop;
 const changed=was!==t||initial;
 active=t; rendered=hash;
 if(changed){
  switchRail(t.mode);
  was.a.removeAttribute('aria-current');t.a.setAttribute('aria-current','page');
  homeMap.hidden=t!==homeOverview;docs.hidden=t===homeOverview;
  for(const p of hi)p.node.hidden=p.node!==(t.mode?setDoc:t.node);
  for(const s of si)s.node.hidden=t!==s;
  areaMap.hidden=t!==setOverview;
  settings.hidden=t===setOverview;
  shared.hidden=t!==hi[5]&&t!==hi[6];
  welcome.hidden=t!==si[9]&&t!==si[10];
  setDoc.classList.toggle('r-showMap',t===setOverview);
  pathbar(t);drawPager(t);
  scroller.scrollTop=restore?.rail??railPos[t.mode];
  focusVisible(t.a,scroller);
 }
 if(restore)scroller.scrollTop=restore.rail;
 currentStep=-1;
 measure();
 const heading=t.num?getHeading(t):mapHeadings[t.mode];
 const dest=target?.classList.contains('r-heading')||target?.id==='explore-categories-title'?target:null;
 initial=false;
 function position(){
  const targetY=dest?dest.getBoundingClientRect().top+scrollY-offset()-22:0;
  window.scrollTo(0,restore?.y??Math.max(0,Math.floor(targetY)));
  track();
 }
 position();
 if(shouldFocus){
  const to=dest||heading;to.tabIndex=-1;to.focus({preventScroll:true});
 }
 // Native fragment scrolling can finish after the first paint on WebKit.
 return position;
}
function snapshot(){
 positions.set(savedKey,{y:scrollY,rail:scroller.scrollTop});
}
function navigate(hash){
 if(pop)dismiss(false);
 if(hash==='#guide'||hash==='#top')hash='#'+active.id;
 if(hash!==location.hash){
   snapshot();savedKey=++seq;
   try{history.pushState({reader:savedKey},'',hash);}
   catch{location.hash=hash;}
 }
 render(hash,null,true);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.altKey||e.shiftKey||e.metaKey||a.target==='_blank')return;
 if(pop?.type==='drawer'&&a.classList.contains('r-tab')){
  e.preventDefault();
  const mode=tabs.indexOf(a);
  switchRail(mode);scroller.scrollTop=0;
  if(mode===active.mode)focusVisible(active.a,scroller);
  return;
 }
 if(a.getAttribute('href')?.startsWith('#')&&byId(a.hash.slice(1))){
  e.preventDefault();navigate(a.hash);return;
 }
 if(a.closest('article')&&$('img',a)&&(a.matches('.r-zoomLink,.explore-figure > a:first-child')||/\.(png|jpe?g|webp)(\?|$)/i.test(a.getAttribute('href')))){
  e.preventDefault();openImage($('img',a),a);
 }
});
function historyMove(){
 if(rendered===location.hash&&history.state?.reader===savedKey)return;
 dismiss(false);snapshot();savedKey=history.state?.reader??++seq;
 if(history.state?.reader==null)try{history.replaceState({reader:savedKey},'');}catch{}
 const current=savedKey,position=render(location.hash,positions.get(savedKey),true);
 requestAnimationFrame(()=>{if(savedKey===current)position();});
}
window.addEventListener('popstate',historyMove);window.addEventListener('hashchange',historyMove);
menuQuery.addEventListener('change',()=>{if(pop?.type==='drawer')dismiss();focusVisible(active.a,scroller);});
document.documentElement.classList.add('jm-reader');
const start=render(location.hash,null,false);
if(location.hash){
 const stamp=savedKey;
 let untouched=true;
 for(const ev of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(ev,()=>untouched=false,{once:true,passive:true});
 const finishPosition=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(untouched&&stamp===savedKey){measure();start();}
 }));
 document.fonts.ready.then(finishPosition);
 if(document.readyState!=='complete')window.addEventListener('load',finishPosition,{once:true});
 window.addEventListener('pageshow',e=>{if(!e.persisted)finishPosition();},{once:true});
}
new ResizeObserver(measure).observe(main);
window.addEventListener('resize',measure);
})();
