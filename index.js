import{a as T,S as q,i as c}from"./assets/vendor-D3hl6BCG.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function o(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(t){if(t.ep)return;t.ep=!0;const s=o(t);fetch(t.href,s)}})();const S="52353296-7e1352dd89e2156c2e1f9fbb2",B="https://pixabay.com/api/";async function p(e,r){const{data:o}=await T(B,{params:{key:S,q:e,page:r,per_page:15,image_type:"photo",orientation:"horizontal",safesearch:!0}});return o}const n=document.querySelector(".load"),u=document.querySelector(".loader"),m=new q(".gallery a",{captions:!0,captionsData:"alt",captionsDelay:250,captionPosition:"bottom"});function h(e){return e.map(({webformatURL:r,largeImageURL:o,tags:i,likes:t=0,views:s=0,comments:l=0,downloads:x=0})=>`<li class="gallery-item">
  <a href="${o}" class="link" target="_blank">
  <img src="${r}" alt="${i}" width="360" /></a>
  <ul class="description-list">
    
  <li class="description-item">
      <h3 class="description-title">Likes</h3>
        <p class="description-text">${t}</p>
    </li>
    
  <li class="description-item">
    <h3 class="description-title">Views</h3>
      <p class="description-text">${s}</p>
  </li>
  <li class="description-item">
    <h3 class="description-title">Comments</h3>
      <p class="description-text">${l}</p>
  </li>
  <li class="description-item">
    <h3 class="description-title">Downloads</h3>
      <p class="description-text">${x}</p>
  </li>
</ul>
</li>`).join("")}function P(e){e.innerHTML=""}function g(){u.classList.contains("visible")||u.classList.add("visible")}function y(){u.classList.contains("visible")&&u.classList.remove("visible")}function $(){n.classList.contains("visible")||n.classList.add("visible")}function b(){n.classList.contains("visible")&&n.classList.remove("visible")}const L=document.querySelector(".form"),d=document.querySelector(".gallery");let a=1,f=1;L.addEventListener("submit",A);n.addEventListener("click",C);async function A(e){e.preventDefault(),P(d),a=1;const r=e.target.elements["search-text"].value.trim();if(r===""){c.error(O());return}g(),await p(r,a).then(({hits:o,totalHits:i})=>{if(o.length===0){c.info(M());return}d.insertAdjacentHTML("beforeend",h(o)),m.refresh(),v(),f=Math.ceil(i/15),a<f?(localStorage.setItem("queryWord",r),$()):b()}).catch(o=>{c.error(w(o))}).finally(()=>{y(),L.reset()})}async function C(e){a+=1;const r=localStorage.getItem("queryWord");g(),n.setAttribute("disabled","true"),await p(r,a).then(({hits:o,totalHits:i})=>{d.insertAdjacentHTML("beforeend",h(o)),m.refresh(),v(),a>=f&&(b(),localStorage.removeItem("queryWord"),c.error(E()))}).catch(o=>{c.error(w(o))}).finally(()=>{y(),n.removeAttribute("disabled","folse")})}function v(){const e=document.querySelector(".gallery-item");if(!e)return;const r=e.getBoundingClientRect().height;window.scrollBy({top:r*2,behavior:"smooth"})}function w(e){return{title:"Error",message:`Oops.. something goes wrong, error : ${e.status} !`,position:"center",timeout:5e3,progressBar:!1,close:!1,icon:"",messageColor:"white",titleColor:"white"}}function M(){return{message:"Sorry, there are no images matching your search query. Please try again!",position:"center",timeout:5e3,progressBar:!1,close:!1,icon:"",messageColor:"white"}}function O(){return{message:"Sorry, you need to fill searсh query",position:"topRight",timeout:5e3,progressBar:!1,close:!1,icon:"",messageColor:"white"}}function E(){return{message:"We're sorry, but you've reached the end of search results.",position:"center",timeout:5e3,progressBar:!1,close:!1,icon:"",messageColor:"white"}}
//# sourceMappingURL=index.js.map
