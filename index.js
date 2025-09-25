import{a as w,S as T,i as c}from"./assets/vendor-D3hl6BCG.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function s(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(e){if(e.ep)return;e.ep=!0;const r=s(e);fetch(e.href,r)}})();const q="52353296-7e1352dd89e2156c2e1f9fbb2",S="https://pixabay.com/api/";async function m(t,o){const{data:s}=await w(S,{params:{key:q,q:t,page:o,per_page:15,image_type:"photo",orientation:"horizontal",safesearch:!0}});return s}const a=document.querySelector(".load"),d=document.querySelector(".loader"),h=new T(".gallery a",{captions:!0,captionsData:"alt",captionsDelay:250,captionPosition:"bottom"});function g(t){return t.map(({webformatURL:o,largeImageURL:s,tags:i,likes:e=0,views:r=0,comments:l=0,downloads:v=0})=>`<li class="gallery-item">
  <a href="${s}" class="link" target="_blank">
  <img src="${o}" alt="${i}" width="360" /></a>
  <ul class="description-list">
    
  <li class="description-item">
      <h3 class="description-title">Likes</h3>
        <p class="description-text">${e}</p>
    </li>
    
  <li class="description-item">
    <h3 class="description-title">Views</h3>
      <p class="description-text">${r}</p>
  </li>
  <li class="description-item">
    <h3 class="description-title">Comments</h3>
      <p class="description-text">${l}</p>
  </li>
  <li class="description-item">
    <h3 class="description-title">Downloads</h3>
      <p class="description-text">${v}</p>
  </li>
</ul>
</li>`).join("")}function B(t){t.innerHTML=""}function y(){d.classList.contains("visible")||d.classList.add("visible")}function L(){d.classList.contains("visible")&&d.classList.remove("visible")}function P(){a.classList.contains("visible")||a.classList.add("visible")}function b(){a.classList.contains("visible")&&a.classList.remove("visible")}const x=document.querySelector(".form"),f=document.querySelector(".gallery");let n=1,u=1;x.addEventListener("submit",$);a.addEventListener("click",A);async function $(t){t.preventDefault(),B(f),n=1;const o=t.target.elements["search-text"].value.trim();if(o===""){c.error(C());return}y(),await m(o,n).then(({hits:s,totalHits:i})=>{s.length===0&&c.info(O()),f.insertAdjacentHTML("beforeend",g(s)),h.refresh(),u=Math.ceil(i/15),console.log(u),n<u?(localStorage.setItem("queryWord",o),P()):b()}).catch(s=>{c.error(M(s))}).finally(()=>{L(),x.reset()})}async function A(t){n+=1;const o=localStorage.getItem("queryWord");y(),a.setAttribute("disabled","true"),await m(o,n).then(({hits:s,totalHits:i})=>{f.insertAdjacentHTML("beforeend",g(s)),h.refresh(),console.log("total",n,u),n>=u&&(b(),localStorage.removeItem("queryWord"),c.error(p()))}).catch(s=>{c.error(p())}).finally(()=>{L(),a.removeAttribute("disabled","folse")})}function M(t){return{title:"Error",message:`Oops.. something goes wrong, error : ${t.status} !`,position:"center",timeout:5e3,progressBar:!1,close:!1,icon:"",messageColor:"white",titleColor:"white"}}function O(){return{message:"Sorry, there are no images matching your search query. Please try again!",position:"center",timeout:5e3,progressBar:!1,close:!1,icon:"",messageColor:"white"}}function C(){return{message:"Sorry, you need to fill searсh query",position:"topRight",timeout:5e3,progressBar:!1,close:!1,icon:"",messageColor:"white"}}function p(){return{message:"We're sorry, but you've reached the end of search results.",position:"center",timeout:5e3,progressBar:!1,close:!1,icon:"",messageColor:"white"}}
//# sourceMappingURL=index.js.map
