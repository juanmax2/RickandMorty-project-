(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const e of i)if(e.type==="childList")for(const l of e.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function a(i){const e={};return i.integrity&&(e.integrity=i.integrity),i.referrerPolicy&&(e.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?e.credentials="include":i.crossOrigin==="anonymous"?e.credentials="omit":e.credentials="same-origin",e}function r(i){if(i.ep)return;i.ep=!0;const e=a(i);fetch(i.href,e)}})();const R="https://rickandmortyapi.com/api/character/?page=",U="https://rickandmortyapi.com/api/episode/?page=",F=async(t=1)=>await(await fetch(`${R}${t}`)).json(),H=async t=>{const s=t.map(e=>{let l=e.split("/");return l[l.length-1]}).filter(e=>e!=="");if(s.length===0)return[];let a=`https://rickandmortyapi.com/api/episode/${s.join(",")}`,i=await(await fetch(a)).json();return Array.isArray(i)?i:[i]},M=async(t=1)=>await(await fetch(`${U}${t}`)).json();let c=document.getElementById("list");const $="https://rickandmortyapi.com/api/character";let I=document.getElementById("listEpisodes"),p=document.getElementById("loadMoreEpisodes"),S="favorites",x=document.getElementById("favoriteList"),T=document.getElementById("search"),P=document.getElementById("btnSearch"),k=document.getElementById("filter"),A=document.getElementById("showFilter"),g=document.getElementById("loadMore"),E=1,C=1;const b=k.querySelectorAll('input[type="checkbox"]'),f=()=>{const t=localStorage.getItem(S);return t?JSON.parse(t):[]},L=t=>{const s=f();s.some(a=>a.id===t.id)||(s.push(t),localStorage.setItem(S,JSON.stringify(s))),window.location.reload()},w=t=>{let s=f();s=s.filter(a=>a.id!==t),localStorage.setItem(S,JSON.stringify(s)),window.location.reload()};A.addEventListener("click",()=>{k.classList.toggle("hidden")});const y=async t=>{console.log(t.currentTarget);let s=t.currentTarget,a=s.querySelectorAll("span"),r=s.querySelector("#episodeContainer"),i=s.querySelector("#episodeList");if(a.forEach(e=>{e.id==="visible"&&e.classList.toggle("hidden")}),r.id==="episodeContainer"&&r.classList.toggle("hidden"),!r.classList.contains("hidden")&&i.children.length===0)try{let l=s.getAttribute("data-episodes").split(",");(await H(l)).forEach(o=>{const n=document.createElement("li");n.textContent=`${o.episode} - ${o.name}`,i.appendChild(n)})}catch{i.innerHTML='<li class="text-red-500">Error al cargar los episodios.</li>'}},q=t=>{if(!t||t.length===0)return;const s="./src/img/star.svg",a="./src/img/yellowStar.svg",r=f();t.forEach(i=>{const e=document.createElement("li");let m=r.some(n=>n.id===i.id)?a:s;e.setAttribute("data-episodes",i.episode.join(",")),e.innerHTML=`
                <div id="personaje" class="flex gap-5">
                    <img class="w-[100px] h-[100px]" src="${i.image}" alt="${i.name}"></img>
                    <div class="flex flex-col mt-2 w-[45%] lg:w-[60%] xl:w-[55%]">
                        <span>Nombre: ${i.name}</span>
                        <span>Status: ${i.status}</span>
                        <span>Species: ${i.species}</span>
                        <span class="hidden" id="visible">ID: ${i.id}</span>
                        <span class="hidden" id="visible">Location: ${i.location.name}</span>
                        <div id="episodeContainer" class="hidden">
                            <p>Episodes:</p>
                            <ul id="episodeList">
        
                            </ul>
                        </div>
                    </div>
                    <div class="w-5 pt-17">
                        <img id="favorite" src="${m}" alt="">
                    </div>
                </div>
        
                `,e.classList.add("bg-white"),e.classList.add("w-[100%]"),e.classList.add("rounded-3xl"),e.setAttribute("data-id",`${i.id}`);let o=e.querySelector("#favorite");o&&o.addEventListener("click",n=>{n.stopPropagation(),n.target.src.includes("yellowStar")?(n.target.src=s,w(i.id)):(n.target.src=a,L(i))}),e.addEventListener("click",y),c.append(e)})},j=async()=>{let s=(await F(E)).results;const a="./src/img/star.svg",r="./src/img/yellowStar.svg",i=f();for(let e=0;e<s.length;e++){const l=document.createElement("li");let o=i.some(u=>u.id===s[e].id)?r:a;l.setAttribute("data-episodes",s[e].episode.join(",")),l.innerHTML=`
        <div id="personaje" class="flex gap-5">
            <img class="w-[100px] h-[100px]" src="${s[e].image}" alt="${s[e].name}"></img>
            <div class="flex flex-col mt-2 w-[45%] lg:w-[60%] xl:w-[55%]">
                <span>Nombre: ${s[e].name}</span>
                <span>Status: ${s[e].status}</span>
                <span>Species: ${s[e].species}</span>
                <span class="hidden" id="visible">ID: ${s[e].id}</span>
                <span class="hidden" id="visible">Location: ${s[e].location.name}</span>
                <div id="episodeContainer" class="hidden">
                    <p>Episodes:</p>
                    <ul id="episodeList">

                    </ul>
                </div>
            </div>
            <div class="w-5 pt-17">
                <img id="favorite" src="${o}" alt="">
            </div>
        </div>

        `,l.classList.add("bg-white"),l.classList.add("w-[100%]"),l.classList.add("rounded-3xl"),l.setAttribute("data-id",`${s[e].id}`);let n=l.querySelector("#favorite");n&&n.addEventListener("click",u=>{u.stopPropagation(),u.target.src.includes("yellowStar")?(u.target.src=a,w(s[e].id)):(u.target.src=r,L(s[e]))}),l.addEventListener("click",y),c.append(l)}},N=async()=>{let t=T.value.trim(),s=`${$}?name=${t}`;c.innerHTML="<li>Buscando...</li>";try{const a=await fetch(s);if(a.ok){const i=(await a.json()).results,e="./src/img/star.svg",l="./src/img/yellowStar.svg",m=f();i&&i.length>0?(c.innerHTML="",i.forEach(o=>{const n=document.createElement("li");let h=m.some(d=>d.id===o.id)?l:e;n.setAttribute("data-episodes",o.episode.join(",")),n.innerHTML=`
        <div id="personaje" class="flex gap-5">
            <img class="w-[100px] h-[100px]" src="${o.image}" alt="${o.name}"></img>
            <div class="flex flex-col mt-2 w-[45%] lg:w-[60%] xl:w-[55%]">
                <span>Nombre: ${o.name}</span>
                <span>Status: ${o.status}</span>
                <span>Species: ${o.species}</span>
                <span class="hidden" id="visible">ID: ${o.id}</span>
                <span class="hidden" id="visible">Location: ${o.location.name}</span>
                <div id="episodeContainer" class="hidden">
                    <p>Episodes:</p>
                    <ul id="episodeList">

                    </ul>
                </div>
            </div>
            <div class="w-5 pt-17">
                <img id="favorite" src="${h}" alt="">
            </div>
        </div>

        `,n.classList.add("bg-white"),n.classList.add("w-[100%]"),n.classList.add("rounded-3xl"),n.setAttribute("data-id",`${o.id}`);let v=n.querySelector("#favorite");v&&v.addEventListener("click",d=>{d.stopPropagation(),d.target.src.includes("yellowStar")?(d.target.src=e,w(o.id)):(d.target.src=l,L(o))}),n.addEventListener("click",y),c.append(n)})):c.innerHTML=`<li class="text-gray-500">No se encontraron resultados para "${t}".</li>`}else if(a.status===404){c.innerHTML=`<li class="text-red-500">No se han encontrado resultados para ${t}</li>`;return}}catch(a){console.log(`Error en la petición : ${a}`)}};P.addEventListener("click",N);T.addEventListener("keydown",t=>{t.key==="Enter"&&N()});const B=async()=>{let t=[],s=[];b.forEach(r=>{if(r.checked){const i=r.id.toLowerCase();if(["alive","dead","unknown"].includes(i))t.push(i);else{const e=i.replace(/-/g," ");s.push(e)}}});let a=$+"?";if(t.length>0&&(a+=`status=${t[t.length-1]}&`),s.length>0){const r=s[s.length-1];a+=`species=${encodeURIComponent(r)}&`}if(a.endsWith("&")&&(a=a.slice(0,-1)),a===$+"?")return c.innerHTML=" ",j();try{const r=await fetch(a);if(r.ok){const i=await r.json(),e="./src/img/star.svg",l="./src/img/yellowStar.svg",m=f();c.innerHTML=" ",i.results.forEach(o=>{const n=document.createElement("li");let h=m.some(d=>d.id===o.id)?l:e;n.setAttribute("data-episodes",o.episode.join(",")),n.innerHTML=`
                <div id="personaje" class="flex gap-5">
                    <img class="w-[100px] h-[100px]" src="${o.image}" alt="${o.name}"></img>
                    <div class="flex flex-col mt-2 w-[45%] lg:w-[60%] xl:w-[55%]">
                        <span>Nombre: ${o.name}</span>
                        <span>Status: ${o.status}</span>
                        <span>Species: ${o.species}</span>
                        <span class="hidden" id="visible">ID: ${o.id}</span>
                        <span class="hidden" id="visible">Location: ${o.location.name}</span>
                        <div id="episodeContainer" class="hidden">
                            <p>Episodes:</p>
                            <ul id="episodeList">
        
                            </ul>
                        </div>
                    </div>
                    <div class="w-5 pt-17">
                        <img id="favorite" src="${h}" alt="">
                    </div>
                </div>
        
                `,n.classList.add("bg-white"),n.classList.add("w-[100%]"),n.classList.add("rounded-3xl"),n.setAttribute("data-id",`${o.id}`);let v=n.querySelector("#favorite");v&&v.addEventListener("click",d=>{d.stopPropagation(),d.target.src.includes("yellowStar")?(d.target.src=e,w(o.id)):(d.target.src=l,L(o))}),n.addEventListener("click",y),c.append(n)})}else r.status===404&&(c.innerHTML='<li class="text-red-500">No se encontraron personajes que cumplan con todos los filtros.</li>')}catch(r){console.log("Error al aplicar filtros",r)}},O=t=>{const s=t.currentTarget;b.forEach(a=>{a!==s&&(a.checked=!1)}),c.innerHTML="<li>Aplicando filtro...</li>",setTimeout(()=>{B()},1e3)};b.forEach(t=>{t.addEventListener("change",O)});const D=async()=>{E++,g.textContent="Cargando...";try{const t=await F(E);if(t&&t.results){if(q(t.results),!t.info.next){g.textContent="Fin de los resultados",g.disabled=!0;return}}else g.textContent="Error al cargar",g.disabled=!0}catch{console.error("Error al cargar más personajes",error),g.textContent="Error al cargar"}finally{g.disabled||(g.textContent="Cargar más",g.disabled=!1)}};g.addEventListener("click",D);const W=async()=>{let s=(await M(E)).results;for(let a=0;a<s.length;a++){const r=document.createElement("li");r.innerHTML=`
        <div id="personaje" class="flex gap-5">
            <div class="flex flex-col mt-2">
                <span>Numero: ${s[a].id}</span>
                <span>Nombre: ${s[a].name}</span>
                <span>Fecha: ${s[a].air_date}</span>
                <span>Episode: ${s[a].episode}</span>

        </div>

        `,r.classList.add("bg-white"),r.classList.add("w-[100%]"),r.classList.add("rounded-3xl"),I.append(r)}},J=t=>{!t||t.length===0||t.forEach(s=>{const a=document.createElement("li");a.innerHTML=`
        <div id="personaje" class="flex gap-5">
            <div class="flex flex-col mt-2">
                <span>Numero: ${s.id}</span>
                <span>Nombre: ${s.name}</span>
                <span>Fecha: ${s.air_date}</span>
                <span>Episode: ${s.episode}</span>

        </div>

        `,a.classList.add("bg-white"),a.classList.add("w-[100%]"),a.classList.add("rounded-3xl"),I.append(a)})},_=async()=>{C++,p.textContent="Cargando...";try{const t=await M(C);if(t&&t.results){if(J(t.results),!t.info.next){p.textContent="Fin de los resultados",p.disabled=!0;return}}else p.textContent="Error al cargar",p.disabled=!0}catch{console.error("Error al cargar más episodios",error),p.textContent="Error al cargar"}finally{p.disabled||(p.textContent="Cargar más",p.disabled=!1)}},V=t=>{if(!t||t.length===0)return;const s="./src/img/star.svg",a="./src/img/yellowStar.svg",r=f();t.forEach(i=>{const e=document.createElement("li");let m=r.some(n=>n.id===i.id)?a:s;e.setAttribute("data-episodes",i.episode.join(",")),e.innerHTML=`
                <div id="personaje" class="flex gap-5">
                    <img class="w-[100px] h-[100px]" src="${i.image}" alt="${i.name}"></img>
                    <div class="flex flex-col mt-2 w-[45%] lg:w-[60%] xl:w-[55%]">
                        <span>Nombre: ${i.name}</span>
                        <span>Status: ${i.status}</span>
                        <span>Species: ${i.species}</span>
                        <span class="hidden" id="visible">ID: ${i.id}</span>
                        <span class="hidden" id="visible">Location: ${i.location.name}</span>
                        <div id="episodeContainer" class="hidden">
                            <p>Episodes:</p>
                            <ul id="episodeList">
        
                            </ul>
                        </div>
                    </div>
                    <div class="w-5 pt-17">
                        <img id="favorite" src="${m}" alt="">
                    </div>
                </div>
        
                `,e.classList.add("bg-white"),e.classList.add("w-[100%]"),e.classList.add("rounded-3xl"),e.setAttribute("data-id",`${i.id}`);let o=e.querySelector("#favorite");o&&o.addEventListener("click",n=>{n.stopPropagation(),n.target.src.includes("yellowStar")?(n.target.src=s,w(i.id)):(n.target.src=a,L(i))}),e.addEventListener("click",y),x.append(e)})},K=()=>{const t=f();if(x.innerHTML="",t.length===0){x.innerHTML='<li class="p-4 text-gray-500">Aún no tienes personajes marcados como favoritos.</li>';return}V(t)};p.addEventListener("click",_);K();j();W();
