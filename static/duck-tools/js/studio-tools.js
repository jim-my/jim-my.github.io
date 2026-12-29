import{inputIndex as w,displayName as x}from"./workflow.js";import{kinds as S,describe as k}from"./recipe.js";export function openDialog(a,n){const t=document.createElement("dialog");return t.className="studio-dialog",t.setAttribute("aria-labelledby","tools-title"),t.innerHTML=`<header><h2 id="tools-title"></h2><button aria-label="Close" class="quiet">\xD7</button></header>${n}`,t.querySelector("h2").textContent=a,t.querySelector("header button").onclick=()=>t.close(),t.onclick=r=>{r.target===t&&t.close()},t.onclose=()=>t.remove(),document.body.append(t),t.showModal(),t}export function showRunReport(a,n,t,r){const{rows:e,timings:s}=a.counts,o=s?.reduce((h,c)=>h+c,0)||0,d=openDialog("Run details",`<div class="run-overview">
        <strong>${(a.export?.rows??e.at(-1)).toLocaleString()} rows</strong> \xB7 ${e.length} steps \xB7 ${Math.round(o).toLocaleString()} ms
        <p>Choose a step to inspect it. Times include reading inputs and writing the final result.</p></div>
        <div class="run-list"></div>`);a.steps.forEach((h,c)=>{const l=w(a.steps,c),p=l>=0?e[c]-e[l]:0,i=document.createElement("button"),m=s?.[c]??0,b=S[h.kind],f=p?(p>0?"+":"")+p.toLocaleString():"\u2014";i.className="run-row "+b.color,i.innerHTML=`<span class="node-icon">${n(b.icon)}</span>
            <span><strong>${c+1}. ${b.name}</strong><small></small></span>
            <span>${e[c].toLocaleString()} rows<small class="${t(c)?"growth":""}">${f}${t(c)?" \xB7 Check keys":""}</small></span>
            <span>${m.toLocaleString()} ms<meter min="0" max="${o||1}" value="${m}" aria-label="Share of execution time"></meter></span>`;const u=a.counts.checks?.[c],g=a.counts.warnings?.[c];i.querySelector("small").textContent=(g?"Preview unavailable ("+g+") \xB7 ":"")+(u?u.toLocaleString()+" exceptions \xB7 ":"")+(a.counts.reused?.[c]?"Reused \xB7 ":"")+x(h,k(h)),i.onclick=()=>{d.close(),r(c),document.querySelector(".flow-node.selected")?.focus({preventScroll:!0})},d.querySelector(".run-list").append(i)})}export function showCommands(a,n){const t=openDialog("Find a tool or step",`
        <div class="tool-search"><input type="search" placeholder="Search tools, actions and steps\u2026" aria-label="Search tools, actions and steps"
            role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="tool-list">
        <div role="listbox" id="tool-list" aria-label="Commands"></div>
        <footer>\u2191 \u2193 Navigate \xB7 Enter Choose \xB7 Esc Close</footer></div>`),r=t.querySelector("input"),e=t.querySelector("[role=listbox]");let s,o;function d(l){o[l]&&(t.close(),o[l].run())}function h(l){if(!o.length)return;s=(l+o.length)%o.length;for(const[i,m]of Array.from(e.children).entries())m.setAttribute("aria-selected",i===s);const p=e.children[s];r.setAttribute("aria-activedescendant",p.id),p.scrollIntoView({block:"nearest"})}function c(){const l=r.value.toLowerCase().trim().split(/\s+/);o=a.filter(p=>l.every(i=>[p.label,p.hint,p.keywords].join(" ").toLowerCase().includes(i))),r.removeAttribute("aria-activedescendant"),e.replaceChildren(),o.length||(e.textContent="No matches. Try a column name, step number or action."),o.forEach(({label:p,hint:i,symbol:m,color:b},f)=>{const u=document.createElement("button");u.id="command-"+f,u.setAttribute("role","option"),u.type="button",u.tabIndex=-1,u.className=b||"green",u.innerHTML=`<span class="node-icon">${n(m)}</span><span></span><small></small>`,u.children[1].textContent=p,u.children[2].textContent=i,u.onclick=()=>d(f),e.append(u)}),h(0)}r.oninput=c,r.onkeydown=l=>{l.isComposing||(l.key==="Enter"&&(l.preventDefault(),d(s)),["ArrowDown","ArrowUp"].includes(l.key)&&(l.preventDefault(),h(s+(l.key==="ArrowDown"?1:-1))))},c(),r.focus()}export function syncPasteDialog(a,n){const t=document.querySelector("dialog[open] .paste-form");if(!t)return;const r=t.querySelector("[role=alert]"),e=a.restarting||a.reimporting,s=!n&&!a.ready;t.querySelector("button").disabled=e||s||a.busy&&!n;const o=e?"Import stopped. Your draft is here. Wait for recovery before retrying.":s?"Engine unavailable. Copy your draft before reloading to try again.":r.dataset.message||"";r.hidden=!o,r.textContent!==o&&(r.textContent=o)}export function pasteTable(a,n,t=null){const r=openDialog("Paste a table",`<form class="paste-form">
        <p role="alert" hidden></p>
        <label>Table name<input name="table" value="pasted_data" maxlength="80" required></label>
        <label>Table with headers<textarea name="rows" rows="9" spellcheck="false" required placeholder="Paste cells from a spreadsheet, or comma-separated text"></textarea></label>
        <p>Tabs and commas are detected automatically. Keep a copy to reconnect as a CSV after reloading.</p>
        <button class="primary" type="submit">Import table</button>
    </form>`),e=r.querySelector("form");t&&(e.elements.table.value=t.table,e.elements.rows.value=t.rows,e.querySelector("[role=alert]").dataset.message=document.getElementById("import-message").textContent||"Your draft is ready. Check the data and try again."),n(),e.onsubmit=async s=>{s.preventDefault();const o=e.elements.table.value.trim().replace(/\.csv$/i,"")||"pasted_data",d=new File([e.elements.rows.value],o+".csv",{type:"text/csv"});r.close(),await a([d])===!1&&pasteTable(a,n,{table:e.elements.table.value,rows:e.elements.rows.value})},e.elements.rows.focus()}export const duckMark=`<svg viewBox="0 0 40 40" class="duck-mark" aria-hidden="true">
    <path fill="#ffd45b" d="M6 17c2.8 2.1 6 2.7 9.6 1.6A10 10 0 1 1 31 21c5.6 8.6-.5 15-10.2 15C10 36 3 29 3 18.5 3 17 4.3 16 6 17Z"/>
    <path fill="#ff9741" d="M30 13.6c3.6.8 6.8 0 8-1.3 2.6 6.7-5.6 8.6-9.4 5.4Z"/>
    <circle cx="26.5" cy="11.5" r="1.8" fill="#132c32"/><path fill="#efaa32" d="M9 23c3.6 1.2 6.8.4 11 .1 6.6-.4 5.8 7.6-1.5 7.6C14 30.7 10.2 27.8 9 23Z"/>
</svg>`;function C(a){return[["green","database","Sales"],["blue","join","Join"],["purple","filter","Filter"],["orange","sum","Summarize"]].map(([n,t,r])=>`<span class="${n}"><i class="node-icon">${a(t)}</i>${r}</span>`).join(a("arrow"))}function v(a,n,t){return`<g transform="${t}">
        <path fill="white" stroke="#c1cfd6" d="M0 6Q0 0 6 0H46L62 16V75Q62 81 56 81H6Q0 81 0 75Z"/>
        <path fill="#e1e9ee" d="M46 0V11Q46 16 51 16H62Z"/>
        <rect x="-5" y="18" width="46" height="19" rx="4" fill="${n}"/>
        <text x="18" y="31.5" font-size="11" text-anchor="middle" font-weight="700" fill="white">${a}</text>
        <path stroke="#ccdae0" stroke-width="2" d="M12 48H50M12 57H50M12 66H50M25 48V66M37 48V66"/>
    </g>`}export function setupWelcome(a){const n=document.createElement("div");n.className="welcome",n.innerHTML=`<div class="welcome-inner">
        <section class="empty-canvas">
            <svg class="file-art" viewBox="0 0 200 119" aria-hidden="true">
                <path stroke="#81bdb0" stroke-width="2" d="M16 66h9m-4.5-4.5v9M167 23h11m-5.5-5.5v11"/>
                <circle cx="32" cy="24" r="3" fill="#ffc454"/><circle cx="176" cy="80" r="4" fill="#acc4fa"/>
                ${v("XLSX","#356bc7","translate(95 12) rotate(13 31 56)")}
                ${v("CSV","#128168","translate(44 18) rotate(-11 31 56)")}
                <circle cx="107" cy="87" r="19" fill="#123b3c" stroke="white" stroke-width="3"/>
                <path d="M107 95V79m-7 7 7-7 7 7" stroke="white" stroke-width="2.5"/>
            </svg>
            <h2>Drop a CSV or Excel file here to start</h2>
            <p>${UploadFileValidation.describeLimits()} \xB7 Files stay in this browser</p>
            <div class="start-actions"></div><div class="start-options"></div>
        </section>
        <section class="example"><div><h3>Quarterly sales by category</h3>
            <p>Join two files, filter for Q2 and total sales by category.</p></div>
            <div class="example-flow" aria-hidden="true">${C(a)}</div>
            <button id="sample-workflow" data-engine>${a("flow")} Explore a branching workflow <span>Revenue review \xB7 2 outputs</span> ${a("arrow")}</button>
        </section>
    </div>`,document.querySelector("#graph-viewport").prepend(n);const t=["#add-files","#paste-table","#sample-recipe",".import-options","#import-message"].map(e=>{const s=document.querySelector(e),o=document.createComment(e);s.before(o);const d=e==="#sample-recipe"?".example":["#add-files","#paste-table"].includes(e)?".start-actions":".start-options";return{node:s,original:o,slot:n.querySelector(d)}});let r;return e=>{if(r!==e){r=e,document.body.classList.toggle("getting-started",e);for(const{node:s,slot:o,original:d}of t)e?o.append(s):d.after(s)}}}export function showValues(a,n,t,r){const e=Number(n[0]?.[2]||0),s=Number(n[0]?.[3]||0),o=openDialog("Values in "+a,`
        <div class="values-view">
            <p>${e.toLocaleString()} rows \xB7 ${s.toLocaleString()} groups${s>n.length?" \xB7 100 most frequent shown":""}</p>
            <input type="search" aria-label="Search shown values" placeholder="Search shown values">
            <div class="value-list"></div>
            <p class="values-limit" hidden>Unavailable values cannot be represented in a filter.</p>
            <footer><span role="status"></span><button class="primary" disabled>Keep selected</button></footer>
        </div>`),d=o.querySelector(".value-list"),h=o.querySelector("input"),c=o.querySelector("footer button"),l=new Set,p=n.map(([i,m],b)=>{const f=document.createElement("label"),u=Number(m)/e;f.innerHTML=`<input type="checkbox"><span></span><meter aria-label="Proportion" min="0" max="1" value="${u}"></meter>
            <span>${Number(m).toLocaleString()}</span><small>${(u*100).toFixed(1)}%</small>`;const g=i===null?"NULL":i===""?"Empty text":i;f.children[1].textContent=g,f.children[1].title=g,(i===null||i==="")&&(f.children[1].className="special-value");const y=f.firstElementChild;return y.disabled=!t(i),y.disabled&&(o.querySelector(".values-limit").hidden=!1),y.onchange=()=>{y.checked?l.add(b):l.delete(b),c.disabled=!l.size,o.querySelector("[role=status]").textContent=l.size+" selected"},d.append(f),f});h.oninput=()=>{const i=h.value.toLocaleLowerCase();for(const m of p)m.hidden=!m.children[1].textContent.toLocaleLowerCase().includes(i);o.querySelector("[role=status]").textContent=p.filter(m=>!m.hidden).length+" shown \xB7 "+l.size+" selected"},c.onclick=()=>{o.close(),r([...l].map(i=>n[i][0]))},h.focus()}export function editParameters(a,n){const t=openDialog("Workflow parameters",`<div class="formula-body">
        <p>Values become typed columns for downstream steps. They are saved with the recipe and included in shared links.</p>
        <div class="parameter-list"></div><button id="apply-parameters" class="primary">Apply changes</button></div>`),r=[];a.forEach((e,s)=>{if(e.kind!=="parameter")return;const o=document.createElement("label"),d=document.createElement("input");o.textContent=s+1+" \xB7 "+e.name+" ("+e.type+")",d.maxLength=1e3,d.value=e.value,o.append(d),t.querySelector(".parameter-list").append(o),r.push({step:e,input:d})}),t.querySelector("#apply-parameters").onclick=()=>{if(t.close(),!!r.some(({step:e,input:s})=>e.value!==s.value)){for(const{step:e,input:s}of r)e.value=s.value;n()}},r[0].input.select()}
