"use strict";(()=>{var q=new TextEncoder,K=q.encode("family-travel/static/v1");async function Y(t,e,a){let r=q.encode(t.normalize("NFC")),l=await crypto.subtle.importKey("raw",r,"PBKDF2",!1,["deriveKey"]);return r.fill(0),crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:e,iterations:6e5},l,{name:"AES-GCM",length:256},!1,[a])}async function F(t,e){let a=await Y(e,t.subarray(0,16),"decrypt"),r=await crypto.subtle.decrypt({name:"AES-GCM",iv:t.subarray(16,28),additionalData:K},a,t.subarray(28));try{return JSON.parse(new TextDecoder().decode(r))}finally{new Uint8Array(r).fill(0)}}var X={external:'<path d="M6 18 18 6M7 6h11v11"/>',idea:'<path d="M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zM10 21h4M9 8a3 3 0 0 1 3-3"/>',bed:'<path d="M3 4v16m18 0v-7a3 3 0 0 0-3-3h-6v6M3 16h18"/><circle cx="7.5" cy="10.5" r="2.5"/>',van:'<path d="M5 18H2V6a2 2 0 0 1 2-2h11l4 6 3 2v6h-2M9 18h6M2 11h17M8 4v7m6-7v7"/><circle cx="7" cy="18" r="2.2"/><circle cx="17.5" cy="18" r="2.2"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',lock:'<rect x="4.5" y="10" width="15" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 018 0v3m-4 5v1.5"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',hide:'<path d="M3 3l18 18M6 6.9C3.5 9 2 12 2 12s3.5 7 10 7q3 0 5-1.6M10 5q7-1 12 7l-2.5 3.5M10 10a3 3 0 004 4"/>',arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.3 9.5a2.7 2.7 0 115 1.4c-.7 1-2.3 1.1-2.3 2.7M12 16.7v.1"/>',plane:'<path fill="currentColor" stroke="none" d="M22.8 12c0-1.1-1.4-1.9-3-1.9h-4.4L9 1.8H6.4l3.2 8.3H5.3l-2.2-3H1.3l1.2 4.9-1.2 4.9h1.8l2.2-3h4.3l-3.2 8.3H9l6.4-8.3h4.4c1.6 0 3-.8 3-1.9Z"/>',logout:'<path d="M10 4H5a2 2 0 00-2 2v12a2 2 0 002 2h5m6-13 5 5-5 5m-7-5h12"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0Z"/><circle cx="12" cy="10" r="2.7"/>',bell:'<path d="M6 9a6 6 0 1112 0c0 6 3 6 3 8H3c0-2 3-2 3-8m4 11q2 3 4 0M12 2v1"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h3m3 0h2"/>',bag:'<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M9 7V4q0-1 1-1h4q1 0 1 1v3M7 7v14m10-14v14"/>',check:'<path d="m7 12 3 3 7-7"/><rect x="3" y="3" width="18" height="18" rx="4"/>',phone:'<path d="M8 3H5a2 2 0 00-2 2c.8 8.6 7.4 15.2 16 16a2 2 0 002-2v-3l-5-2-2 2c-3-1.4-4.6-3-6-6l2-2Z"/>',down:'<path d="m6 9 6 6 6-6"/>',people:'<circle cx="9" cy="7" r="3.5"/><path d="M2 20a7 7 0 0114 0m-1-16q6 3 1 7m2 3q4 1 4 6"/>',up:'<path d="M12 21V4m-7 7 7-7 7 7"/>'};function o(t){return`<svg class="icon ico-${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${X[t]}</svg>`}function N(t){return t.roomTypes?.reduce((e,a)=>e+a.count,0)??0}function P(t){let e=t.checkIn?.slice(0,10)??t.startDate,a=t.checkOut?.slice(0,10)??t.endDate;return e&&a?(Date.parse(a)-Date.parse(e))/864e5:0}var j=t=>`/downloads/${t}.pdf`;function f(t,e=!1){let a=new Date(t.slice(0,10)+"T00:00:00Z");return(e?a.getUTCFullYear()+"\uB144 ":"")+(a.getUTCMonth()+1)+"\uC6D4 "+a.getUTCDate()+"\uC77C("+"\uC77C\uC6D4\uD654\uC218\uBAA9\uAE08\uD1A0"[a.getUTCDay()]+")"}var w=t=>t.slice(11,16),M=(t,e)=>t.zones[e.slice(-6)]??"UTC"+e.slice(-6),T=(t,e)=>Date.parse(t.at)-Date.parse(e.at);function tt(t,e){return t.events.filter(a=>a.kind==="\uC9D1\uD569"&&a.status==="\uD655\uC815"&&a.place?.trim()&&Date.parse(a.at)>e).sort(T)[0]}function V(t,e){let a=t.flights.map(g=>({at:g.from.at,offset:g.to.at.slice(-6)})).sort(T),r=a.filter(g=>Date.parse(g.at)<=e).at(-1)?.offset??t.startOffset,l=-Date.parse("1970-01-01T00:00:00"+r),n=new Date(e+l).toISOString().slice(0,10),m=Date.parse(n+"T00:00:00Z")+864e5-l,d=n<t.days[0].date,p=n>t.days[t.days.length-1].date,h=a.find(g=>Date.parse(g.at)>e),$=tt(t,e),v=Math.min(m,h?Date.parse(h.at):1/0,$?Date.parse($.at):1/0);return{today:n,before:d,after:p,meeting:$,refresh:v}}var s=t=>t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");function k(t){return t!=="\uD655\uC815"&&t!=="\uAC80\uD1A0 \uC911"?"":`<span class="badge ${t==="\uD655\uC815"?"ok":"review"}">${s(t)}</span>`}var A=t=>t?.trim()?`<a class="action" rel="noreferrer" target="_blank" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(t)}">${o("pin")}\uC9C0\uB3C4 \uC5F4\uAE30</a>`:"",z=(t,e)=>`<time datetime="${s(e)}">${f(e)} ${w(e)} <small>${s(M(t,e))} \uC2DC\uAC01</small></time>`;function et(t,e){if(!t||!e)return t||e?f(t??e):"";let a=t.slice(0,7)===e.slice(0,7)?f(e).split(" ")[1]:f(e);return f(t)+" ~ "+a}function B(t,e){let a=e.transfer;return a?`<p class="transfer"><strong>\uACF5\uD56D \uC774\uB3D9</strong> ${k(a.status)}<br>${f(a.date)} ${s(a.period)} ${s(a.title)} \u2192 ${f(e.from.at)} ${w(e.from.at)} ${s(e.from.place)} \uCD9C\uBC1C (${s(M(t,e.from.at))} \uC2DC\uAC01)${a.detail?"<br>"+s(a.detail):""}</p>`:""}function at(t,e){let a=e.pickup;if(!a)return"";let r=a.phone.replace(/[ -]/g,"");return`<article class="pickup-card">
    <h3>${o("van")} ${s(a.title)} ${k(a.status)}</h3>
    <p class="booked">\uD53D\uC5C5 \uC608\uC57D \xB7 <time datetime="${s(a.at)}">${f(a.at)} ${w(a.at)} <small>(${s(M(t,a.at))})</small></time></p>
    <p>${s(a.airport)} \xB7 ${s(e.number)}</p>
    <div class="meeting-point">
      <strong>${o("pin")} ${s(a.meetingPoint)}</strong>
      <p>${s(a.directions)}</p>
    </div>
    <h4>\uD074\uB8E9 \uD53D\uC5C5 \uBC14\uC6B0\uCC98</h4>
    <p>${s(a.vehicle)}</p>
    <p>\uC9C1\uC6D0\uC5D0\uAC8C \uBC14\uC6B0\uCC98 \uB450 \uC7A5\uC744 \uBCF4\uC5EC \uC8FC\uC138\uC694. 2\uCABD\uC5D0 \uAE38 \uC548\uB0B4 \uC0AC\uC9C4\uC774 \uC788\uC5B4\uC694.</p>
    <div class="voucher-list">${a.vouchers.map((l,n)=>`<a class="voucher" href="${s(j(l))}">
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
  </article>`}function st(t,e){let a=t.events.filter(n=>n.at.startsWith(e)).map(n=>({at:n.at,title:n.title,status:n.status,body:[n.place&&s(n.place),n.detail&&s(n.detail),A(n.mapQuery)].filter(Boolean).join("<br>")})),r=[],l=[];t.hotels.forEach((n,m)=>{let d=`<a class="stay-jump" href="#hotel-${m}">${s(n.title)} ${o("arrow")}</a>`;n.checkIn?.startsWith(e)&&a.push({at:n.checkIn,title:"\uCCB4\uD06C\uC778 \uAC00\uB2A5",status:n.status,body:d}),n.checkOut?.startsWith(e)&&a.push({at:n.checkOut,title:"\uCCB4\uD06C\uC544\uC6C3 \uB9C8\uAC10",status:n.status,body:d}),n.breakfast?.dates.includes(e)&&l.push(`<div class="stay-note"><strong>\uC544\uCE68 \xB7 \uC870\uC2DD \uD3EC\uD568</strong> \xB7 \uAC1D\uC2E4\uB2F9 ${n.breakfast.perRoom}\uBA85${d}</div>`);let p=n.status==="\uD655\uC815";!n.checkOut&&n.endDate===e&&l.push(`<div class="stay-note"><strong>${p?"\uCCB4\uD06C\uC544\uC6C3":"\uCCB4\uD06C\uC544\uC6C3 \uC608\uC815"}</strong>${d}</div>`),!n.checkIn&&n.startDate===e&&r.push(`<div class="stay-note"><strong>${p?"\uB3C4\uCC29 \uD6C4 \uC219\uC18C":"\uCCB4\uD06C\uC778 \uC608\uC815"}</strong> \xB7 ${P(n)}\uBC15${d}</div>`)});for(let n of t.flights){for(let[m,d]of[[n.from,"\uCD9C\uBC1C"],[n.to,"\uB3C4\uCC29"]])m.at.startsWith(e)&&a.push({at:m.at,title:m.place+" "+d,status:n.status,body:s(n.airline+" "+n.number)});n.pickup?.at.startsWith(e)&&r.push(`<a class="pickup-link" href="#pickup">${o("van")}<span>${s(n.pickup.title)}<small>${s(n.pickup.meetingPoint)} \xB7 \uBC14\uC6B0\uCC98 \uBCF4\uAE30</small></span>${o("arrow")}</a>`),(n.transfer?.date===e||n.transfer&&n.from.at.startsWith(e))&&r.push(B(t,n))}return l.join("")+a.sort(T).map(n=>`<div class="moment">
    <time datetime="${s(n.at)}">${w(n.at)}<small>${s(M(t,n.at))} \uC2DC\uAC01</small></time>
    <div><strong>${s(n.title)}</strong> ${k(n.status)}${n.body?"<p>"+n.body+"</p>":""}</div>
  </div>`).join("")+r.join("")||"<p>\uC138\uBD80 \uC77C\uC815\uACFC \uC774\uB3D9 \uBC29\uBC95\uC740 \uC815\uD574\uC9C0\uBA74 \uC548\uB0B4\uD560\uAC8C\uC694.</p>"}function nt(t){return t.flights.map(e=>`<article class="flight">
    <h3>${s(e.leg)} \xB7 ${s(e.airline)} ${s(e.number)} ${k(e.status)}</h3>
    <div class="airports">${[e.from,e.to].map((a,r)=>`${r?o("plane"):""}<div>
        <strong>${s(a.place)} ${r?"\uB3C4\uCC29":"\uCD9C\uBC1C"}</strong>
        <time datetime="${s(a.at)}">${w(a.at)}</time>
        <small>${f(a.at)}<br>${s(M(t,a.at))} \uC2DC\uAC01</small>
    </div>`).join("")}</div>
    ${B(t,e)}
  </article>`).join("")}function it(t,e,a){let r=P(e),l=N(e),n=e.status==="\uD655\uC815"&&/^\+?[0-9][0-9 -]{2,22}$/.test(e.phone??"")?e.phone:void 0,m=e.roomTypes??[],d=e.confirmations??[],p=d.reduce((c,y)=>c+y.adults+y.children,0),h=m.some(c=>c.vouchers?.length),$=0,v=e.checkIn??e.startDate,g=e.checkOut??e.endDate,b=r?" \xB7 "+r+"\uBC15":"",i=v&&e.status!=="\uD655\uC815"?"&nbsp;\uC608\uC815":"",u=e.detail?.replace(/(^|[.!?] )[^.!?]*확인이?\s*필요해요\.?$/u,"$1").trim();return`<article class="hotel-card" id="hotel-${a}">
    <div class="stay-period">${o("bed")} ${et(v,g)}${b}${i}</div>
    <h3>${s(e.title)} ${k(e.status)}</h3>
    ${e.englishName?`<p class="hotel-en" lang="en">${s(e.englishName)}</p>`:""}
    ${e.checkIn||e.checkOut?`<div class="stay-hours">
      ${e.checkIn?`<div>\uCCB4\uD06C\uC778<time datetime="${s(e.checkIn)}">${w(e.checkIn)} \uC774\uD6C4</time></div>`:""}
      ${e.checkOut?`<div>\uCCB4\uD06C\uC544\uC6C3<time datetime="${s(e.checkOut)}">${w(e.checkOut)} \uC774\uC804</time></div>`:""}
      <small>${s(M(t,e.checkIn??e.checkOut))} \uD604\uC9C0 \uC2DC\uAC01</small>
    </div>`:""}
    ${u?`<p>${s(u)}</p>`:""}
    ${e.address?`<p class="hotel-address">${s(e.address)}</p>`:""}
    ${e.note&&!e.note.endsWith("\uC608\uC57D \uB0B4\uC5ED\uC5D0\uC11C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")?`<p>${s(e.note)}</p>`:""}
    <div class="hotel-actions">${A(e.mapQuery)}
      ${e.airbnbId&&/^[0-9]+$/.test(e.airbnbId)?`<a class="action" target="_blank" rel="noreferrer" href="https://www.airbnb.co.kr/rooms/${e.airbnbId}">\uC5D0\uC5B4\uBE44\uC564\uBE44\uC5D0\uC11C \uC219\uC18C \uBCF4\uAE30 ${o("arrow")}</a>`:""}
      ${n?`<a class="action hotel-call" href="tel:${n.replace(/[ -]/g,"")}">${o("phone")} ${s(n)}</a>`:""}
    </div>
    ${e.rooms?"<p>\uAC1D\uC2E4 \uBC30\uC815 "+s(e.rooms)+"</p>":""}
    ${l?`<div class="room-summary">
      <strong>\uAC1D\uC2E4 ${l}\uAC1C${p?" \xB7 \uCD1D "+p+"\uBA85":""}${e.maxPerRoom?" \xB7 \uAC1D\uC2E4\uB2F9 \uCD5C\uB300 "+e.maxPerRoom+"\uBA85":""}</strong>
      ${e.payment?`<p>${s(e.payment)}</p>`:""}
      ${e.breakfast?`<p><strong>\uC870\uC2DD \uD3EC\uD568</strong> \xB7 ${e.breakfast.dates.map(c=>"<span>"+f(c)+"</span>").join(", ")}<br>\uAC1D\uC2E4\uB2F9 ${e.breakfast.perRoom}\uBA85 \xB7 \uD558\uB8E8 \uCD1D ${l*e.breakfast.perRoom}\uBA85</p>`:""}
    </div>`:""}
    ${d.length||h?`<h4 id="hotel-${a}-files">${s(e.shortName??e.title)} <span>${d.length?"\uC608\uC57D \uD655\uC778\uC11C":"\uCCB4\uD06C\uC778 \uBC14\uC6B0\uCC98"}</span></h4>
      ${e.checkInGuide?`<p>${s(e.checkInGuide)}</p>`:""}
      <small class="privacy">${o("lock")}${h?"\uC608\uC57D \uBC88\uD638\uC640 PIN\uC774 \uB4E4\uC5B4 \uC788\uC5B4\uC694. \uC678\uBD80\uC5D0 \uACF5\uC720\uD558\uC9C0 \uB9C8\uC138\uC694. \uC544\uB798 \uBC88\uD638\uB294 \uD30C\uC77C \uC21C\uC11C\uC608\uC694.":"\uC608\uC57D\uC790 \uC815\uBCF4\uAC00 \uB4E4\uC5B4 \uC788\uC5B4\uC694. \uAC00\uC871\uB07C\uB9AC\uB9CC \uACF5\uC720\uD574 \uC8FC\uC138\uC694."}</small>`:""}
    ${d.length?`<div class="hotel-files confirmations">${d.map(c=>{let y="\uC131\uC778 "+c.adults+"\uBA85"+(c.children?" \xB7 \uC544\uB3D9 "+c.children+"\uBA85":"");return`<a href="${s(j(c.id))}" aria-label="\uAC1D\uC2E4 ${c.rooms}\uAC1C ${y} \uC608\uC57D \uD655\uC778\uC11C PDF \uB2E4\uC6B4\uB85C\uB4DC">
        <span>\uAC1D\uC2E4 ${c.rooms}\uAC1C<small>${y}</small></span><span>${o("download")} PDF</span>
      </a>`}).join("")}</div>`:""}
    ${m.map(c=>`<div class="room-group">
      <strong>${s(c.title)} \xB7 ${c.count}\uAC1C</strong>
      <p>${s(c.beds)}</p>
      ${c.vouchers?.length?`<div class="hotel-files">${c.vouchers.map(y=>{let D=++$;return`<a href="${s(j(y))}" aria-label="${s(c.title)} \uBC14\uC6B0\uCC98 ${D} PDF \uB2E4\uC6B4\uB85C\uB4DC">${o("download")} \uBC14\uC6B0\uCC98 ${D} <small>PDF</small></a>`}).join("")}</div>`:""}
    </div>`).join("")}
    ${m.some(c=>c.cancellation)?`<details class="hotel-policy">
      <summary>\uAC1D\uC2E4\uBCC4 \uCDE8\uC18C \uADDC\uC815 ${o("down")}</summary>
      ${m.filter(c=>c.cancellation).map(c=>`<p><strong>${s(c.title)}</strong><br>${s(c.cancellation)}</p>`).join("")}
    </details>`:""}
  </article>`}function G(t){return!t||!/^https:\/\/www\.google\.com\/maps\/@\/data=![\w!-]+$/.test(t.url)?"":`<a class="map-list" href="${s(t.url)}" target="_blank" rel="noopener noreferrer">
    ${o("pin")}<span>${s(t.title)}<small>Google \uC9C0\uB3C4\uC5D0\uC11C \uBCF4\uAE30</small></span>${o("external")}
  </a>`}function rt(t){let e=t.places.map(a=>`<article>
    <h3>${s(a.title)} ${k(a.status)}</h3>
    ${a.address?"<p>"+s(a.address)+"</p>":""}
    ${a.detail?"<p>"+s(a.detail)+"</p>":""}${A(a.mapQuery)}
  </article>`);for(let a of t.events.filter(r=>r.kind==="\uC774\uB3D9").sort(T))e.push(`<article><h3>${s(a.title)} ${k(a.status)}</h3><p>${z(t,a.at)}</p>
      ${a.place?"<p>\uD0D1\uC2B9 \uC7A5\uC18C "+s(a.place)+"</p>":""}${a.detail?"<p>"+s(a.detail)+"</p>":""}${A(a.mapQuery)}</article>`);return G(t.mapList)+e.join("")||"<p>\uB2E4\uB978 \uC774\uB3D9 \uC77C\uC815\uACFC \uBC29\uBB38\uC9C0\uB294 \uC815\uD574\uC9C0\uBA74 \uC548\uB0B4\uD560\uAC8C\uC694.</p>"}function L(t){return t.days.length?`${s(t.author)}\uC758 ${t.days.length}\uC77C \uC5EC\uD589 ${t.kind==="\uC77C\uC815"?"\uC77C\uC815":"\uC81C\uC548"}`:`${s(t.author)}\uC758 \uC5EC\uD589 \uCD94\uCC9C`}function W(t,e,a){let r=t.kind==="\uC77C\uC815",l=`${s(t.author)}\uC758 ${r?"\uC77C\uC815":"\uC81C\uC548 \xB7 \uBBF8\uD655\uC815"}`,n=a?`<small>${l}</small>${s(a)}`:L(t);return`<a class="idea-jump${r?" family-plan":""}" href="#${s(e)}">
    ${o(r?"calendar":"idea")}<span>${n}</span>${o("arrow")}
  </a>`}function ot(t,e){return t.map((a,r)=>{let l=a.days.find(n=>n.date===e);return l?W(a,`idea-${r}-${e}`,l.title):""}).join("")}function lt(t){let e=t.mapUrl&&/^https:\/\/maps\.app\.goo\.gl\/[\w-]+(?:\?g_st=ac)?$/.test(t.mapUrl),a=t.tourUrl&&/^https:\/\/www\.monkeytravel\.com\/[\w./-]+\?product_id=\d+$/.test(t.tourUrl),r=e?t.mapUrl:a?t.tourUrl:void 0,l=`<span>${s(t.title)}${t.detail?`<small>${s(t.detail)}</small>`:""}</span>`;return r?`<li><a class="pick" href="${s(r)}" target="_blank" rel="noopener noreferrer">
    ${l}<b>${e?"\uC9C0\uB3C4":"\uD22C\uC5B4"}${o("external")}</b></a></li>`:`<li class="pick">${l}</li>`}function ct(t,e){let a=t.cities??[];return a.length?`<div class="city-index">${a.map((r,l)=>`<a href="#plan-${e}-city-${l}">${s(r.name)}${o("down")}</a>`).join("")}</div>
    ${a.map((r,l)=>`<article class="city-picks paper" id="plan-${e}-city-${l}">
      <h3>${o("pin")}${s(r.name)}</h3>
      ${r.groups.map(n=>`<div>
        <h4>${s(n.title)}</h4>
        <ul>${n.items.map(lt).join("")}</ul>
      </div>`).join("")}
    </article>`).join("")}`:""}function dt(t){return t.length?`<section id="ideas" aria-label="\uAC00\uC871\uC758 \uC5EC\uD589 \uC81C\uC548\uACFC \uC77C\uC815">
    ${t.map((e,a)=>`<div class="idea-plan${e.kind==="\uC77C\uC815"?" family-plan":""}" id="plan-${a}">
      ${e.days.length?e.kind==="\uC77C\uC815"?`<h2>${o("calendar")}${L(e)}</h2>`:`<h2>${o("idea")}${L(e)} <span class="badge">\uBBF8\uD655\uC815</span></h2>
        <p>\uC2DC\uAC04\uC740 \uD604\uC9C0 \uAE30\uC900\uC774\uC5D0\uC694. \uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uD65C\uB3D9\uC740 \uAC00\uC871 \uCE74\uD1A1\uBC29\uC5D0 \uC54C\uB824 \uC8FC\uC138\uC694.</p>`:`<h2>${o("idea")}${L(e)} <span class="badge">\uB0A0\uC9DC \uBBF8\uC815</span></h2>`}
      ${e.days.length?`<div class="paper">
        ${e.days.map((r,l)=>`<article class="idea-day" id="idea-${a}-${s(r.date)}">
          <div class="idea-meta"><b>${l+1}\uC77C\uCC28</b><time datetime="${s(r.date)}">${f(r.date)}</time><span>${s(r.location)}</span></div>
          <h3>${s(r.title)}</h3>
          <dl>${r.activities.map(n=>`<div><dt>${s(n.period)}</dt>
            <dd>${n.highlight?`<strong>${s(n.highlight)}</strong>`:""}${s(n.text)}</dd>
          </div>`).join("")}</dl>
          <div class="idea-footer"><span>${s(e.author)}\uC758 ${e.kind==="\uC77C\uC815"?"\uC77C\uC815":"\uC81C\uC548"}</span>
            <a href="#day-${s(r.date)}">\uC774\uB0A0 \uC77C\uC815 \uBCF4\uAE30 ${o("arrow")}</a>
          </div>
        </article>`).join("")}
      </div>`:""}
      ${ct(e,a)}
    </div>`).join("")}
  </section>`:""}function Q(t,e){let{today:a,before:r,after:l,meeting:n,refresh:m}=V(t,e),d=t.suggestions?.filter(i=>i.days.length||i.cities?.length)??[],p=t.flights.map(i=>at(t,i)).join(""),h=t.flights.reduce((i,u)=>i+(u.pickup?.vouchers.length??0),0),$=t.hotels.map((i,u)=>it(t,i,u)).join(""),v=t.hotels.flatMap((i,u)=>{let c=(i.roomTypes??[]).reduce((D,J)=>D+(J.vouchers?.length??0),i.confirmations?.length??0),y=i.confirmations?.length?"\uD655\uC778\uC11C":"\uBC14\uC6B0\uCC98";return c?[{i:u,count:c,label:y,name:i.shortName??"\uD638\uD154"}]:[]}),g=t.hotels.flatMap(i=>i.phone?[{title:i.title,status:i.status,phone:i.phone}]:[]),b=[...t.contacts,...g].filter(i=>i.status==="\uD655\uC815"&&/^\+?[0-9][0-9 -]{2,22}$/.test(i.phone));return`<main class="guide" data-refresh-after="${m-e}" data-trip="${s(t.id)}">
    <div class="overview">
      <h1>${s(t.title)}</h1>
      ${k(t.status)}
    </div>
    <p class="dates">${f(t.days[0].date,!0)} ~ ${f(t.days.at(-1).date)}</p>
    <div class="route">${o("pin")} ${s(t.route)} <span></span> ${o("people")} ${t.people}\uBA85</div>
    <section class="meet">
      <h2>${o("pin")} \uB2E4\uC74C \uC9D1\uD569</h2>
      ${n?`<p>${z(t,n.at)}</p><strong>${s(n.place)}</strong>
        ${n.detail?"<p>"+s(n.detail)+"</p>":""}${A(n.mapQuery)}`:`<p>${l?"\uC5EC\uD589\uC774 \uB05D\uB0AC\uC5B4\uC694. \uC544\uB798\uC5D0\uC11C \uC9C0\uB09C \uC77C\uC815\uC744 \uBCFC \uC218 \uC788\uC5B4\uC694.":"\uB2E4\uC74C \uC9D1\uD569 \uC2DC\uAC04\uACFC \uC7A5\uC18C\uB294 \uC815\uD574\uC9C0\uBA74 \uC5EC\uAE30\uC5D0 \uC548\uB0B4\uD560\uAC8C\uC694."}</p>`}
    </section>
    <section class="notices">
      <h2>${o("bell")} \uACF5\uC9C0\uC640 \uBCC0\uACBD\uC0AC\uD56D</h2>
      ${p?`<a class="pickup-link" href="#pickup">${o("van")}<span>\uACF5\uD56D \uD53D\uC5C5 \uC548\uB0B4 \xB7 \uBC14\uC6B0\uCC98 ${h}\uC7A5</span>${o("arrow")}</a>`:""}
      <div class="hotel-shortcuts primary-shortcuts">
        ${$?`<a class="hotel-link" href="#hotels">${o("bed")} \uC219\uC18C \uC548\uB0B4</a>`:""}
        <a class="hotel-link" href="#flights">${o("plane")} \uD56D\uACF5\uD3B8 \uC548\uB0B4</a>
      </div>
      ${v.length||t.hotels.some(i=>i.airbnbId)?`<div class="hotel-shortcuts">
        ${v.map(({i,name:u,label:c,count:y})=>`<a class="hotel-link" href="#hotel-${i}-files">${o("download")} ${s(u)} ${c} ${y}\uC7A5</a>`).join("")}
        ${t.hotels.map((i,u)=>i.airbnbId?`<a class="hotel-link" href="#hotel-${u}">${o("bed")} ${s(i.title)}</a>`:"").join("")}
      </div>`:""}
      ${d.map((i,u)=>W(i,u===0?"ideas":"plan-"+u)).join("")}
      ${G(t.mapList)}
      ${t.notices.map(i=>`<div class="notice">${i.title.endsWith("\uD655\uC778 \uC911\uC774\uC5D0\uC694")?"":`<h3>${s(i.title)} ${k(i.status)}</h3>`}<p>${s(i.text)}</p></div>`).join("")||"<p>\uC0C8 \uACF5\uC9C0\uAC00 \uC5C6\uC5B4\uC694.</p>"}
      <small>\uCD5C\uC885 \uC218\uC815 <time datetime="${s(t.updatedAt)}">${f(t.updatedAt,!0)} ${w(t.updatedAt)} (${s(M(t,t.updatedAt))})</time></small>
    </section>
    <nav aria-label="\uBC14\uB85C\uAC00\uAE30">
      <a href="#days">${o("calendar")}\uC77C\uC815</a>
      ${d.length?`<a href="#ideas">${o("idea")}\uC81C\uC548</a>`:""}
      <a href="#info" aria-label="\uC5EC\uD589 \uC815\uBCF4">${o("bag")}<span><span class="nav-detail">\uC5EC\uD589 </span>\uC815\uBCF4</span></a>
      ${$?`<a href="#hotels">${o("bed")}\uC219\uC18C</a>`:""}
      <a href="#flights">${o("plane")}\uD56D\uACF5\uD3B8</a>
      <a href="#pack">${o("check")}\uC900\uBE44\uBB3C</a>
      <a href="#contact" aria-label="\uAE34\uAE09 \uC5F0\uB77D">${o("phone")}<span>\uAE34\uAE09<span class="nav-detail"> \uC5F0\uB77D</span></span></a>
    </nav>
    <section id="days">
      <div class="section-title"><h2>\uB0A0\uC9DC\uBCC4 \uC77C\uC815</h2><button type="button" id="all">${l?"\uBAA8\uB450 \uC811\uAE30":"\uBAA8\uB450 \uD3BC\uCE58\uAE30"}</button></div>
      <div class="paper">${t.days.map((i,u)=>{let c=k(i.status);return`<details class="day"${l||r&&u===0||i.date===a?" open":""} id="day-${s(i.date)}">
        <summary><span>${f(i.date)}${i.date===a?" \xB7 \uC624\uB298":""}</span><b>${s(i.title)}</b>${o("down")}</summary>
        <div class="schedule">${c?`<div class="day-status">\uC77C\uC815 \uC0C1\uD0DC ${c}</div>`:""}${st(t,i.date)}${ot(d,i.date)}</div>
      </details>`}).join("")}</div>
    </section>
    ${dt(d)}
    <section id="info">
      ${p?`<div id="pickup"><h2>\uACF5\uD56D \uD53D\uC5C5</h2><div class="paper">${p}</div></div>`:""}
      ${$?`<div id="hotels"><h2>\uC219\uC18C \uC548\uB0B4</h2>${$}</div>`:""}
      <h2 id="flights">\uD56D\uACF5\uD3B8</h2>
      <div class="paper">${nt(t)||"<p>\uD56D\uACF5\uD3B8\uC774 \uC815\uD574\uC9C0\uBA74 \uC548\uB0B4\uD560\uAC8C\uC694.</p>"}</div>
      <h2>\uC774\uB3D9 \xB7 \uBC29\uBB38\uC9C0</h2><div class="paper">${rt(t)}</div>
    </section>
    <section id="pack">
      <div class="section-title"><h2>\uC900\uBE44\uBB3C</h2><output aria-live="polite" id="progress"></output></div>
      <div class="paper">${t.checklist.map(i=>`<label class="task"><input type="checkbox" value="${s(i.id)}"><span>${s(i.label)}</span></label>`).join("")}</div>
      <p id="storage">\uC774 \uAE30\uAE30\uC640 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uB9CC \uC800\uC7A5\uB3FC\uC694.</p>
    </section>
    <section id="contact">
      <h2>\uAE34\uAE09 \uC5F0\uB77D\uCC98</h2><div class="paper">${b.map(i=>`<article><h3>${s(i.title)}</h3><a class="action" href="tel:${i.phone.replace(/[ -]/g,"")}">${o("phone")}\uC804\uD654 \uAC78\uAE30 ${s(i.phone)}</a></article>`).join("")||"<p>\uC544\uC9C1 \uD655\uC778\uB41C \uAE34\uAE09 \uC5F0\uB77D\uCC98\uAC00 \uC5C6\uC5B4\uC694.</p>"}</div>
    </section>
    <footer><a href="#top">${o("up")}\uB9E8 \uC704\uB85C</a><form method="post" action="/logout"><button>${o("logout")}\uB85C\uADF8\uC544\uC6C3</button></form></footer>
  </main>`}var x=t=>document.querySelector(t),C=x("#size");function _(t){document.documentElement.classList.toggle("large",t),C.setAttribute("aria-pressed",String(t)),x("#size-text").textContent=t?"\uAE30\uBCF8 \uAE00\uC528":"\uD070 \uAE00\uC528"}try{_(sessionStorage.getItem("large")==="yes")}catch{}C.addEventListener("click",()=>{let t=C.getAttribute("aria-pressed")!=="true";_(t);try{sessionStorage.setItem("large",t?"yes":"no")}catch{}});var E=x("#show");E&&E.addEventListener("click",()=>{let t=x("#password"),e=t.type==="password";t.type=e?"text":"password",E.setAttribute("aria-pressed",String(e)),E.setAttribute("aria-label",e?"\uBE44\uBC00\uBC88\uD638 \uC228\uAE30\uAE30":"\uBE44\uBC00\uBC88\uD638 \uBCF4\uAE30")});function pt(t,e){let a=[...document.querySelectorAll(".task input")],r="checklist:"+t.dataset.trip,l=()=>{x("#storage").textContent="\uC800\uC7A5\uD560 \uC218 \uC5C6\uC5B4\uC694. \uC9C0\uAE08 \uC774 \uD654\uBA74\uC5D0\uC11C\uB9CC \uCCB4\uD06C\uD560 \uC218 \uC788\uC5B4\uC694."};function n(d){let p=a.filter(h=>h.checked).map(h=>h.value);if(x("#progress").textContent=p.length===a.length?"\uBAA8\uB450 \uC644\uB8CC":p.length+" / "+a.length+" \uC644\uB8CC",d)try{localStorage.setItem(r,JSON.stringify(p))}catch{l()}}function m(){try{let d=new Set(JSON.parse(localStorage.getItem(r)||"[]"));a.forEach(p=>{p.checked=d.has(p.value)})}catch{l()}n(!1)}m(),window.addEventListener("storage",d=>{d.key===r&&m()},{signal:e}),a.forEach(d=>d.addEventListener("change",()=>n(!0)))}var Z=x(".guide");Z&&U(Z);function U(t,e=()=>location.reload()){let a=new AbortController,{signal:r}=a;pt(t,r);let l=[...document.querySelectorAll(".day")],n=x("#all"),m=()=>l.every(i=>i.open);n.addEventListener("click",()=>{let i=!m();l.forEach(u=>{u.open=i})}),l.forEach(i=>i.addEventListener("toggle",()=>{n.textContent=m()?"\uBAA8\uB450 \uC811\uAE30":"\uBAA8\uB450 \uD3BC\uCE58\uAE30"}));function d(){let i=l.find(u=>"#"+u.id===location.hash);i&&!i.open&&(i.open=!0,i.scrollIntoView({block:"start"}))}d(),window.addEventListener("hashchange",d,{signal:r});let p=Number(t.dataset.refreshAfter),h=Date.now()+p,$=()=>{!document.hidden&&Date.now()>=h&&e()},v=setTimeout($,p+1e3);document.addEventListener("visibilitychange",$,{signal:r});let g=[...document.querySelectorAll("nav a")];function b(){let i=g.filter(c=>x(c.hash).getBoundingClientRect().top<=130).at(-1),u=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4;for(let c of g)c===(u?g.at(-1):i)?c.setAttribute("aria-current","location"):c.removeAttribute("aria-current")}return b(),window.addEventListener("scroll",b,{passive:!0,signal:r}),()=>{clearTimeout(v),a.abort()}}window.addEventListener("pageshow",t=>{t.persisted&&location.reload()});var R=document.querySelector(".login"),S=document.getElementById("password"),I=R.querySelector(".primary"),H=document.getElementById("problem");function O(t){H.textContent=t,H.hidden=!1}function ut({trip:t,files:e}){let a=new Map;for(let[p,h]of Object.entries(e)){let $=Uint8Array.from(atob(h),v=>v.charCodeAt(0));a.set(p,URL.createObjectURL(new Blob([$],{type:"application/pdf"})))}let r;function l(){r?.();for(let p of a.values())URL.revokeObjectURL(p);a.clear(),document.body.replaceChildren()}function n(){l(),location.replace(location.pathname)}function m(){let p=document.createElement("template");p.innerHTML=Q(t,Date.now());let h=p.content.querySelector("main");for(let b of h.querySelectorAll('a[href^="/downloads/"]')){let i=b.getAttribute("href");if(!a.has(i))throw new Error("Missing document");b.download=i.split("/").at(-1),b.href=a.get(i)}let $=h.querySelector("footer form"),v=$.querySelector("button");v.type="button",v.addEventListener("click",n),$.replaceWith(v),r?.(),document.querySelector("main").replaceWith(h),r=U(h,m);let g=document.getElementById(location.hash.slice(1));g?g.scrollIntoView():window.scrollTo(0,0)}document.body.className="inside";let d=document.createElement("button");d.type="button",d.className="logout",d.setAttribute("aria-label","\uB85C\uADF8\uC544\uC6C3"),d.innerHTML=o("logout")+"<span>\uB85C\uADF8\uC544\uC6C3</span>",d.addEventListener("click",n),document.querySelector(".tools").append(d),window.addEventListener("pagehide",l,{once:!0}),m()}async function mt(t){if(t.preventDefault(),I.disabled)return;let e=I.innerHTML;H.hidden=!0,S.removeAttribute("aria-invalid"),I.disabled=!0,I.textContent="\uC5EC\uD589 \uC77C\uC815\uC744 \uC5EC\uB294 \uC911\u2026",S.readOnly=!0;try{let a=await fetch("./guide.bin?v="+R.dataset.version,{credentials:"omit",mode:"same-origin",redirect:"error",cache:"no-store"});if(!a.ok)throw new Error("Unable to load");let r=new Uint8Array(await a.arrayBuffer()),l=await F(r,S.value);S.value="",ut(l)}catch(a){a.name==="OperationError"?(S.setAttribute("aria-invalid","true"),O("\uBE44\uBC00\uBC88\uD638\uAC00 \uB9DE\uC9C0 \uC54A\uC544\uC694. \uB2E4\uC2DC \uC785\uB825\uD574 \uC8FC\uC138\uC694.")):O("\uC5EC\uD589 \uC77C\uC815\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694."),S.readOnly=!1,S.focus(),S.select()}finally{I.innerHTML=e,I.disabled=!1}}if(location.protocol==="http:"&&!["localhost","127.0.0.1","[::1]"].includes(location.hostname)){let t=new URL(location.href);t.protocol="https:",location.replace(t.href)}else!window.isSecureContext||!crypto.subtle?O("\uBCF4\uC548 \uC5F0\uACB0\uC774 \uD544\uC694\uD574\uC694. \uCD5C\uC2E0 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C HTTPS \uC8FC\uC18C\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694."):(R.addEventListener("submit",mt),S.disabled=!1,I.disabled=!1);})();
