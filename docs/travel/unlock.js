"use strict";(()=>{var Q=new TextEncoder,pt=Q.encode("family-travel/static/v1");async function ut(t,e,a){let i=Q.encode(t.normalize("NFC")),o=await crypto.subtle.importKey("raw",i,"PBKDF2",!1,["deriveKey"]);return i.fill(0),crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:e,iterations:6e5},o,{name:"AES-GCM",length:256},!1,[a])}function Z(t,e){return ut(e,t.subarray(0,16),"decrypt")}async function O(t,e){let a=await crypto.subtle.decrypt({name:"AES-GCM",iv:t.subarray(16,28),additionalData:pt},e,t.subarray(28));try{return JSON.parse(new TextDecoder().decode(a))}finally{new Uint8Array(a).fill(0)}}var R="access",N="current";function F(t,e){return new Promise((a,i)=>{let o=indexedDB.open("family-travel",1),s,m=!1,d=setTimeout(()=>{m=!0;try{s?.abort()}catch{}i(new Error("Storage timeout"))},2500),p=()=>{clearTimeout(d),m=!0,i(new Error("Storage unavailable"))};o.onerror=o.onblocked=p,o.onupgradeneeded=()=>o.result.createObjectStore(R),o.onsuccess=()=>{let h=o.result;try{if(m)return;s=h.transaction(R,t),s.onabort=p;let g=e(s.objectStore(R));s.oncomplete=()=>{clearTimeout(d),a(g.result)}}catch{p()}finally{h.close()}}})}var j=()=>F("readwrite",t=>t.delete(N));async function J(){let t=await F("readonly",o=>o.get(N));if(!t)return;let{key:e,expires:a}=t,i=a-Date.now();if(Number.isSafeInteger(a)&&i>0&&i<=2592e6&&e?.type==="secret"&&e.algorithm.name==="AES-GCM"&&e.algorithm.length===256&&e.extractable===!1&&e.usages.length===1&&e.usages[0]==="decrypt")return t;await j()}async function Y(t){let e=Date.now()+2592e6;return await F("readwrite",a=>a.put({key:t,expires:e},N)),e}var mt={browser:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>',addHome:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M9 10h6m-3-3v6m-1 5h2"/>',external:'<path d="M6 18 18 6M7 6h11v11"/>',idea:'<path d="M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zM10 21h4M9 8a3 3 0 0 1 3-3"/>',bed:'<path d="M3 4v16m18 0v-7a3 3 0 0 0-3-3h-6v6M3 16h18"/><circle cx="7.5" cy="10.5" r="2.5"/>',van:'<path d="M5 18H2V6a2 2 0 0 1 2-2h11l4 6 3 2v6h-2M9 18h6M2 11h17M8 4v7m6-7v7"/><circle cx="7" cy="18" r="2.2"/><circle cx="17.5" cy="18" r="2.2"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',lock:'<rect x="4.5" y="10" width="15" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 018 0v3m-4 5v1.5"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',hide:'<path d="M3 3l18 18M6 6.9C3.5 9 2 12 2 12s3.5 7 10 7q3 0 5-1.6M10 5q7-1 12 7l-2.5 3.5M10 10a3 3 0 004 4"/>',arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.3 9.5a2.7 2.7 0 115 1.4c-.7 1-2.3 1.1-2.3 2.7M12 16.7v.1"/>',plane:'<path fill="currentColor" stroke="none" d="M22.8 12c0-1.1-1.4-1.9-3-1.9h-4.4L9 1.8H6.4l3.2 8.3H5.3l-2.2-3H1.3l1.2 4.9-1.2 4.9h1.8l2.2-3h4.3l-3.2 8.3H9l6.4-8.3h4.4c1.6 0 3-.8 3-1.9Z"/>',logout:'<path d="M10 4H5a2 2 0 00-2 2v12a2 2 0 002 2h5m6-13 5 5-5 5m-7-5h12"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0Z"/><circle cx="12" cy="10" r="2.7"/>',bell:'<path d="M6 9a6 6 0 1112 0c0 6 3 6 3 8H3c0-2 3-2 3-8m4 11q2 3 4 0M12 2v1"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h3m3 0h2"/>',bag:'<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M9 7V4q0-1 1-1h4q1 0 1 1v3M7 7v14m10-14v14"/>',check:'<path d="m7 12 3 3 7-7"/><rect x="3" y="3" width="18" height="18" rx="4"/>',phone:'<path d="M8 3H5a2 2 0 00-2 2c.8 8.6 7.4 15.2 16 16a2 2 0 002-2v-3l-5-2-2 2c-3-1.4-4.6-3-6-6l2-2Z"/>',down:'<path d="m6 9 6 6 6-6"/>',people:'<circle cx="9" cy="7" r="3.5"/><path d="M2 20a7 7 0 0114 0m-1-16q6 3 1 7m2 3q4 1 4 6"/>',up:'<path d="M12 21V4m-7 7 7-7 7 7"/>'};function l(t){return`<svg class="icon ico-${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${mt[t]}</svg>`}function X(t){return t.roomTypes?.reduce((e,a)=>e+a.count,0)??0}function z(t){let e=t.checkIn?.slice(0,10)??t.startDate,a=t.checkOut?.slice(0,10)??t.endDate;return e&&a?(Date.parse(a)-Date.parse(e))/864e5:0}var P=t=>`/downloads/${t}.pdf`;function v(t,e=!1){let a=new Date(t.slice(0,10)+"T00:00:00Z");return(e?a.getUTCFullYear()+"\uB144 ":"")+(a.getUTCMonth()+1)+"\uC6D4 "+a.getUTCDate()+"\uC77C("+"\uC77C\uC6D4\uD654\uC218\uBAA9\uAE08\uD1A0"[a.getUTCDay()]+")"}var S=t=>t.slice(11,16),I=(t,e)=>t.zones[e.slice(-6)]??"UTC"+e.slice(-6),T=(t,e)=>Date.parse(t.at)-Date.parse(e.at);function ht(t,e){return t.events.filter(a=>a.kind==="\uC9D1\uD569"&&a.status==="\uD655\uC815"&&a.place?.trim()&&Date.parse(a.at)>e).sort(T)[0]}function tt(t,e){let a=t.flights.map(f=>({at:f.from.at,offset:f.to.at.slice(-6)})).sort(T),i=a.filter(f=>Date.parse(f.at)<=e).at(-1)?.offset??t.startOffset,o=-Date.parse("1970-01-01T00:00:00"+i),s=new Date(e+o).toISOString().slice(0,10),m=Date.parse(s+"T00:00:00Z")+864e5-o,d=s<t.days[0].date,p=s>t.days[t.days.length-1].date,h=a.find(f=>Date.parse(f.at)>e),g=ht(t,e),b=Math.min(m,h?Date.parse(h.at):1/0,g?Date.parse(g.at):1/0);return{today:s,before:d,after:p,meeting:g,refresh:b}}var n=t=>t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");function k(t){return t!=="\uD655\uC815"&&t!=="\uAC80\uD1A0 \uC911"?"":`<span class="badge ${t==="\uD655\uC815"?"ok":"review"}">${n(t)}</span>`}var M=t=>t?.trim()?`<a class="action" rel="noreferrer" target="_blank" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(t)}">${l("pin")}\uC9C0\uB3C4 \uC5F4\uAE30</a>`:"",et=(t,e)=>`<time datetime="${n(e)}">${v(e)} ${S(e)} <small>${n(I(t,e))} \uC2DC\uAC01</small></time>`;function gt(t,e){if(!t||!e)return t||e?v(t??e):"";let a=t.slice(0,7)===e.slice(0,7)?v(e).split(" ")[1]:v(e);return v(t)+" ~ "+a}function at(t,e){let a=e.transfer;return a?`<p class="transfer"><strong>\uACF5\uD56D \uC774\uB3D9</strong> ${k(a.status)}<br>${v(a.date)} ${n(a.period)} ${n(a.title)} \u2192 ${v(e.from.at)} ${S(e.from.at)} ${n(e.from.place)} \uCD9C\uBC1C (${n(I(t,e.from.at))} \uC2DC\uAC01)${a.detail?"<br>"+n(a.detail):""}</p>`:""}function ft(t,e){let a=e.pickup;if(!a)return"";let i=a.phone.replace(/[ -]/g,"");return`<article class="pickup-card">
    <h3>${l("van")} ${n(a.title)} ${k(a.status)}</h3>
    <p class="booked">\uD53D\uC5C5 \uC608\uC57D \xB7 <time datetime="${n(a.at)}">${v(a.at)} ${S(a.at)} <small>(${n(I(t,a.at))})</small></time></p>
    <p>${n(a.airport)} \xB7 ${n(e.number)}</p>
    <div class="meeting-point">
      <strong>${l("pin")} ${n(a.meetingPoint)}</strong>
      <p>${n(a.directions)}</p>
    </div>
    <h4>\uD074\uB8E9 \uD53D\uC5C5 \uBC14\uC6B0\uCC98</h4>
    <p>${n(a.vehicle)}</p>
    <p>\uC9C1\uC6D0\uC5D0\uAC8C \uBC14\uC6B0\uCC98 \uB450 \uC7A5\uC744 \uBCF4\uC5EC \uC8FC\uC138\uC694. 2\uCABD\uC5D0 \uAE38 \uC548\uB0B4 \uC0AC\uC9C4\uC774 \uC788\uC5B4\uC694.</p>
    <div class="voucher-list">${a.vouchers.map((o,s)=>`<a class="voucher" href="${n(P(o))}">
        <span>\uBC34 ${s+1} \uBC14\uC6B0\uCC98<small>PDF \uB2E4\uC6B4\uB85C\uB4DC</small></span>${l("download")}
      </a>`).join("")}</div>
    <small class="privacy">${l("lock")}\uC608\uC57D\uC790 \uC5F0\uB77D\uCC98\uAC00 \uD3EC\uD568\uB3FC \uC788\uC5B4\uC694. \uAC00\uC871\uB07C\uB9AC\uB9CC \uACF5\uC720\uD574 \uC8FC\uC138\uC694.</small>
    <div class="destination">
      <h4>\uB3C4\uCC29\uC9C0</h4>
      <strong>${n(a.destination)}</strong>
      <p lang="en">${n(a.address)}</p>
      ${M(a.destination+", "+a.address)}
    </div>
    <details class="pickup-more">
      <summary>\uC9D0\uACFC \uB300\uAE30 \uC2DC\uAC04 \uC548\uB0B4 ${l("down")}</summary>
      <p>${n(a.luggage)}</p><p>${n(a.waiting)}</p>
    </details>
    <div class="operator">
      <h4>\uC6B4\uC601\uC0AC \xB7 ${n(a.operator)}</h4>
      <a href="tel:${n(i)}">${l("phone")} ${n(a.phone)}</a>
      <a href="mailto:${n(a.email)}">${n(a.email)}</a>
    </div>
  </article>`}function $t(t,e){let a=t.events.filter(s=>s.at.startsWith(e)).map(s=>({at:s.at,title:s.title,status:s.status,body:[s.place&&n(s.place),s.detail&&n(s.detail),M(s.mapQuery)].filter(Boolean).join("<br>")})),i=[],o=[];t.hotels.forEach((s,m)=>{let d=`<a class="stay-jump" href="#hotel-${m}">${n(s.title)} ${l("arrow")}</a>`;s.checkIn?.startsWith(e)&&a.push({at:s.checkIn,title:"\uCCB4\uD06C\uC778 \uAC00\uB2A5",status:s.status,body:d}),s.checkOut?.startsWith(e)&&a.push({at:s.checkOut,title:"\uCCB4\uD06C\uC544\uC6C3 \uB9C8\uAC10",status:s.status,body:d}),s.breakfast?.dates.includes(e)&&o.push(`<div class="stay-note"><strong>\uC544\uCE68 \xB7 \uC870\uC2DD \uD3EC\uD568</strong> \xB7 \uAC1D\uC2E4\uB2F9 ${s.breakfast.perRoom}\uBA85${d}</div>`);let p=s.status==="\uD655\uC815";!s.checkOut&&s.endDate===e&&o.push(`<div class="stay-note"><strong>${p?"\uCCB4\uD06C\uC544\uC6C3":"\uCCB4\uD06C\uC544\uC6C3 \uC608\uC815"}</strong>${d}</div>`),!s.checkIn&&s.startDate===e&&i.push(`<div class="stay-note"><strong>${p?"\uB3C4\uCC29 \uD6C4 \uC219\uC18C":"\uCCB4\uD06C\uC778 \uC608\uC815"}</strong> \xB7 ${z(s)}\uBC15${d}</div>`)});for(let s of t.flights){for(let[m,d]of[[s.from,"\uCD9C\uBC1C"],[s.to,"\uB3C4\uCC29"]])m.at.startsWith(e)&&a.push({at:m.at,title:m.place+" "+d,status:s.status,body:n(s.airline+" "+s.number)});s.pickup?.at.startsWith(e)&&i.push(`<a class="pickup-link" href="#pickup">${l("van")}<span>${n(s.pickup.title)}<small>${n(s.pickup.meetingPoint)} \xB7 \uBC14\uC6B0\uCC98 \uBCF4\uAE30</small></span>${l("arrow")}</a>`),(s.transfer?.date===e||s.transfer&&s.from.at.startsWith(e))&&i.push(at(t,s))}return o.join("")+a.sort(T).map(s=>`<div class="moment">
    <time datetime="${n(s.at)}">${S(s.at)}<small>${n(I(t,s.at))} \uC2DC\uAC01</small></time>
    <div><strong>${n(s.title)}</strong> ${k(s.status)}${s.body?"<p>"+s.body+"</p>":""}</div>
  </div>`).join("")+i.join("")||"<p>\uC138\uBD80 \uC77C\uC815\uACFC \uC774\uB3D9 \uBC29\uBC95\uC740 \uC815\uD574\uC9C0\uBA74 \uC548\uB0B4\uD560\uAC8C\uC694.</p>"}function bt(t){return t.flights.map(e=>`<article class="flight">
    <h3>${n(e.leg)} \xB7 ${n(e.airline)} ${n(e.number)} ${k(e.status)}</h3>
    <div class="airports">${[e.from,e.to].map((a,i)=>`${i?l("plane"):""}<div>
        <strong>${n(a.place)} ${i?"\uB3C4\uCC29":"\uCD9C\uBC1C"}</strong>
        <time datetime="${n(a.at)}">${S(a.at)}</time>
        <small>${v(a.at)}<br>${n(I(t,a.at))} \uC2DC\uAC01</small>
    </div>`).join("")}</div>
    ${at(t,e)}
  </article>`).join("")}function vt(t,e,a){let i=z(e),o=X(e),s=e.status==="\uD655\uC815"&&/^\+?[0-9][0-9 -]{2,22}$/.test(e.phone??"")?e.phone:void 0,m=e.roomTypes??[],d=e.confirmations??[],p=d.reduce((c,$)=>c+$.adults+$.children,0),h=m.some(c=>c.vouchers?.length),g=0,b=e.checkIn??e.startDate,f=e.checkOut??e.endDate,y=i?" \xB7 "+i+"\uBC15":"",r=b&&e.status!=="\uD655\uC815"?"&nbsp;\uC608\uC815":"",u=e.detail?.replace(/(^|[.!?] )[^.!?]*확인이?\s*필요해요\.?$/u,"$1").trim();return`<article class="hotel-card" id="hotel-${a}">
    <div class="stay-period">${l("bed")} ${gt(b,f)}${y}${r}</div>
    <h3>${n(e.title)} ${k(e.status)}</h3>
    ${e.englishName?`<p class="hotel-en" lang="en">${n(e.englishName)}</p>`:""}
    ${e.checkIn||e.checkOut?`<div class="stay-hours">
      ${e.checkIn?`<div>\uCCB4\uD06C\uC778<time datetime="${n(e.checkIn)}">${S(e.checkIn)} \uC774\uD6C4</time></div>`:""}
      ${e.checkOut?`<div>\uCCB4\uD06C\uC544\uC6C3<time datetime="${n(e.checkOut)}">${S(e.checkOut)} \uC774\uC804</time></div>`:""}
      <small>${n(I(t,e.checkIn??e.checkOut))} \uD604\uC9C0 \uC2DC\uAC01</small>
    </div>`:""}
    ${u?`<p>${n(u)}</p>`:""}
    ${e.address?`<p class="hotel-address">${n(e.address)}</p>`:""}
    ${e.note&&!e.note.endsWith("\uC608\uC57D \uB0B4\uC5ED\uC5D0\uC11C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")?`<p>${n(e.note)}</p>`:""}
    <div class="hotel-actions">${M(e.mapQuery)}
      ${e.airbnbId&&/^[0-9]+$/.test(e.airbnbId)?`<a class="action" target="_blank" rel="noreferrer" href="https://www.airbnb.co.kr/rooms/${e.airbnbId}">\uC5D0\uC5B4\uBE44\uC564\uBE44\uC5D0\uC11C \uC219\uC18C \uBCF4\uAE30 ${l("arrow")}</a>`:""}
      ${s?`<a class="action hotel-call" href="tel:${s.replace(/[ -]/g,"")}">${l("phone")} ${n(s)}</a>`:""}
    </div>
    ${e.rooms?"<p>\uAC1D\uC2E4 \uBC30\uC815 "+n(e.rooms)+"</p>":""}
    ${o?`<div class="room-summary">
      <strong>\uAC1D\uC2E4 ${o}\uAC1C${p?" \xB7 \uCD1D "+p+"\uBA85":""}${e.maxPerRoom?" \xB7 \uAC1D\uC2E4\uB2F9 \uCD5C\uB300 "+e.maxPerRoom+"\uBA85":""}</strong>
      ${e.payment?`<p>${n(e.payment)}</p>`:""}
      ${e.breakfast?`<p><strong>\uC870\uC2DD \uD3EC\uD568</strong> \xB7 ${e.breakfast.dates.map(c=>"<span>"+v(c)+"</span>").join(", ")}<br>\uAC1D\uC2E4\uB2F9 ${e.breakfast.perRoom}\uBA85 \xB7 \uD558\uB8E8 \uCD1D ${o*e.breakfast.perRoom}\uBA85</p>`:""}
    </div>`:""}
    ${d.length||h?`<h4 id="hotel-${a}-files">${n(e.shortName??e.title)} <span>${d.length?"\uC608\uC57D \uD655\uC778\uC11C":"\uCCB4\uD06C\uC778 \uBC14\uC6B0\uCC98"}</span></h4>
      ${e.checkInGuide?`<p>${n(e.checkInGuide)}</p>`:""}
      <small class="privacy">${l("lock")}${h?"\uC608\uC57D \uBC88\uD638\uC640 PIN\uC774 \uB4E4\uC5B4 \uC788\uC5B4\uC694. \uC678\uBD80\uC5D0 \uACF5\uC720\uD558\uC9C0 \uB9C8\uC138\uC694. \uC544\uB798 \uBC88\uD638\uB294 \uD30C\uC77C \uC21C\uC11C\uC608\uC694.":"\uC608\uC57D\uC790 \uC815\uBCF4\uAC00 \uB4E4\uC5B4 \uC788\uC5B4\uC694. \uAC00\uC871\uB07C\uB9AC\uB9CC \uACF5\uC720\uD574 \uC8FC\uC138\uC694."}</small>`:""}
    ${d.length?`<div class="hotel-files confirmations">${d.map(c=>{let $="\uC131\uC778 "+c.adults+"\uBA85"+(c.children?" \xB7 \uC544\uB3D9 "+c.children+"\uBA85":"");return`<a href="${n(P(c.id))}" aria-label="\uAC1D\uC2E4 ${c.rooms}\uAC1C ${$} \uC608\uC57D \uD655\uC778\uC11C PDF \uB2E4\uC6B4\uB85C\uB4DC">
        <span>\uAC1D\uC2E4 ${c.rooms}\uAC1C<small>${$}</small></span><span>${l("download")} PDF</span>
      </a>`}).join("")}</div>`:""}
    ${m.map(c=>`<div class="room-group">
      <strong>${n(c.title)} \xB7 ${c.count}\uAC1C</strong>
      <p>${n(c.beds)}</p>
      ${c.vouchers?.length?`<div class="hotel-files">${c.vouchers.map($=>{let E=++g;return`<a href="${n(P($))}" aria-label="${n(c.title)} \uBC14\uC6B0\uCC98 ${E} PDF \uB2E4\uC6B4\uB85C\uB4DC">${l("download")} \uBC14\uC6B0\uCC98 ${E} <small>PDF</small></a>`}).join("")}</div>`:""}
    </div>`).join("")}
    ${m.some(c=>c.cancellation)?`<details class="hotel-policy">
      <summary>\uAC1D\uC2E4\uBCC4 \uCDE8\uC18C \uADDC\uC815 ${l("down")}</summary>
      ${m.filter(c=>c.cancellation).map(c=>`<p><strong>${n(c.title)}</strong><br>${n(c.cancellation)}</p>`).join("")}
    </details>`:""}
  </article>`}function nt(t){return!t||!/^https:\/\/www\.google\.com\/maps\/@\/data=![\w!-]+$/.test(t.url)?"":`<a class="map-list" href="${n(t.url)}" target="_blank" rel="noopener noreferrer">
    ${l("pin")}<span>${n(t.title)}<small>Google \uC9C0\uB3C4\uC5D0\uC11C \uBCF4\uAE30</small></span>${l("external")}
  </a>`}function yt(t){let e=t.places.map(a=>`<article>
    <h3>${n(a.title)} ${k(a.status)}</h3>
    ${a.address?"<p>"+n(a.address)+"</p>":""}
    ${a.detail?"<p>"+n(a.detail)+"</p>":""}${M(a.mapQuery)}
  </article>`);for(let a of t.events.filter(i=>i.kind==="\uC774\uB3D9").sort(T))e.push(`<article><h3>${n(a.title)} ${k(a.status)}</h3><p>${et(t,a.at)}</p>
      ${a.place?"<p>\uD0D1\uC2B9 \uC7A5\uC18C "+n(a.place)+"</p>":""}${a.detail?"<p>"+n(a.detail)+"</p>":""}${M(a.mapQuery)}</article>`);return nt(t.mapList)+e.join("")||"<p>\uB2E4\uB978 \uC774\uB3D9 \uC77C\uC815\uACFC \uBC29\uBB38\uC9C0\uB294 \uC815\uD574\uC9C0\uBA74 \uC548\uB0B4\uD560\uAC8C\uC694.</p>"}function U(t){return t.days.length?`${n(t.author)}\uC758 ${t.days.length}\uC77C \uC5EC\uD589 ${t.kind==="\uC77C\uC815"?"\uC77C\uC815":"\uC81C\uC548"}`:`${n(t.author)}\uC758 \uC5EC\uD589 \uCD94\uCC9C`}function st(t,e,a){let i=t.kind==="\uC77C\uC815",o=`${n(t.author)}\uC758 ${i?"\uC77C\uC815":"\uC81C\uC548 \xB7 \uBBF8\uD655\uC815"}`,s=a?`<small>${o}</small>${n(a)}`:U(t);return`<a class="idea-jump${i?" family-plan":""}" href="#${n(e)}">
    ${l(i?"calendar":"idea")}<span>${s}</span>${l("arrow")}
  </a>`}function wt(t,e){return t.map((a,i)=>{let o=a.days.find(s=>s.date===e);return o?st(a,`idea-${i}-${e}`,o.title):""}).join("")}function kt(t){let e=t.mapUrl&&/^https:\/\/maps\.app\.goo\.gl\/[\w-]+(?:\?g_st=ac)?$/.test(t.mapUrl),a=t.tourUrl&&/^https:\/\/www\.monkeytravel\.com\/[\w./-]+\?product_id=\d+$/.test(t.tourUrl),i=e?t.mapUrl:a?t.tourUrl:void 0,o=`<span>${n(t.title)}${t.detail?`<small>${n(t.detail)}</small>`:""}</span>`;return i?`<li><a class="pick" href="${n(i)}" target="_blank" rel="noopener noreferrer">
    ${o}<b>${e?"\uC9C0\uB3C4":"\uD22C\uC5B4"}${l("external")}</b></a></li>`:`<li class="pick">${o}</li>`}function xt(t,e){let a=t.cities??[];return a.length?`<div class="city-index">${a.map((i,o)=>`<a href="#plan-${e}-city-${o}">${n(i.name)}${l("down")}</a>`).join("")}</div>
    ${a.map((i,o)=>`<article class="city-picks paper" id="plan-${e}-city-${o}">
      <h3>${l("pin")}${n(i.name)}</h3>
      ${i.groups.map(s=>`<div>
        <h4>${n(s.title)}</h4>
        <ul>${s.items.map(kt).join("")}</ul>
      </div>`).join("")}
    </article>`).join("")}`:""}function St(t){return t.length?`<section id="ideas" aria-label="\uAC00\uC871\uC758 \uC5EC\uD589 \uC81C\uC548\uACFC \uC77C\uC815">
    ${t.map((e,a)=>`<div class="idea-plan${e.kind==="\uC77C\uC815"?" family-plan":""}" id="plan-${a}">
      ${e.days.length?e.kind==="\uC77C\uC815"?`<h2>${l("calendar")}${U(e)}</h2>`:`<h2>${l("idea")}${U(e)} <span class="badge">\uBBF8\uD655\uC815</span></h2>
        <p>\uC2DC\uAC04\uC740 \uD604\uC9C0 \uAE30\uC900\uC774\uC5D0\uC694. \uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uD65C\uB3D9\uC740 \uAC00\uC871 \uCE74\uD1A1\uBC29\uC5D0 \uC54C\uB824 \uC8FC\uC138\uC694.</p>`:`<h2>${l("idea")}${U(e)} <span class="badge">\uB0A0\uC9DC \uBBF8\uC815</span></h2>`}
      ${e.days.length?`<div class="paper">
        ${e.days.map((i,o)=>`<article class="idea-day" id="idea-${a}-${n(i.date)}">
          <div class="idea-meta"><b>${o+1}\uC77C\uCC28</b><time datetime="${n(i.date)}">${v(i.date)}</time><span>${n(i.location)}</span></div>
          <h3>${n(i.title)}</h3>
          <dl>${i.activities.map(s=>`<div><dt>${n(s.period)}</dt>
            <dd>${s.highlight?`<strong>${n(s.highlight)}</strong>`:""}${n(s.text)}</dd>
          </div>`).join("")}</dl>
          <div class="idea-footer"><span>${n(e.author)}\uC758 ${e.kind==="\uC77C\uC815"?"\uC77C\uC815":"\uC81C\uC548"}</span>
            <a href="#day-${n(i.date)}">\uC774\uB0A0 \uC77C\uC815 \uBCF4\uAE30 ${l("arrow")}</a>
          </div>
        </article>`).join("")}
      </div>`:""}
      ${xt(e,a)}
    </div>`).join("")}
  </section>`:""}function rt(t,e){let{today:a,before:i,after:o,meeting:s,refresh:m}=tt(t,e),d=t.suggestions?.filter(r=>r.days.length||r.cities?.length)??[],p=t.flights.map(r=>ft(t,r)).join(""),h=t.flights.reduce((r,u)=>r+(u.pickup?.vouchers.length??0),0),g=t.hotels.map((r,u)=>vt(t,r,u)).join(""),b=t.hotels.flatMap((r,u)=>{let c=(r.roomTypes??[]).reduce((E,w)=>E+(w.vouchers?.length??0),r.confirmations?.length??0),$=r.confirmations?.length?"\uD655\uC778\uC11C":"\uBC14\uC6B0\uCC98";return c?[{i:u,count:c,label:$,name:r.shortName??"\uD638\uD154"}]:[]}),f=t.hotels.flatMap(r=>r.phone?[{title:r.title,status:r.status,phone:r.phone}]:[]),y=[...t.contacts,...f].filter(r=>r.status==="\uD655\uC815"&&/^\+?[0-9][0-9 -]{2,22}$/.test(r.phone));return`<main class="guide" data-refresh-after="${m-e}" data-trip="${n(t.id)}">
    <div class="overview">
      <h1>${n(t.title)}</h1>
      ${k(t.status)}
    </div>
    <p class="dates">${v(t.days[0].date,!0)} ~ ${v(t.days.at(-1).date)}</p>
    <div class="route">${l("pin")} ${n(t.route)} <span></span> ${l("people")} ${t.people}\uBA85</div>
    <section class="meet">
      <h2>${l("pin")} \uB2E4\uC74C \uC9D1\uD569</h2>
      ${s?`<p>${et(t,s.at)}</p><strong>${n(s.place)}</strong>
        ${s.detail?"<p>"+n(s.detail)+"</p>":""}${M(s.mapQuery)}`:`<p>${o?"\uC5EC\uD589\uC774 \uB05D\uB0AC\uC5B4\uC694. \uC544\uB798\uC5D0\uC11C \uC9C0\uB09C \uC77C\uC815\uC744 \uBCFC \uC218 \uC788\uC5B4\uC694.":"\uB2E4\uC74C \uC9D1\uD569 \uC2DC\uAC04\uACFC \uC7A5\uC18C\uB294 \uC815\uD574\uC9C0\uBA74 \uC5EC\uAE30\uC5D0 \uC548\uB0B4\uD560\uAC8C\uC694."}</p>`}
    </section>
    <section class="notices">
      <h2>${l("bell")} \uACF5\uC9C0\uC640 \uBCC0\uACBD\uC0AC\uD56D</h2>
      ${p?`<a class="pickup-link" href="#pickup">${l("van")}<span>\uACF5\uD56D \uD53D\uC5C5 \uC548\uB0B4 \xB7 \uBC14\uC6B0\uCC98 ${h}\uC7A5</span>${l("arrow")}</a>`:""}
      <div class="hotel-shortcuts primary-shortcuts">
        ${g?`<a class="hotel-link" href="#hotels">${l("bed")} \uC219\uC18C \uC548\uB0B4</a>`:""}
        <a class="hotel-link" href="#flights">${l("plane")} \uD56D\uACF5\uD3B8 \uC548\uB0B4</a>
      </div>
      ${b.length||t.hotels.some(r=>r.airbnbId)?`<div class="hotel-shortcuts">
        ${b.map(({i:r,name:u,label:c,count:$})=>`<a class="hotel-link" href="#hotel-${r}-files">${l("download")} ${n(u)} ${c} ${$}\uC7A5</a>`).join("")}
        ${t.hotels.map((r,u)=>r.airbnbId?`<a class="hotel-link" href="#hotel-${u}">${l("bed")} ${n(r.title)}</a>`:"").join("")}
      </div>`:""}
      ${d.map((r,u)=>st(r,u===0?"ideas":"plan-"+u)).join("")}
      ${nt(t.mapList)}
      ${t.notices.map(r=>`<div class="notice">${r.title.endsWith("\uD655\uC778 \uC911\uC774\uC5D0\uC694")?"":`<h3>${n(r.title)} ${k(r.status)}</h3>`}<p>${n(r.text)}</p></div>`).join("")||"<p>\uC0C8 \uACF5\uC9C0\uAC00 \uC5C6\uC5B4\uC694.</p>"}
      <small>\uCD5C\uC885 \uC218\uC815 <time datetime="${n(t.updatedAt)}">${v(t.updatedAt,!0)} ${S(t.updatedAt)} (${n(I(t,t.updatedAt))})</time></small>
    </section>
    <nav aria-label="\uBC14\uB85C\uAC00\uAE30">
      <a href="#days">${l("calendar")}\uC77C\uC815</a>
      ${d.length?`<a href="#ideas">${l("idea")}\uC81C\uC548</a>`:""}
      <a href="#info" aria-label="\uC5EC\uD589 \uC815\uBCF4">${l("bag")}<span><span class="nav-detail">\uC5EC\uD589 </span>\uC815\uBCF4</span></a>
      ${g?`<a href="#hotels">${l("bed")}\uC219\uC18C</a>`:""}
      <a href="#flights">${l("plane")}\uD56D\uACF5\uD3B8</a>
      <a href="#pack">${l("check")}\uC900\uBE44\uBB3C</a>
      <a href="#contact" aria-label="\uAE34\uAE09 \uC5F0\uB77D">${l("phone")}<span>\uAE34\uAE09<span class="nav-detail"> \uC5F0\uB77D</span></span></a>
    </nav>
    <section id="days">
      <div class="section-title"><h2>\uB0A0\uC9DC\uBCC4 \uC77C\uC815</h2><button type="button" id="all">${o?"\uBAA8\uB450 \uC811\uAE30":"\uBAA8\uB450 \uD3BC\uCE58\uAE30"}</button></div>
      <div class="paper">${t.days.map((r,u)=>{let c=k(r.status);return`<details class="day"${o||i&&u===0||r.date===a?" open":""} id="day-${n(r.date)}">
        <summary><span>${v(r.date)}${r.date===a?" \xB7 \uC624\uB298":""}</span><b>${n(r.title)}</b>${l("down")}</summary>
        <div class="schedule">${c?`<div class="day-status">\uC77C\uC815 \uC0C1\uD0DC ${c}</div>`:""}${$t(t,r.date)}${wt(d,r.date)}</div>
      </details>`}).join("")}</div>
    </section>
    ${St(d)}
    <section id="info">
      ${p?`<div id="pickup"><h2>\uACF5\uD56D \uD53D\uC5C5</h2><div class="paper">${p}</div></div>`:""}
      ${g?`<div id="hotels"><h2>\uC219\uC18C \uC548\uB0B4</h2>${g}</div>`:""}
      <h2 id="flights">\uD56D\uACF5\uD3B8</h2>
      <div class="paper">${bt(t)||"<p>\uD56D\uACF5\uD3B8\uC774 \uC815\uD574\uC9C0\uBA74 \uC548\uB0B4\uD560\uAC8C\uC694.</p>"}</div>
      <h2>\uC774\uB3D9 \xB7 \uBC29\uBB38\uC9C0</h2><div class="paper">${yt(t)}</div>
    </section>
    <section id="pack">
      <div class="section-title"><h2>\uC900\uBE44\uBB3C</h2><output aria-live="polite" id="progress"></output></div>
      <div class="paper">${t.checklist.map(r=>`<label class="task"><input type="checkbox" value="${n(r.id)}"><span>${n(r.label)}</span></label>`).join("")}</div>
      <p id="storage">\uC774 \uAE30\uAE30\uC640 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uB9CC \uC800\uC7A5\uB3FC\uC694.</p>
    </section>
    <section id="contact">
      <h2>\uAE34\uAE09 \uC5F0\uB77D\uCC98</h2><div class="paper">${y.map(r=>`<article><h3>${n(r.title)}</h3><a class="action" href="tel:${r.phone.replace(/[ -]/g,"")}">${l("phone")}\uC804\uD654 \uAC78\uAE30 ${n(r.phone)}</a></article>`).join("")||"<p>\uC544\uC9C1 \uD655\uC778\uB41C \uAE34\uAE09 \uC5F0\uB77D\uCC98\uAC00 \uC5C6\uC5B4\uC694.</p>"}</div>
    </section>
    <footer><a href="#top">${l("up")}\uB9E8 \uC704\uB85C</a><form method="post" action="/logout"><button>${l("logout")}\uB85C\uADF8\uC544\uC6C3</button></form></footer>
  </main>`}var x=t=>document.querySelector(t),V=x("#size");function ot(t){document.documentElement.classList.toggle("large",t),V.setAttribute("aria-pressed",String(t)),x("#size-text").textContent=t?"\uAE30\uBCF8 \uAE00\uC528":"\uD070 \uAE00\uC528"}try{ot(sessionStorage.getItem("large")==="yes")}catch{}V.addEventListener("click",()=>{let t=V.getAttribute("aria-pressed")!=="true";ot(t);try{sessionStorage.setItem("large",t?"yes":"no")}catch{}});var q=x("#show");if(q){let t=x("#password");q.addEventListener("click",()=>{let e=t.type==="password";t.type=e?"text":"password",q.setAttribute("aria-pressed",String(e)),q.setAttribute("aria-label",e?"\uBE44\uBC00\uBC88\uD638 \uC228\uAE30\uAE30":"\uBE44\uBC00\uBC88\uD638 \uBCF4\uAE30")}),t.addEventListener("input",()=>{t.removeAttribute("aria-invalid");let e=x("#problem");e&&(e.hidden=!0)})}function It(t,e){let a=[...document.querySelectorAll(".task input")],i="checklist:"+t.dataset.trip,o=()=>{x("#storage").textContent="\uC800\uC7A5\uD560 \uC218 \uC5C6\uC5B4\uC694. \uC9C0\uAE08 \uC774 \uD654\uBA74\uC5D0\uC11C\uB9CC \uCCB4\uD06C\uD560 \uC218 \uC788\uC5B4\uC694."};function s(d){let p=a.filter(h=>h.checked).map(h=>h.value);if(x("#progress").textContent=p.length===a.length?"\uBAA8\uB450 \uC644\uB8CC":p.length+" / "+a.length+" \uC644\uB8CC",d)try{localStorage.setItem(i,JSON.stringify(p))}catch{o()}}function m(){try{let d=new Set(JSON.parse(localStorage.getItem(i)||"[]"));a.forEach(p=>{p.checked=d.has(p.value)})}catch{o()}s(!1)}m(),window.addEventListener("storage",d=>{d.key===i&&m()},{signal:e}),a.forEach(d=>d.addEventListener("change",()=>s(!0)))}var it=x(".guide");it&&G(it);function G(t,e=()=>location.reload()){let a=new AbortController,{signal:i}=a;It(t,i);let o=[...document.querySelectorAll(".day")],s=x("#all"),m=()=>o.every(r=>r.open);s.addEventListener("click",()=>{let r=!m();o.forEach(u=>{u.open=r})}),o.forEach(r=>r.addEventListener("toggle",()=>{s.textContent=m()?"\uBAA8\uB450 \uC811\uAE30":"\uBAA8\uB450 \uD3BC\uCE58\uAE30"}));function d(){let r=o.find(u=>"#"+u.id===location.hash);r&&!r.open&&(r.open=!0,r.scrollIntoView({block:"start"}))}d(),window.addEventListener("hashchange",d,{signal:i});let p=Number(t.dataset.refreshAfter),h=Date.now()+p,g=()=>{!document.hidden&&Date.now()>=h&&e()},b=setTimeout(g,p+1e3);document.addEventListener("visibilitychange",g,{signal:i});let f=[...document.querySelectorAll("nav a")];function y(){let r=f.filter(c=>x(c.hash).getBoundingClientRect().top<=130).at(-1),u=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4;for(let c of f)c===(u?f.at(-1):r)?c.setAttribute("aria-current","location"):c.removeAttribute("aria-current")}return y(),window.addEventListener("scroll",y,{passive:!0,signal:i}),()=>{clearTimeout(b),a.abort()}}window.addEventListener("pageshow",t=>{t.persisted&&location.reload()});var K=document.querySelector(".login"),A=document.getElementById("password"),D=K.querySelector(".primary"),W=document.getElementById("problem"),_=document.getElementById("remember"),Et=D.innerHTML,lt="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uB85C\uADF8\uC778\uC744 \uC720\uC9C0\uD560 \uC218 \uC5C6\uC5B4\uC694. Chrome\uC774\uB098 Safari\uC5D0\uC11C \uC5F4\uC5B4 \uBCF4\uC138\uC694.",L=!1;function At(){let t=document.querySelector(".phone-tools"),e=navigator.userAgent,a=/\bKAKAOTALK\b/i.test(e),i=/iPhone|iPad|iPod/i.test(e)||/Macintosh/.test(e)&&navigator.maxTouchPoints>1,o=/Android/i.test(e);if(navigator.standalone||matchMedia("(display-mode: standalone)").matches||!a&&!i&&!o&&!/Mobile/i.test(e))return;let s=document.getElementById("home-steps"),m=document.getElementById("add-home-button");for(let p of t.querySelectorAll("[data-phone]"))p.hidden=p.dataset.phone==="ios"?o:i;if(t.hidden=!1,a){document.getElementById("kakao-open").hidden=!1,document.getElementById("kakao-first").hidden=!1;let p=document.getElementById("external-browser"),h=()=>{let g=t.querySelector(".travel-address").textContent,b=/^#(?:hotels|flights|pickup|days|ideas|info|pack|contact|hotel-\d+(?:-files)?|plan-\d+|day-\d{4}-\d{2}-\d{2})$/.test(location.hash);p.href="kakaotalk://web/openExternal?url="+encodeURIComponent(g+(b?location.hash:""))};h(),window.addEventListener("hashchange",h),p.addEventListener("click",()=>{document.getElementById("browser-fallback").hidden=!1})}let d;a||(window.addEventListener("beforeinstallprompt",p=>{typeof p.prompt=="function"&&(p.preventDefault(),d=p)}),window.addEventListener("appinstalled",()=>{t.hidden=!0})),m.addEventListener("click",async()=>{if(s.hidden&&d){let p=d;d=void 0;try{await p.prompt();return}catch{}}s.hidden=!s.hidden,m.setAttribute("aria-expanded",String(!s.hidden))})}function C(t){W.textContent=t,W.hidden=!1}function ct({trip:t,files:e},a,i){document.getElementById("home-steps").hidden=!0,document.getElementById("add-home-button").setAttribute("aria-expanded","false"),document.getElementById("browser-fallback").hidden=!0;let o=new Map;for(let[r,u]of Object.entries(e)){let c=Uint8Array.from(atob(u),$=>$.charCodeAt(0));o.set(r,URL.createObjectURL(new Blob([c],{type:"application/pdf"})))}let s,m,d;function p(){d?.close(),clearTimeout(m),document.removeEventListener("visibilitychange",b),s?.();for(let r of o.values())URL.revokeObjectURL(r);o.clear(),document.body.replaceChildren()}function h(){p(),location.replace(location.pathname)}async function g(){if(p(),L)try{await j()}catch{document.body.textContent="\uC800\uC7A5\uD55C \uB85C\uADF8\uC778\uC744 \uC9C0\uC6B0\uC9C0 \uBABB\uD588\uC5B4\uC694. \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uC774 \uC0AC\uC774\uD2B8\uC758 \uB370\uC774\uD130\uB97C \uC0AD\uC81C\uD574 \uC8FC\uC138\uC694.";return}try{let r=new BroadcastChannel("family-travel");r.postMessage("logout"),r.close()}catch{}location.replace(location.pathname)}function b(){clearTimeout(m);let r=a-Date.now();if(r<=0)return h();m=setTimeout(b,Math.min(r,2e9))}function f(){let r=document.createElement("template");r.innerHTML=rt(t,Date.now());let u=r.content.querySelector("main");if(i){let w=document.createElement("p");w.className="login-notice",w.setAttribute("role","status"),w.textContent=i,u.prepend(w)}for(let w of u.querySelectorAll('a[href^="/downloads/"]')){let B=w.getAttribute("href");if(!o.has(B))throw new Error("Missing document");w.download=B.split("/").at(-1),w.href=o.get(B)}let c=u.querySelector("footer form"),$=c.querySelector("button");$.type="button",$.addEventListener("click",g),c.replaceWith($),s?.(),document.querySelector("main").replaceWith(u),s=G(u,f);let E=document.getElementById(location.hash.slice(1));E?E.scrollIntoView():window.scrollTo(0,0)}document.body.className="inside";let y=document.createElement("button");y.type="button",y.className="logout",y.setAttribute("aria-label","\uB85C\uADF8\uC544\uC6C3"),y.innerHTML=l("logout")+"<span>\uB85C\uADF8\uC544\uC6C3</span>",y.addEventListener("click",g),document.querySelector(".tools").append(y);try{d=new BroadcastChannel("family-travel"),d.onmessage=r=>{r.data==="logout"&&h()}}catch{}window.addEventListener("pagehide",p,{once:!0}),f(),a&&(document.addEventListener("visibilitychange",b),b())}function H(t){A.disabled=D.disabled=t,_.disabled=t||!L,t?D.textContent="\uC5EC\uD589 \uC77C\uC815\uC744 \uC5EC\uB294 \uC911\u2026":D.innerHTML=Et}async function dt(){let t=new AbortController,e=setTimeout(()=>t.abort(),3e4);try{let a=await fetch("./guide.bin?v="+K.dataset.version,{credentials:"omit",mode:"same-origin",redirect:"error",cache:"no-store",signal:t.signal});if(!a.ok)throw new Error("Unable to load");return new Uint8Array(await a.arrayBuffer())}finally{clearTimeout(e)}}async function Mt(t){if(t.preventDefault(),!D.disabled){W.hidden=!0,A.removeAttribute("aria-invalid"),H(!0);try{let e=await dt(),a=await Z(e,A.value.trim()),i=await O(e,a);A.value="";let o,s;if(L&&_.checked)try{o=await Y(a)}catch{s=lt}ct(i,o,s)}catch(e){e.name==="OperationError"?(A.setAttribute("aria-invalid","true"),C("\uBE44\uBC00\uBC88\uD638\uAC00 \uB9DE\uC9C0 \uC54A\uC544\uC694. \uB2E4\uC2DC \uC785\uB825\uD574 \uC8FC\uC138\uC694.")):C("\uC5EC\uD589 \uC77C\uC815\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694."),H(!1),A.focus(),A.select()}}}async function Tt(){_.checked=!1,K.addEventListener("submit",Mt);let t;if(window===window.top)try{t=await J(),L=!0}catch{}if(L||(document.getElementById("remember-help").textContent=lt),t){H(!0);try{let e=await dt(),a=await O(e,t.key);if(t.expires>Date.now())return ct(a,t.expires)}catch(e){e.name==="OperationError"||e.name==="InvalidAccessError"?(await j().catch(()=>{}),C("\uC800\uC7A5\uB41C \uB85C\uADF8\uC778\uC73C\uB85C \uC5F4 \uC218 \uC5C6\uC5B4\uC694. \uAC00\uC871 \uBE44\uBC00\uBC88\uD638\uB97C \uB2E4\uC2DC \uC785\uB825\uD574 \uC8FC\uC138\uC694.")):C("\uC5EC\uD589 \uC77C\uC815\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694.")}}H(!1)}if(location.protocol==="http:"&&!["localhost","127.0.0.1","[::1]"].includes(location.hostname)){let t=new URL(location.href);t.protocol="https:",location.replace(t.href)}else!window.isSecureContext||!crypto.subtle?C("\uBCF4\uC548 \uC5F0\uACB0\uC774 \uD544\uC694\uD574\uC694. \uCD5C\uC2E0 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C HTTPS \uC8FC\uC18C\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694."):(At(),Tt());})();
