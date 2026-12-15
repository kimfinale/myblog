"use strict";(()=>{var O=new TextEncoder,J=O.encode("family-travel/static/v1");async function K(t,e,a){let r=O.encode(t.normalize("NFC")),c=await crypto.subtle.importKey("raw",r,"PBKDF2",!1,["deriveKey"]);return r.fill(0),crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:e,iterations:6e5},c,{name:"AES-GCM",length:256},!1,[a])}async function R(t,e){let a=await K(e,t.subarray(0,16),"decrypt"),r=await crypto.subtle.decrypt({name:"AES-GCM",iv:t.subarray(16,28),additionalData:J},a,t.subarray(28));try{return JSON.parse(new TextDecoder().decode(r))}finally{new Uint8Array(r).fill(0)}}var _={external:'<path d="M6 18 18 6M7 6h11v11"/>',idea:'<path d="M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zM10 21h4M9 8a3 3 0 0 1 3-3"/>',bed:'<path d="M3 4v16m18 0v-7a3 3 0 0 0-3-3h-6v6M3 16h18"/><circle cx="7.5" cy="10.5" r="2.5"/>',van:'<path d="M5 18H2V6a2 2 0 0 1 2-2h11l4 6 3 2v6h-2M9 18h6M2 11h17M8 4v7m6-7v7"/><circle cx="7" cy="18" r="2.2"/><circle cx="17.5" cy="18" r="2.2"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',lock:'<rect x="4.5" y="10" width="15" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 018 0v3m-4 5v1.5"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',hide:'<path d="M3 3l18 18M6 6.9C3.5 9 2 12 2 12s3.5 7 10 7q3 0 5-1.6M10 5q7-1 12 7l-2.5 3.5M10 10a3 3 0 004 4"/>',arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.3 9.5a2.7 2.7 0 115 1.4c-.7 1-2.3 1.1-2.3 2.7M12 16.7v.1"/>',plane:'<path fill="currentColor" stroke="none" d="M22.8 12c0-1.1-1.4-1.9-3-1.9h-4.4L9 1.8H6.4l3.2 8.3H5.3l-2.2-3H1.3l1.2 4.9-1.2 4.9h1.8l2.2-3h4.3l-3.2 8.3H9l6.4-8.3h4.4c1.6 0 3-.8 3-1.9Z"/>',logout:'<path d="M10 4H5a2 2 0 00-2 2v12a2 2 0 002 2h5m6-13 5 5-5 5m-7-5h12"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0Z"/><circle cx="12" cy="10" r="2.7"/>',bell:'<path d="M6 9a6 6 0 1112 0c0 6 3 6 3 8H3c0-2 3-2 3-8m4 11q2 3 4 0M12 2v1"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h3m3 0h2"/>',bag:'<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M9 7V4q0-1 1-1h4q1 0 1 1v3M7 7v14m10-14v14"/>',check:'<path d="m7 12 3 3 7-7"/><rect x="3" y="3" width="18" height="18" rx="4"/>',phone:'<path d="M8 3H5a2 2 0 00-2 2c.8 8.6 7.4 15.2 16 16a2 2 0 002-2v-3l-5-2-2 2c-3-1.4-4.6-3-6-6l2-2Z"/>',down:'<path d="m6 9 6 6 6-6"/>',people:'<circle cx="9" cy="7" r="3.5"/><path d="M2 20a7 7 0 0114 0m-1-16q6 3 1 7m2 3q4 1 4 6"/>',up:'<path d="M12 21V4m-7 7 7-7 7 7"/>'};function o(t){return`<svg class="icon ico-${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${_[t]}</svg>`}function q(t){return t.roomTypes?.reduce((e,a)=>e+a.count,0)??0}function j(t){let e=t.checkIn?.slice(0,10)??t.startDate,a=t.checkOut?.slice(0,10)??t.endDate;return e&&a?(Date.parse(a)-Date.parse(e))/864e5:0}var E=t=>`/downloads/${t}.pdf`;function f(t,e=!1){let a=new Date(t.slice(0,10)+"T00:00:00Z");return(e?a.getUTCFullYear()+"\uB144 ":"")+(a.getUTCMonth()+1)+"\uC6D4 "+a.getUTCDate()+"\uC77C("+"\uC77C\uC6D4\uD654\uC218\uBAA9\uAE08\uD1A0"[a.getUTCDay()]+")"}var k=t=>t.slice(11,16),S=(t,e)=>t.zones[e.slice(-6)]??"UTC"+e.slice(-6),I=(t,e)=>Date.parse(t.at)-Date.parse(e.at);function Y(t,e){return t.events.filter(a=>a.kind==="\uC9D1\uD569"&&a.status==="\uD655\uC815"&&a.place?.trim()&&Date.parse(a.at)>e).sort(I)[0]}function F(t,e){let a=t.flights.map($=>({at:$.from.at,offset:$.to.at.slice(-6)})).sort(I),r=a.filter($=>Date.parse($.at)<=e).at(-1)?.offset??t.startOffset,c=-Date.parse("1970-01-01T00:00:00"+r),n=new Date(e+c).toISOString().slice(0,10),p=Date.parse(n+"T00:00:00Z")+864e5-c,l=n<t.days[0].date,d=n>t.days[t.days.length-1].date,h=a.find($=>Date.parse($.at)>e),m=Y(t,e),g=Math.min(p,h?Date.parse(h.at):1/0,m?Date.parse(m.at):1/0);return{today:n,before:l,after:d,meeting:m,refresh:g}}var s=t=>t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");function b(t){return t!=="\uD655\uC815"&&t!=="\uAC80\uD1A0 \uC911"?"":`<span class="badge ${t==="\uD655\uC815"?"ok":"review"}">${s(t)}</span>`}var A=t=>t?.trim()?`<a class="action" rel="noreferrer" target="_blank" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(t)}">${o("pin")}\uC9C0\uB3C4 \uC5F4\uAE30</a>`:"",N=(t,e)=>`<time datetime="${s(e)}">${f(e)} ${k(e)} <small>${s(S(t,e))} \uC2DC\uAC01</small></time>`;function X(t,e){if(!t||!e)return t||e?f(t??e):"";let a=t.slice(0,7)===e.slice(0,7)?f(e).split(" ")[1]:f(e);return f(t)+" ~ "+a}function z(t,e){let a=e.transfer;return a?`<p class="transfer"><strong>\uACF5\uD56D \uC774\uB3D9</strong> ${b(a.status)}<br>${f(a.date)} ${s(a.period)} ${s(a.title)} \u2192 ${f(e.from.at)} ${k(e.from.at)} ${s(e.from.place)} \uCD9C\uBC1C (${s(S(t,e.from.at))} \uC2DC\uAC01)${a.detail?"<br>"+s(a.detail):""}</p>`:""}function tt(t,e){let a=e.pickup;if(!a)return"";let r=a.phone.replace(/[ -]/g,"");return`<article class="pickup-card">
    <h3>${o("van")} ${s(a.title)} ${b(a.status)}</h3>
    <p class="booked">\uD53D\uC5C5 \uC608\uC57D \xB7 <time datetime="${s(a.at)}">${f(a.at)} ${k(a.at)} <small>(${s(S(t,a.at))})</small></time></p>
    <p>${s(a.airport)} \xB7 ${s(e.number)}</p>
    <div class="meeting-point">
      <strong>${o("pin")} ${s(a.meetingPoint)}</strong>
      <p>${s(a.directions)}</p>
    </div>
    <h4>\uD074\uB8E9 \uD53D\uC5C5 \uBC14\uC6B0\uCC98</h4>
    <p>${s(a.vehicle)}</p>
    <p>\uC9C1\uC6D0\uC5D0\uAC8C \uBC14\uC6B0\uCC98 \uB450 \uC7A5\uC744 \uBCF4\uC5EC \uC8FC\uC138\uC694. 2\uCABD\uC5D0 \uAE38 \uC548\uB0B4 \uC0AC\uC9C4\uC774 \uC788\uC5B4\uC694.</p>
    <div class="voucher-list">${a.vouchers.map((c,n)=>`<a class="voucher" href="${s(E(c))}">
        <span>\uBC34 ${n+1} \uBC14\uC6B0\uCC98<small>PDF \uB2E4\uC6B4\uB85C\uB4DC</small></span>${o("download")}
      </a>`).join("")}</div>
    <small class="privacy">${o("lock")}\uC608\uC57D\uC790 \uC5F0\uB77D\uCC98\uAC00 \uD3EC\uD568\uB3FC \uC788\uC5B4\uC694. \uAC00\uC871\uB07C\uB9AC\uB9CC \uACF5\uC720\uD574 \uC8FC\uC138\uC694.</small>
    <div class="destination">
      <h4>\uB3C4\uCC29\uC9C0</h4>
      <strong>${s(a.destination)}</strong>
      <p lang="en">${s(a.address)}</p>
      ${A(a.destination+", "+a.address)}
    </div>
    <details class="pickup-more">
      <summary>\uC9D0\uACFC \uB300\uAE30 \uC2DC\uAC04 \uC548\uB0B4 ${o("down")}</summary>
      <p>${s(a.luggage)}</p><p>${s(a.waiting)}</p>
    </details>
    <div class="operator">
      <h4>\uC6B4\uC601\uC0AC \xB7 ${s(a.operator)}</h4>
      <a href="tel:${s(r)}">${o("phone")} ${s(a.phone)}</a>
      <a href="mailto:${s(a.email)}">${s(a.email)}</a>
    </div>
  </article>`}function et(t,e){let a=t.events.filter(n=>n.at.startsWith(e)).map(n=>({at:n.at,title:n.title,status:n.status,body:[n.place&&s(n.place),n.detail&&s(n.detail),A(n.mapQuery)].filter(Boolean).join("<br>")})),r=[],c=[];t.hotels.forEach((n,p)=>{let l=`<a class="stay-jump" href="#hotel-${p}">${s(n.title)} ${o("arrow")}</a>`;n.checkIn?.startsWith(e)&&a.push({at:n.checkIn,title:"\uCCB4\uD06C\uC778 \uAC00\uB2A5",status:n.status,body:l}),n.checkOut?.startsWith(e)&&a.push({at:n.checkOut,title:"\uCCB4\uD06C\uC544\uC6C3 \uB9C8\uAC10",status:n.status,body:l}),n.breakfast?.dates.includes(e)&&c.push(`<div class="stay-note"><strong>\uC544\uCE68 \xB7 \uC870\uC2DD \uD3EC\uD568</strong> \xB7 \uAC1D\uC2E4\uB2F9 ${n.breakfast.perRoom}\uBA85${l}</div>`);let d=n.status==="\uD655\uC815";!n.checkOut&&n.endDate===e&&c.push(`<div class="stay-note"><strong>${d?"\uCCB4\uD06C\uC544\uC6C3":"\uCCB4\uD06C\uC544\uC6C3 \uC608\uC815"}</strong>${l}</div>`),!n.checkIn&&n.startDate===e&&r.push(`<div class="stay-note"><strong>${d?"\uB3C4\uCC29 \uD6C4 \uC219\uC18C":"\uCCB4\uD06C\uC778 \uC608\uC815"}</strong> \xB7 ${j(n)}\uBC15${l}</div>`)});for(let n of t.flights){for(let[p,l]of[[n.from,"\uCD9C\uBC1C"],[n.to,"\uB3C4\uCC29"]])p.at.startsWith(e)&&a.push({at:p.at,title:p.place+" "+l,status:n.status,body:s(n.airline+" "+n.number)});n.pickup?.at.startsWith(e)&&r.push(`<a class="pickup-link" href="#pickup">${o("van")}<span>${s(n.pickup.title)}<small>${s(n.pickup.meetingPoint)} \xB7 \uBC14\uC6B0\uCC98 \uBCF4\uAE30</small></span>${o("arrow")}</a>`),(n.transfer?.date===e||n.transfer&&n.from.at.startsWith(e))&&r.push(z(t,n))}return c.join("")+a.sort(I).map(n=>`<div class="moment">
    <time datetime="${s(n.at)}">${k(n.at)}<small>${s(S(t,n.at))} \uC2DC\uAC01</small></time>
    <div><strong>${s(n.title)}</strong> ${b(n.status)}${n.body?"<p>"+n.body+"</p>":""}</div>
  </div>`).join("")+r.join("")||"<p>\uC138\uBD80 \uC77C\uC815\uACFC \uC774\uB3D9 \uBC29\uBC95\uC740 \uC815\uD574\uC9C0\uBA74 \uC548\uB0B4\uD560\uAC8C\uC694.</p>"}function at(t){return t.flights.map(e=>`<article class="flight">
    <h3>${s(e.leg)} \xB7 ${s(e.airline)} ${s(e.number)} ${b(e.status)}</h3>
    <div class="airports">${[e.from,e.to].map((a,r)=>`${r?o("plane"):""}<div>
        <strong>${s(a.place)} ${r?"\uB3C4\uCC29":"\uCD9C\uBC1C"}</strong>
        <time datetime="${s(a.at)}">${k(a.at)}</time>
        <small>${f(a.at)}<br>${s(S(t,a.at))} \uC2DC\uAC01</small>
    </div>`).join("")}</div>
    ${z(t,e)}
  </article>`).join("")}function st(t,e,a){let r=j(e),c=q(e),n=e.status==="\uD655\uC815"&&/^\+?[0-9][0-9 -]{2,22}$/.test(e.phone??"")?e.phone:void 0,p=e.roomTypes??[],l=p.some(i=>i.vouchers?.length),d=0,h=e.checkIn??e.startDate,m=e.checkOut??e.endDate,g=r?" \xB7 "+r+"\uBC15":"",$=h&&e.status!=="\uD655\uC815"?"&nbsp;\uC608\uC815":"",y=e.detail?.replace(/(^|[.!?] )[^.!?]*확인이?\s*필요해요\.?$/u,"$1").trim();return`<article class="hotel-card" id="hotel-${a}">
    <div class="stay-period">${o("bed")} ${X(h,m)}${g}${$}</div>
    <h3>${s(e.title)} ${b(e.status)}</h3>
    ${e.englishName?`<p class="hotel-en" lang="en">${s(e.englishName)}</p>`:""}
    ${e.checkIn||e.checkOut?`<div class="stay-hours">
      ${e.checkIn?`<div>\uCCB4\uD06C\uC778<time datetime="${s(e.checkIn)}">${k(e.checkIn)} \uC774\uD6C4</time></div>`:""}
      ${e.checkOut?`<div>\uCCB4\uD06C\uC544\uC6C3<time datetime="${s(e.checkOut)}">${k(e.checkOut)} \uC774\uC804</time></div>`:""}
      <small>${s(S(t,e.checkIn??e.checkOut))} \uD604\uC9C0 \uC2DC\uAC01</small>
    </div>`:""}
    ${y?`<p>${s(y)}</p>`:""}
    ${e.address?`<p class="hotel-address">${s(e.address)}</p>`:""}
    ${e.note&&!e.note.endsWith("\uC608\uC57D \uB0B4\uC5ED\uC5D0\uC11C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")?`<p>${s(e.note)}</p>`:""}
    <div class="hotel-actions">${A(e.mapQuery)}
      ${e.airbnbId&&/^[0-9]+$/.test(e.airbnbId)?`<a class="action" target="_blank" rel="noreferrer" href="https://www.airbnb.co.kr/rooms/${e.airbnbId}">\uC5D0\uC5B4\uBE44\uC564\uBE44\uC5D0\uC11C \uC219\uC18C \uBCF4\uAE30 ${o("arrow")}</a>`:""}
      ${n?`<a class="action hotel-call" href="tel:${n.replace(/[ -]/g,"")}">${o("phone")} ${s(n)}</a>`:""}
    </div>
    ${e.rooms?"<p>\uAC1D\uC2E4 \uBC30\uC815 "+s(e.rooms)+"</p>":""}
    ${c?`<div class="room-summary">
      <strong>\uAC1D\uC2E4 ${c}\uAC1C${e.maxPerRoom?" \xB7 \uAC1D\uC2E4\uB2F9 \uCD5C\uB300 "+e.maxPerRoom+"\uBA85":""}</strong>
      ${e.payment?`<p>${s(e.payment)}</p>`:""}
      ${e.breakfast?`<p><strong>\uC870\uC2DD \uD3EC\uD568</strong> \xB7 ${e.breakfast.dates.map(i=>"<span>"+f(i)+"</span>").join(", ")}<br>\uAC1D\uC2E4\uB2F9 ${e.breakfast.perRoom}\uBA85 \xB7 \uD558\uB8E8 \uCD1D ${c*e.breakfast.perRoom}\uBA85</p>`:""}
    </div>`:""}
    ${l?`<h4 id="hotel-${a}-files">${s(e.title)} <span>\uCCB4\uD06C\uC778 \uBC14\uC6B0\uCC98</span></h4>
      <small class="privacy">${o("lock")}\uC608\uC57D \uBC88\uD638\uC640 PIN\uC774 \uB4E4\uC5B4 \uC788\uC5B4\uC694. \uC678\uBD80\uC5D0 \uACF5\uC720\uD558\uC9C0 \uB9C8\uC138\uC694. \uC544\uB798 \uBC88\uD638\uB294 \uD30C\uC77C \uC21C\uC11C\uC608\uC694.</small>`:""}
    ${p.map(i=>`<div class="room-group">
      <strong>${s(i.title)} \xB7 ${i.count}\uAC1C</strong>
      <p>${s(i.beds)}</p>
      ${i.vouchers?.length?`<div class="hotel-files">${i.vouchers.map(u=>{let v=++d;return`<a href="${s(E(u))}" aria-label="${s(i.title)} \uBC14\uC6B0\uCC98 ${v} PDF \uB2E4\uC6B4\uB85C\uB4DC">${o("download")} \uBC14\uC6B0\uCC98 ${v} <small>PDF</small></a>`}).join("")}</div>`:""}
    </div>`).join("")}
    ${p.some(i=>i.cancellation)?`<details class="hotel-policy">
      <summary>\uAC1D\uC2E4\uBCC4 \uCDE8\uC18C \uADDC\uC815 ${o("down")}</summary>
      ${p.filter(i=>i.cancellation).map(i=>`<p><strong>${s(i.title)}</strong><br>${s(i.cancellation)}</p>`).join("")}
    </details>`:""}
  </article>`}function nt(t){let e=t.places.map(a=>`<article>
    <h3>${s(a.title)} ${b(a.status)}</h3>
    ${a.address?"<p>"+s(a.address)+"</p>":""}
    ${a.detail?"<p>"+s(a.detail)+"</p>":""}${A(a.mapQuery)}
  </article>`);for(let a of t.events.filter(r=>r.kind==="\uC774\uB3D9").sort(I))e.push(`<article><h3>${s(a.title)} ${b(a.status)}</h3><p>${N(t,a.at)}</p>
      ${a.place?"<p>\uD0D1\uC2B9 \uC7A5\uC18C "+s(a.place)+"</p>":""}${a.detail?"<p>"+s(a.detail)+"</p>":""}${A(a.mapQuery)}</article>`);return e.join("")||"<p>\uB2E4\uB978 \uC774\uB3D9 \uC77C\uC815\uACFC \uBC29\uBB38\uC9C0\uB294 \uC815\uD574\uC9C0\uBA74 \uC548\uB0B4\uD560\uAC8C\uC694.</p>"}function T(t){return t.days.length?`${s(t.author)}\uC758 ${t.days.length}\uC77C \uC5EC\uD589 ${t.kind==="\uC77C\uC815"?"\uC77C\uC815":"\uC81C\uC548"}`:`${s(t.author)}\uC758 \uC5EC\uD589 \uCD94\uCC9C`}function V(t,e,a){let r=t.kind==="\uC77C\uC815",c=`${s(t.author)}\uC758 ${r?"\uC77C\uC815":"\uC81C\uC548 \xB7 \uBBF8\uD655\uC815"}`,n=a?`<small>${c}</small>${s(a)}`:T(t);return`<a class="idea-jump${r?" family-plan":""}" href="#${s(e)}">
    ${o(r?"calendar":"idea")}<span>${n}</span>${o("arrow")}
  </a>`}function it(t,e){return t.map((a,r)=>{let c=a.days.find(n=>n.date===e);return c?V(a,`idea-${r}-${e}`,c.title):""}).join("")}function rt(t){let e=t.mapUrl&&/^https:\/\/maps\.app\.goo\.gl\/[\w-]+(?:\?g_st=ac)?$/.test(t.mapUrl),a=t.tourUrl&&/^https:\/\/www\.monkeytravel\.com\/[\w./-]+\?product_id=\d+$/.test(t.tourUrl),r=e?t.mapUrl:a?t.tourUrl:void 0,c=`<span>${s(t.title)}${t.detail?`<small>${s(t.detail)}</small>`:""}</span>`;return r?`<li><a class="pick" href="${s(r)}" target="_blank" rel="noopener noreferrer">
    ${c}<b>${e?"\uC9C0\uB3C4":"\uD22C\uC5B4"}${o("external")}</b></a></li>`:`<li class="pick">${c}</li>`}function ot(t,e){let a=t.cities??[];return a.length?`<div class="city-index">${a.map((r,c)=>`<a href="#plan-${e}-city-${c}">${s(r.name)}${o("down")}</a>`).join("")}</div>
    ${a.map((r,c)=>`<article class="city-picks paper" id="plan-${e}-city-${c}">
      <h3>${o("pin")}${s(r.name)}</h3>
      ${r.groups.map(n=>`<div>
        <h4>${s(n.title)}</h4>
        <ul>${n.items.map(rt).join("")}</ul>
      </div>`).join("")}
    </article>`).join("")}`:""}function ct(t){return t.length?`<section id="ideas" aria-label="\uAC00\uC871\uC758 \uC5EC\uD589 \uC81C\uC548\uACFC \uC77C\uC815">
    ${t.map((e,a)=>`<div class="idea-plan${e.kind==="\uC77C\uC815"?" family-plan":""}" id="plan-${a}">
      ${e.days.length?e.kind==="\uC77C\uC815"?`<h2>${o("calendar")}${T(e)}</h2>`:`<h2>${o("idea")}${T(e)} <span class="badge">\uBBF8\uD655\uC815</span></h2>
        <p>\uC2DC\uAC04\uC740 \uD604\uC9C0 \uAE30\uC900\uC774\uC5D0\uC694. \uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uD65C\uB3D9\uC740 \uAC00\uC871 \uCE74\uD1A1\uBC29\uC5D0 \uC54C\uB824 \uC8FC\uC138\uC694.</p>`:`<h2>${o("idea")}${T(e)} <span class="badge">\uB0A0\uC9DC \uBBF8\uC815</span></h2>`}
      ${e.days.length?`<div class="paper">
        ${e.days.map((r,c)=>`<article class="idea-day" id="idea-${a}-${s(r.date)}">
          <div class="idea-meta"><b>${c+1}\uC77C\uCC28</b><time datetime="${s(r.date)}">${f(r.date)}</time><span>${s(r.location)}</span></div>
          <h3>${s(r.title)}</h3>
          <dl>${r.activities.map(n=>`<div><dt>${s(n.period)}</dt>
            <dd>${n.highlight?`<strong>${s(n.highlight)}</strong>`:""}${s(n.text)}</dd>
          </div>`).join("")}</dl>
          <div class="idea-footer"><span>${s(e.author)}\uC758 ${e.kind==="\uC77C\uC815"?"\uC77C\uC815":"\uC81C\uC548"}</span>
            <a href="#day-${s(r.date)}">\uC774\uB0A0 \uC77C\uC815 \uBCF4\uAE30 ${o("arrow")}</a>
          </div>
        </article>`).join("")}
      </div>`:""}
      ${ot(e,a)}
    </div>`).join("")}
  </section>`:""}function B(t,e){let{today:a,before:r,after:c,meeting:n,refresh:p}=F(t,e),l=t.suggestions?.filter(i=>i.days.length||i.cities?.length)??[],d=t.flights.map(i=>tt(t,i)).join(""),h=t.flights.reduce((i,u)=>i+(u.pickup?.vouchers.length??0),0),m=t.hotels.map((i,u)=>st(t,i,u)).join(""),g=t.hotels.flatMap((i,u)=>{let v=i.roomTypes?.reduce((Q,Z)=>Q+(Z.vouchers?.length??0),0);return v?[{i:u,count:v}]:[]}),$=t.hotels.flatMap(i=>i.phone?[{title:i.title,status:i.status,phone:i.phone}]:[]),y=[...t.contacts,...$].filter(i=>i.status==="\uD655\uC815"&&/^\+?[0-9][0-9 -]{2,22}$/.test(i.phone));return`<main class="guide" data-refresh-after="${p-e}" data-trip="${s(t.id)}">
    <div class="overview">
      <h1>${s(t.title)}</h1>
      ${b(t.status)}
    </div>
    <p class="dates">${f(t.days[0].date,!0)} ~ ${f(t.days.at(-1).date)}</p>
    <div class="route">${o("pin")} ${s(t.route)} <span></span> ${o("people")} ${t.people}\uBA85</div>
    <section class="meet">
      <h2>${o("pin")} \uB2E4\uC74C \uC9D1\uD569</h2>
      ${n?`<p>${N(t,n.at)}</p><strong>${s(n.place)}</strong>
        ${n.detail?"<p>"+s(n.detail)+"</p>":""}${A(n.mapQuery)}`:`<p>${c?"\uC5EC\uD589\uC774 \uB05D\uB0AC\uC5B4\uC694. \uC544\uB798\uC5D0\uC11C \uC9C0\uB09C \uC77C\uC815\uC744 \uBCFC \uC218 \uC788\uC5B4\uC694.":"\uB2E4\uC74C \uC9D1\uD569 \uC2DC\uAC04\uACFC \uC7A5\uC18C\uB294 \uC815\uD574\uC9C0\uBA74 \uC5EC\uAE30\uC5D0 \uC548\uB0B4\uD560\uAC8C\uC694."}</p>`}
    </section>
    <section class="notices">
      <h2>${o("bell")} \uACF5\uC9C0\uC640 \uBCC0\uACBD\uC0AC\uD56D</h2>
      ${d?`<a class="pickup-link" href="#pickup">${o("van")}<span>\uACF5\uD56D \uD53D\uC5C5 \uC548\uB0B4 \xB7 \uBC14\uC6B0\uCC98 ${h}\uC7A5</span>${o("arrow")}</a>`:""}
      <div class="hotel-shortcuts primary-shortcuts">
        ${m?`<a class="hotel-link" href="#hotels">${o("bed")} \uC219\uC18C \uC548\uB0B4</a>`:""}
        <a class="hotel-link" href="#flights">${o("plane")} \uD56D\uACF5\uD3B8 \uC548\uB0B4</a>
      </div>
      ${g.length===1||t.hotels.some(i=>i.airbnbId)?`<div class="hotel-shortcuts">
        ${g.length===1?`<a class="hotel-link" href="#hotel-${g[0].i}-files">${o("download")} \uD638\uD154 \uBC14\uC6B0\uCC98 ${g[0].count}\uC7A5</a>`:""}
        ${t.hotels.map((i,u)=>i.airbnbId?`<a class="hotel-link" href="#hotel-${u}">${o("bed")} ${s(i.title)}</a>`:"").join("")}
      </div>`:""}
      ${l.map((i,u)=>V(i,u===0?"ideas":"plan-"+u)).join("")}
      ${t.notices.map(i=>`<div class="notice">${i.title.endsWith("\uD655\uC778 \uC911\uC774\uC5D0\uC694")?"":`<h3>${s(i.title)} ${b(i.status)}</h3>`}<p>${s(i.text)}</p></div>`).join("")||"<p>\uC0C8 \uACF5\uC9C0\uAC00 \uC5C6\uC5B4\uC694.</p>"}
      <small>\uCD5C\uC885 \uC218\uC815 <time datetime="${s(t.updatedAt)}">${f(t.updatedAt,!0)} ${k(t.updatedAt)} (${s(S(t,t.updatedAt))})</time></small>
    </section>
    <nav aria-label="\uBC14\uB85C\uAC00\uAE30">
      <a href="#days">${o("calendar")}\uC77C\uC815</a>
      ${l.length?`<a href="#ideas">${o("idea")}\uC81C\uC548</a>`:""}
      <a href="#info" aria-label="\uC5EC\uD589 \uC815\uBCF4">${o("bag")}<span><span class="nav-detail">\uC5EC\uD589 </span>\uC815\uBCF4</span></a>
      ${m?`<a href="#hotels">${o("bed")}\uC219\uC18C</a>`:""}
      <a href="#flights">${o("plane")}\uD56D\uACF5\uD3B8</a>
      <a href="#pack">${o("check")}\uC900\uBE44\uBB3C</a>
      <a href="#contact" aria-label="\uAE34\uAE09 \uC5F0\uB77D">${o("phone")}<span>\uAE34\uAE09<span class="nav-detail"> \uC5F0\uB77D</span></span></a>
    </nav>
    <section id="days">
      <div class="section-title"><h2>\uB0A0\uC9DC\uBCC4 \uC77C\uC815</h2><button type="button" id="all">${c?"\uBAA8\uB450 \uC811\uAE30":"\uBAA8\uB450 \uD3BC\uCE58\uAE30"}</button></div>
      <div class="paper">${t.days.map((i,u)=>{let v=b(i.status);return`<details class="day"${c||r&&u===0||i.date===a?" open":""} id="day-${s(i.date)}">
        <summary><span>${f(i.date)}${i.date===a?" \xB7 \uC624\uB298":""}</span><b>${s(i.title)}</b>${o("down")}</summary>
        <div class="schedule">${v?`<div class="day-status">\uC77C\uC815 \uC0C1\uD0DC ${v}</div>`:""}${et(t,i.date)}${it(l,i.date)}</div>
      </details>`}).join("")}</div>
    </section>
    ${ct(l)}
    <section id="info">
      ${d?`<div id="pickup"><h2>\uACF5\uD56D \uD53D\uC5C5</h2><div class="paper">${d}</div></div>`:""}
      ${m?`<div id="hotels"><h2>\uC219\uC18C \uC548\uB0B4</h2>${m}</div>`:""}
      <h2 id="flights">\uD56D\uACF5\uD3B8</h2>
      <div class="paper">${at(t)||"<p>\uD56D\uACF5\uD3B8\uC774 \uC815\uD574\uC9C0\uBA74 \uC548\uB0B4\uD560\uAC8C\uC694.</p>"}</div>
      <h2>\uC774\uB3D9 \xB7 \uBC29\uBB38\uC9C0</h2><div class="paper">${nt(t)}</div>
    </section>
    <section id="pack">
      <div class="section-title"><h2>\uC900\uBE44\uBB3C</h2><output aria-live="polite" id="progress"></output></div>
      <div class="paper">${t.checklist.map(i=>`<label class="task"><input type="checkbox" value="${s(i.id)}"><span>${s(i.label)}</span></label>`).join("")}</div>
      <p id="storage">\uC774 \uAE30\uAE30\uC640 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uB9CC \uC800\uC7A5\uB3FC\uC694.</p>
    </section>
    <section id="contact">
      <h2>\uAE34\uAE09 \uC5F0\uB77D\uCC98</h2><div class="paper">${y.map(i=>`<article><h3>${s(i.title)}</h3><a class="action" href="tel:${i.phone.replace(/[ -]/g,"")}">${o("phone")}\uC804\uD654 \uAC78\uAE30 ${s(i.phone)}</a></article>`).join("")||"<p>\uC544\uC9C1 \uD655\uC778\uB41C \uAE34\uAE09 \uC5F0\uB77D\uCC98\uAC00 \uC5C6\uC5B4\uC694.</p>"}</div>
    </section>
    <footer><a href="#top">${o("up")}\uB9E8 \uC704\uB85C</a><form method="post" action="/logout"><button>${o("logout")}\uB85C\uADF8\uC544\uC6C3</button></form></footer>
  </main>`}var w=t=>document.querySelector(t),C=w("#size");function G(t){document.documentElement.classList.toggle("large",t),C.setAttribute("aria-pressed",String(t)),w("#size-text").textContent=t?"\uAE30\uBCF8 \uAE00\uC528":"\uD070 \uAE00\uC528"}try{G(sessionStorage.getItem("large")==="yes")}catch{}C.addEventListener("click",()=>{let t=C.getAttribute("aria-pressed")!=="true";G(t);try{sessionStorage.setItem("large",t?"yes":"no")}catch{}});var D=w("#show");D&&D.addEventListener("click",()=>{let t=w("#password"),e=t.type==="password";t.type=e?"text":"password",D.setAttribute("aria-pressed",String(e)),D.setAttribute("aria-label",e?"\uBE44\uBC00\uBC88\uD638 \uC228\uAE30\uAE30":"\uBE44\uBC00\uBC88\uD638 \uBCF4\uAE30")});function lt(t,e){let a=[...document.querySelectorAll(".task input")],r="checklist:"+t.dataset.trip,c=()=>{w("#storage").textContent="\uC800\uC7A5\uD560 \uC218 \uC5C6\uC5B4\uC694. \uC9C0\uAE08 \uC774 \uD654\uBA74\uC5D0\uC11C\uB9CC \uCCB4\uD06C\uD560 \uC218 \uC788\uC5B4\uC694."};function n(l){let d=a.filter(h=>h.checked).map(h=>h.value);if(w("#progress").textContent=d.length===a.length?"\uBAA8\uB450 \uC644\uB8CC":d.length+" / "+a.length+" \uC644\uB8CC",l)try{localStorage.setItem(r,JSON.stringify(d))}catch{c()}}function p(){try{let l=new Set(JSON.parse(localStorage.getItem(r)||"[]"));a.forEach(d=>{d.checked=l.has(d.value)})}catch{c()}n(!1)}p(),window.addEventListener("storage",l=>{l.key===r&&p()},{signal:e}),a.forEach(l=>l.addEventListener("change",()=>n(!0)))}var W=w(".guide");W&&P(W);function P(t,e=()=>location.reload()){let a=new AbortController,{signal:r}=a;lt(t,r);let c=[...document.querySelectorAll(".day")],n=w("#all"),p=()=>c.every(i=>i.open);n.addEventListener("click",()=>{let i=!p();c.forEach(u=>{u.open=i})}),c.forEach(i=>i.addEventListener("toggle",()=>{n.textContent=p()?"\uBAA8\uB450 \uC811\uAE30":"\uBAA8\uB450 \uD3BC\uCE58\uAE30"}));function l(){let i=c.find(u=>"#"+u.id===location.hash);i&&!i.open&&(i.open=!0,i.scrollIntoView({block:"start"}))}l(),window.addEventListener("hashchange",l,{signal:r});let d=Number(t.dataset.refreshAfter),h=Date.now()+d,m=()=>{!document.hidden&&Date.now()>=h&&e()},g=setTimeout(m,d+1e3);document.addEventListener("visibilitychange",m,{signal:r});let $=[...document.querySelectorAll("nav a")];function y(){let i=$.filter(v=>w(v.hash).getBoundingClientRect().top<=130).at(-1),u=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4;for(let v of $)v===(u?$.at(-1):i)?v.setAttribute("aria-current","location"):v.removeAttribute("aria-current")}return y(),window.addEventListener("scroll",y,{passive:!0,signal:r}),()=>{clearTimeout(g),a.abort()}}window.addEventListener("pageshow",t=>{t.persisted&&location.reload()});var H=document.querySelector(".login"),x=document.getElementById("password"),M=H.querySelector(".primary"),L=document.getElementById("problem");function U(t){L.textContent=t,L.hidden=!1}function dt({trip:t,files:e}){let a=new Map;for(let[d,h]of Object.entries(e)){let m=Uint8Array.from(atob(h),g=>g.charCodeAt(0));a.set(d,URL.createObjectURL(new Blob([m],{type:"application/pdf"})))}let r;function c(){r?.();for(let d of a.values())URL.revokeObjectURL(d);a.clear(),document.body.replaceChildren()}function n(){c(),location.replace(location.pathname)}function p(){let d=document.createElement("template");d.innerHTML=B(t,Date.now());let h=d.content.querySelector("main");for(let y of h.querySelectorAll('a[href^="/downloads/"]')){let i=y.getAttribute("href");if(!a.has(i))throw new Error("Missing document");y.download=i.split("/").at(-1),y.href=a.get(i)}let m=h.querySelector("footer form"),g=m.querySelector("button");g.type="button",g.addEventListener("click",n),m.replaceWith(g),r?.(),document.querySelector("main").replaceWith(h),r=P(h,p);let $=document.getElementById(location.hash.slice(1));$?$.scrollIntoView():window.scrollTo(0,0)}document.body.className="inside";let l=document.createElement("button");l.type="button",l.className="logout",l.setAttribute("aria-label","\uB85C\uADF8\uC544\uC6C3"),l.innerHTML=o("logout")+"<span>\uB85C\uADF8\uC544\uC6C3</span>",l.addEventListener("click",n),document.querySelector(".tools").append(l),window.addEventListener("pagehide",c,{once:!0}),p()}async function pt(t){if(t.preventDefault(),M.disabled)return;let e=M.innerHTML;L.hidden=!0,x.removeAttribute("aria-invalid"),M.disabled=!0,M.textContent="\uC5EC\uD589 \uC77C\uC815\uC744 \uC5EC\uB294 \uC911\u2026",x.readOnly=!0;try{let a=await fetch("./guide.bin?v="+H.dataset.version,{credentials:"omit",mode:"same-origin",redirect:"error",cache:"no-store"});if(!a.ok)throw new Error("Unable to load");let r=new Uint8Array(await a.arrayBuffer()),c=await R(r,x.value);x.value="",dt(c)}catch(a){a.name==="OperationError"?(x.setAttribute("aria-invalid","true"),U("\uBE44\uBC00\uBC88\uD638\uAC00 \uB9DE\uC9C0 \uC54A\uC544\uC694. \uB2E4\uC2DC \uC785\uB825\uD574 \uC8FC\uC138\uC694.")):U("\uC5EC\uD589 \uC77C\uC815\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694."),x.readOnly=!1,x.focus(),x.select()}finally{M.innerHTML=e,M.disabled=!1}}if(location.protocol==="http:"&&!["localhost","127.0.0.1","[::1]"].includes(location.hostname)){let t=new URL(location.href);t.protocol="https:",location.replace(t.href)}else!window.isSecureContext||!crypto.subtle?U("\uBCF4\uC548 \uC5F0\uACB0\uC774 \uD544\uC694\uD574\uC694. \uCD5C\uC2E0 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C HTTPS \uC8FC\uC18C\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694."):(H.addEventListener("submit",pt),x.disabled=!1,M.disabled=!1);})();
