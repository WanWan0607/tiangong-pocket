// ==UserScript==
// @name         天工门户 · 随身版
// @namespace    tiangong-pocket
// @version      1.0.0
// @description  个人中心与业务直通车的移动布局、应用搜索和深色模式
// @match        https://ptcenter.tiangong.edu.cn/*
// @run-at       document-end
// @inject-into  content
// @grant        none
// @noframes
// ==/UserScript==
(() => {
'use strict';
if (window.top!==window || location.origin!=='https://ptcenter.tiangong.edu.cn' || document.getElementById('tg-dock')) return;
const doc=document, root=doc.documentElement, q=s=>doc.querySelector(s);
const style=doc.createElement('style');
style.textContent=`
#tg-dock,#tg-revert,#tg-tools{font:500 15px/1.4 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif;box-sizing:border-box}
#tg-dock[hidden],#tg-revert[hidden],#tg-tools[hidden]{display:none!important}
#tg-revert{position:fixed;bottom:24px;right:14px;z-index:1500;border:none;border-radius:24px;background:#672772;color:white;padding:12px 18px;box-shadow:0 6px 20px #381a4630}
html.tgp{--tg-bg:#f5f4fa;--tg-fg:#241d34;--tg-muted:#70667c;--tg-card:#fff;--tg-line:#e9e5ee;--tg-brand:#792579;--tg-tint:#f6eafd;--tg-glass:#fffc;--tg-shadow:0 6px 24px #4228510a}
@media(prefers-color-scheme:dark){html.tgp{--tg-bg:#121019;--tg-fg:#f3edf9;--tg-muted:#c0b5ce;--tg-card:#211e2a;--tg-line:#393343;--tg-brand:#ecb1fd;--tg-tint:#46254c;--tg-glass:#221f2ce8;--tg-shadow:none}}
html.tgp,html.tgp body,html.tgp body .Portal{min-width:0!important;width:100%!important;max-width:none!important;height:auto!important;overflow:visible!important;background:var(--tg-bg)!important;color:var(--tg-fg)!important;font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif!important}
html.tgp body .Portal{padding:0 0 calc(110px + env(safe-area-inset-bottom))!important;min-height:100vh!important}
.tgp .Portal .header.theme{background:linear-gradient(115deg,#562363,#852f83 60%,#51417c)!important;position:relative!important;top:auto!important;min-width:0!important;width:100%!important;box-shadow:none!important}
.tgp .Portal .inner,#tg-tools{box-sizing:border-box!important;min-width:0!important;width:min(1160px,94%)!important;margin:0 auto!important}
.tgp .Portal .portal-content{padding:0!important;position:relative!important;top:0!important;min-height:0!important;height:auto!important}
.tgp .Portal .PersonalCenter,.tgp .Portal .ApplicationCenter .content-box{background:none!important;padding:0!important;width:100%!important;min-width:0!important}
.tgp .PersonalCenter>.el-row{display:grid!important;grid-template-columns:minmax(255px,30%) minmax(0,1fr);gap:16px;margin:0!important}
.tgp .PersonalCenter :is(.el-row,.el-col)::before,.tgp .PersonalCenter :is(.el-row,.el-col)::after{display:none!important}
.tgp .PersonalCenter :is(.layout-block,.layout-row,.layout-col){box-sizing:border-box!important;float:none!important;padding:0!important;margin:0!important;min-width:0!important;width:100%!important;height:auto!important}
.tgp .PersonalCenter .card,.tgp .ApplicationCenter .content-item{box-sizing:border-box!important;margin:0 0 16px!important;position:relative!important;width:100%!important;height:auto!important;min-height:0!important;background:var(--tg-card)!important;box-shadow:var(--tg-shadow)!important;border:1px solid var(--tg-line)!important;border-radius:22px!important;padding:0!important;overflow:visible!important}
.tgp .PersonalCenter .card-header,.tgp .ApplicationCenter .content-item>.title{padding:0 18px!important;height:56px!important;line-height:56px!important;color:var(--tg-fg)!important;font-size:18px!important;font-weight:700!important;background:transparent!important;border:0!important;width:auto!important}
.tgp .PersonalCenter .card-header :is(ul,li,span){color:var(--tg-fg)!important;background:none!important;border:none!important;font-size:17px!important;font-weight:700!important;line-height:56px!important;height:auto!important;padding:0!important;margin:0!important}
.tgp .PersonalCenter .card-body{background:transparent!important;min-width:0!important;width:100%!important;box-sizing:border-box!important;color:var(--tg-fg)!important}
.tgp .PersonalCenter :is(.Application,.Service,.image-list,.paging-list,.el-carousel,.el-carousel__container,.el-carousel__item),.tgp .ApplicationCenter .content-box{position:static!important;max-height:none!important;height:auto!important;min-height:0!important;overflow:visible!important;transform:none!important;width:100%!important;padding:0!important}
.tgp .PersonalCenter .Service .el-carousel__item{display:block!important;visibility:visible!important;opacity:1!important;transition:none!important}
.tgp .PersonalCenter .Service :is(.el-carousel__indicators,.el-carousel__arrow),.tgp .PersonalCenter .slide-top{display:none!important}
.tgp .PersonalCenter .card-toolbar{position:absolute!important;top:10px!important;right:15px!important;z-index:2!important}
.tgp .PersonalCenter .card-toolbar :is(a,i){color:var(--tg-brand)!important}
.tgp :is(.Application .image-list,.Service .el-carousel__container,.ApplicationCenter .content-app){display:grid!important;grid-template-columns:repeat(auto-fill,minmax(105px,1fr));gap:10px 4px!important;box-sizing:border-box!important;padding:4px 12px 18px!important;margin:0!important;min-height:0!important;height:auto!important;width:100%!important;float:none!important}
.tgp .Application .image-list>ul,.tgp .Service .el-carousel__container>.el-carousel__item,.tgp .Service .el-carousel__item>ul{display:contents!important}
.tgp :is(.Application .image-list,.Service .el-carousel__item,.ApplicationCenter .content-app) ul::before,.tgp :is(.Application .image-list,.Service .el-carousel__item,.ApplicationCenter .content-app) ul::after{display:none!important}
.tgp :is(.Application .image-list,.Service .el-carousel__item,.ApplicationCenter .content-app) li:not(.tg-empty){box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;flex-direction:column!important;gap:9px!important;margin:0!important;padding:10px 2px!important;float:none!important;width:auto!important;max-width:none!important;min-width:0!important;height:auto!important;line-height:1.35!important;animation:none!important;border:none!important;background:none!important;border-radius:16px!important;cursor:pointer}
.tgp :is(.Application .image-list,.Service .el-carousel__item,.ApplicationCenter .content-app) li:active{background:var(--tg-tint)!important}
.tgp :is(.Application .image-list,.Service .el-carousel__item,.ApplicationCenter .content-app) li :is(img,.img-box){width:49px!important;height:49px!important;max-width:100%!important;object-fit:contain!important;border-radius:14px!important;margin:0!important;padding:0!important;float:none!important}
.tgp :is(.Application .image-list,.Service .el-carousel__item,.ApplicationCenter .content-app) li p{color:var(--tg-fg)!important;font-size:14px!important;width:100%!important;height:auto!important;line-height:1.4!important;white-space:normal!important;overflow:visible!important;overflow-wrap:anywhere!important;text-align:center!important;margin:0!important;padding:0!important}
.tgp .Portal .tg-empty{display:none!important}
.tgp .PersonalCenter .Profile :is(.info,.last-time,.info *),.tgp .Calendar :is(.title,.no-data){color:var(--tg-fg)!important;overflow-wrap:anywhere}
.tgp .Calendar .month-calender{max-width:100%!important;overflow:auto!important}
.tgp .Calendar .layui-laydate{border-radius:15px;overflow:hidden}
.tgp .Portal .footer{min-width:0!important;max-width:100%!important;white-space:normal!important;height:auto!important;position:static!important;background:none!important;color:var(--tg-muted)!important}
#tg-tools{padding:22px 0 18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;color:var(--tg-fg)}
#tg-tools b{font-size:24px;letter-spacing:.03em}
#tg-tools small{color:var(--tg-muted);display:block;font-size:14px;margin-top:2px}
#tg-tools input{box-sizing:border-box;background:var(--tg-card);color:var(--tg-fg);border:1px solid var(--tg-line);border-radius:16px;font:inherit;font-size:16px;width:min(100%,360px);height:46px;padding:0 15px;outline-color:var(--tg-brand)}
#tg-tools input::placeholder{color:var(--tg-muted)}
#tg-tools output{width:100%;display:flex;flex-wrap:wrap;gap:8px}
#tg-tools output:empty{display:none}
#tg-tools button,#tg-dock button{appearance:none;border:none;font:inherit;color:var(--tg-brand);background:var(--tg-card);border-radius:16px;padding:12px;cursor:pointer}
#tg-dock{display:flex;position:fixed;z-index:1500;bottom:calc(12px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(94%,440px);border-radius:28px;padding:6px;background:var(--tg-glass);border:1px solid var(--tg-line);box-shadow:0 8px 38px #21083226;-webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%)}
#tg-dock button{display:grid;justify-items:center;align-content:center;gap:3px;flex:1;padding:6px 1px;font-size:13px;border-radius:21px;background:transparent;color:var(--tg-muted);min-height:51px}
#tg-dock button[aria-current=page]{color:var(--tg-brand);background:var(--tg-tint);font-weight:700}
#tg-dock svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}
@media(max-width:780px){
.tgp .Portal .header.theme,.tgp .Portal .header>.inner{height:62px!important;line-height:62px!important;min-width:0!important;padding:0!important}
.tgp .Portal .header>.inner{display:flex!important;align-items:center;justify-content:space-between}
.tgp .Portal .header :is(.left-box,.logo-area,.toolbar-area){width:auto!important;max-width:50%!important;min-width:0!important;margin:0!important;padding:0!important;float:none!important}
.tgp .Portal .header .left-box{flex:1}
.tgp .Portal .header .logo-area{max-width:100%!important;background-size:contain!important;background-position:left center!important}
.tgp .Portal .header .logo-area img{max-width:100%!important;height:auto!important;max-height:44px!important}
.tgp .Portal .header .menu-area{display:none!important}
.tgp .Portal .header .toolbar-userinfo .username{display:inline-block;max-width:19vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tgp .PersonalCenter>.el-row{display:flex!important;flex-direction:column!important;gap:0}
.tgp .PersonalCenter .layout-block.el-col-18{order:-1}
.tgp :is(.Application .image-list,.Service .el-carousel__container,.ApplicationCenter .content-app){grid-template-columns:repeat(4,minmax(0,1fr));padding:2px 8px 16px!important}
#tg-tools input{width:100%}
#tg-tools{padding:16px 0}
}
@media(max-width:360px){.tgp :is(.Application .image-list,.Service .el-carousel__container,.ApplicationCenter .content-app){grid-template-columns:repeat(3,minmax(0,1fr))}}
`;
doc.head.append(style);
const make=(tag,id)=>{const el=doc.createElement(tag);el.id=id;el.hidden=true;return el};
const tools=make('section','tg-tools'),dock=make('nav','tg-dock'),restore=make('button','tg-revert');
restore.textContent='开启美化';
tools.innerHTML='<div><b>天工门户</b><small></small></div><input type="search" placeholder="搜索本页应用与服务" aria-label="搜索本页应用与服务"><output aria-live="polite"></output>';
const field=tools.querySelector('input'), out=tools.querySelector('output');
tools.querySelector('small').textContent=new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long',timeZone:'Asia/Shanghai'});
const items='.Application .image-list li,.Service .el-carousel__item li,.ApplicationCenter .content-app li';
const name=li=>li.querySelector('p')?.textContent.trim()||'';
function search(){
 const term=field.value.trim().toLowerCase();
 out.replaceChildren();
 if(!term)return;
 const seen=new Set();
 for(const li of doc.querySelectorAll(items)){
  const title=name(li);
  if(!title.toLowerCase().includes(term)||seen.has(title))continue;
  seen.add(title);
  const btn=doc.createElement('button');btn.type='button';btn.textContent=title;
  btn.onclick=()=>li.click();out.append(btn);
 }
 if(!seen.size)out.textContent='本页没有匹配项，可切换到业务页查看。';
}
field.oninput=search;
const paths=['/personal-center','/application-center'];
const current=()=>paths.indexOf(location.pathname.replace(/\/$/,''));
const go=i=>{const a=[...doc.querySelectorAll('.menu-list a')].find(el=>el.pathname===paths[i]&&el.origin===location.origin);if(a)a.click();else location.assign(paths[i])};
const vp=doc.querySelector('meta[name=viewport]')||doc.createElement('meta'),before=vp.getAttribute('content'),existed=vp.isConnected;
let off=false,active=false,last=-1;
function update(){
 const page=current(),host=q('.Portal .portal-content'),ok=page>=0&&!!host&&!!q('.Portal .header');
 const enabled=ok&&!off;
 if(active!==enabled){
  active=enabled;root.classList.toggle('tgp',enabled);
  if(enabled){vp.name='viewport';vp.content='width=device-width, initial-scale=1';if(!vp.isConnected)doc.head.append(vp)}
  else if(!existed)vp.remove();else if(before===null)vp.removeAttribute('content');else vp.content=before;
 }
 dock.hidden=tools.hidden=!enabled;restore.hidden=!ok||!off;
 if(!enabled)return;
 if(tools.nextElementSibling!==host)host.before(tools);
 if(last!==page){last=page;field.value='';out.replaceChildren()}
 for(const [i,b] of [...dock.children].entries()){if(i===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
 for(const li of doc.querySelectorAll(items))li.classList.toggle('tg-empty',!name(li)&&!li.querySelector('img,a,button')&&!li.textContent.trim());
}
dock.setAttribute('aria-label','天工门户快捷导航');
const buttons=[
 ['首页','M3 10 12 3l9 7v11h-6v-7H9v7H3z',()=>{if(current()===0)window.scrollTo(0,0);else go(0)}],
 ['业务','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',()=>go(1)],
 ['搜索','M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',()=>{field.focus();field.scrollIntoView({block:'center'})}],
 ['日历','M3 5h18v16H3zM7 3v5m10-5v5M3 11h18',()=>{if(current()!==0)go(0);let n=0;const scroll=()=>{const el=q('.card-Common_Calendar');if(el)el.scrollIntoView({block:'start'});else if(++n<35)setTimeout(scroll,100)};scroll()}],
 ['原版','M4 5h16v14H4zM4 10h16M10 10v9',()=>{off=true;update()}]
];
for(const [label,path,fn] of buttons){
 const b=doc.createElement('button');b.type='button';b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'+label;b.onclick=fn;dock.append(b);
}
restore.onclick=()=>{off=false;update()};
doc.body.append(dock,restore);
let queued=false;
function schedule(){if(queued||!doc.body||!dock.isConnected)return;queued=true;requestAnimationFrame(()=>{queued=false;if(dock.isConnected)update()})}
new MutationObserver(schedule).observe(doc.body,{childList:true,subtree:true,characterData:true});
window.addEventListener('popstate',schedule);window.addEventListener('pageshow',schedule);
update();
})();

