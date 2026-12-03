let controller; function Page(p){controller=p}; function notify(msg){const n=document.getElementById('notice');n.hidden=false;n.textContent=msg;setTimeout(()=>{n.hidden=true},2400)}
const wx={getStorageSync:k=>JSON.parse(localStorage.getItem(k)),setStorageSync:(k,v)=>localStorage.setItem(k,JSON.stringify(v)),pageScrollTo:()=>window.scrollTo(0,0),showToast:v=>notify(v.title),makePhoneCall:v=>location.href='tel:'+v.phoneNumber,previewImage:v=>{document.getElementById('full').src=images[v.current];document.getElementById('imageDialog').showModal()}};
const source=new DOMParser().parseFromString(content.split('wx:').join('wx-'),'application/xml');if(source.querySelector('parsererror'))throw Error('界面模板格式错误');
function resolve(obj,key){return key.trim().split('.').reduce((v,k)=>v==null?undefined:v[k],obj)}
function fmt(str,ctx){return str.replace(/{{(.*?)}}/g,(_,k)=>{const value=resolve(ctx,k);return value==null?'':value})}
function draw(node,ctx,ignoreLoop=false){
 if(node.nodeType===3)return document.createTextNode(fmt(node.textContent,ctx));
 const field=attr=>(node.getAttribute(attr)||'').replace(/[{}]/g,'');
 if(node.hasAttribute('wx-if')&&!resolve(ctx,field('wx-if')))return document.createDocumentFragment();
 if(node.hasAttribute('wx-for')&&!ignoreLoop){const list=document.createDocumentFragment();(resolve(ctx,field('wx-for'))||[]).forEach((item,index)=>list.append(draw(node,{...ctx,item,index},true)));return list}
 const el=document.createElement(({image:'img',view:'div',text:'span',block:'div'})[node.tagName]||node.tagName);
 for(const {name,value} of node.attributes){if(name==='bindtap')el.addEventListener('click',e=>controller[value](e));else if(name==='open-type'){el.addEventListener('click',async()=>{if(location.protocol==='file:'){document.getElementById('full').src=images['/posters/'+controller.id+'.png'];document.getElementById('imageDialog').showModal();return}const data=controller.onShareAppMessage();const url=new URL(location.href);url.search=data.query;try{if(navigator.share)await navigator.share({title:data.title,url:url.href});else{await navigator.clipboard.writeText(url.href);notify('练习卡链接已复制')}}catch(error){if(error.name!=='AbortError')notify('请使用系统截图分享这张卡')}})}else if(name==='src')el.src=images[fmt(value,ctx)];else if(name==='class'||name==='style'||name.startsWith('data-'))el.setAttribute(name,fmt(value,ctx))}
 for(const child of node.childNodes)el.append(draw(child,ctx));return el
}
function render(){const app=document.getElementById('app');const next=draw(source.documentElement,controller.data);app.textContent='';app.appendChild(next)}



