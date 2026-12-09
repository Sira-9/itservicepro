// ---------- Data ----------
const CATS=["Desktop Support","Network Services","Cloud Services","Cybersecurity","Mobile Device Management","Data Backup & Recovery"];
const CAT_ICON={"Desktop Support":"🖥️","Network Services":"🌐","Cloud Services":"☁️","Cybersecurity":"🔒","Mobile Device Management":"📱","Data Backup & Recovery":"💾"};
const PRI=["Critical","High","Medium","Low","Informational"];
const PRI_ICON={Critical:"🔴",High:"🟠",Medium:"🟡",Low:"🟢",Informational:"🌙"};
const STA=["Open","In Progress","On Hold","Resolved","Closed"];
const STA_ICON={Open:"📬","In Progress":"🔄","On Hold":"⏳",Resolved:"✅",Closed:"❌"};
const SLA_H={Critical:4,High:8,Medium:24,Low:72,Informational:120};
const TECHS=["John Doe","Jane Smith","Ravi Kumar"];

let services=[
 {id:1,name:"Desktop Support",description:"On-site and remote desktop support",category:"Desktop Support",price:"$50/hr",sla_time:"4 hours",status:"Active"},
 {id:2,name:"Network Monitoring",description:"24/7 network uptime monitoring and alerts",category:"Network Services",price:"$300/mo",sla_time:"1 hour",status:"Active"},
 {id:3,name:"Cloud Migration",description:"Move workloads to AWS, Azure or GCP",category:"Cloud Services",price:"$1,500/project",sla_time:"2 days",status:"Active"},
 {id:4,name:"Security Audit",description:"Vulnerability scan and security review",category:"Cybersecurity",price:"$900/audit",sla_time:"5 days",status:"Active"},
 {id:5,name:"MDM Setup",description:"Enroll and secure company mobile devices",category:"Mobile Device Management",price:"$8/device",sla_time:"1 day",status:"Active"},
 {id:6,name:"Backup & Recovery",description:"Automated backups with tested restores",category:"Data Backup & Recovery",price:"$120/mo",sla_time:"4 hours",status:"Active"}];
let clients=[
 {id:1,name:"Priya Nair",contact:"Operations Head",email:"priya@acme.com",phone:"+91 98400 11122",company:"Acme Corp",address:"Chennai, TN"},
 {id:2,name:"Marcus Lee",contact:"IT Manager",email:"marcus@globex.com",phone:"+1 555 0134",company:"Globex",address:"Austin, TX"},
 {id:3,name:"Sara Khan",contact:"CEO",email:"sara@initech.com",phone:"+44 20 7946 0958",company:"Initech",address:"London, UK"},
 {id:4,name:"Arun Pillai",contact:"Admin",email:"arun@umbrella.in",phone:"+91 99620 33344",company:"Umbrella Retail",address:"Coimbatore, TN"}];
let tickets=[
 {id:1,title:"Email Server Down",description:"Unable to access email server",client_id:1,priority:"Critical",status:"Open",created_date:"2026-12-07",resolved_date:"",assigned_to:"John Doe"},
 {id:2,title:"Software Installation Request",description:"Need to install Adobe Creative Cloud",client_id:2,priority:"Medium",status:"In Progress",created_date:"2026-12-06",resolved_date:"",assigned_to:"Jane Smith"},
 {id:3,title:"VPN Keeps Disconnecting",description:"Remote staff lose VPN every 10 minutes",client_id:3,priority:"High",status:"In Progress",created_date:"2026-12-05",resolved_date:"",assigned_to:"Ravi Kumar"},
 {id:4,title:"Printer Not Detected",description:"Floor 2 printer offline",client_id:4,priority:"Low",status:"Resolved",created_date:"2026-12-01",resolved_date:"2026-12-02",assigned_to:"John Doe"},
 {id:5,title:"Phishing Email Reported",description:"Suspicious invoice email received by finance",client_id:1,priority:"High",status:"On Hold",created_date:"2026-12-03",resolved_date:"",assigned_to:"Jane Smith"},
 {id:6,title:"Backup Job Failed",description:"Nightly backup failed twice",client_id:2,priority:"Medium",status:"Closed",created_date:"2026-11-28",resolved_date:"2026-11-29",assigned_to:"Ravi Kumar"}];
let requests=[
 {id:1,client_id:2,service_id:5,request_date:"2026-12-06",status:"Open",details:"Enroll 25 new iPhones"},
 {id:2,client_id:1,service_id:1,request_date:"2026-12-04",status:"In Progress",details:"Hardware setup for 4 new laptops"},
 {id:3,client_id:3,service_id:4,request_date:"2026-12-02",status:"Resolved",details:"Quarterly security audit"}];
let assets=[
 {id:1,name:"Dell Latitude 5440",type:"Hardware",serial_no:"DL5440-8841",assigned_to:"Priya Nair",status:"In Use",purchase_date:"2025-03-10",warranty_end:"2028-03-10"},
 {id:2,name:"Microsoft 365 Business",type:"Software License",serial_no:"M365-BP-2210",assigned_to:"Acme Corp",status:"In Use",purchase_date:"2026-01-01",warranty_end:"2026-12-31"},
 {id:3,name:"Cisco Catalyst 9200",type:"Network Device",serial_no:"CSC9200-5521",assigned_to:"Globex",status:"In Use",purchase_date:"2024-07-18",warranty_end:"2027-07-18"},
 {id:4,name:"iPhone 15",type:"Mobile Device",serial_no:"IP15-77310",assigned_to:"",status:"In Stock",purchase_date:"2026-09-02",warranty_end:"2027-09-02"},
 {id:5,name:"HP LaserJet Pro",type:"Hardware",serial_no:"HPLJ-3321",assigned_to:"Umbrella Retail",status:"Under Repair",purchase_date:"2023-05-21",warranty_end:"2026-05-21"}];
let articles=[
 {id:1,title:"How to reset your password",category:"Desktop Support",content:"Open the login page, choose 'Forgot password', and follow the emailed link. Links expire after 30 minutes.",author:"Jane Smith",date:"2026-10-12",views:412},
 {id:2,title:"Fixing VPN disconnects",category:"Network Services",content:"Switch the VPN protocol to IKEv2, update the client, and check that your router does not block UDP 500/4500.",author:"Ravi Kumar",date:"2026-09-30",views:268},
 {id:3,title:"Spotting phishing emails",category:"Cybersecurity",content:"Check the sender domain, hover over links before clicking, and never open unexpected attachments. Report with the Report Phish button.",author:"John Doe",date:"2026-11-05",views:530},
 {id:4,title:"Restoring files from backup",category:"Data Backup & Recovery",content:"Open the backup console, pick a restore point, select files and choose an alternate location before restoring.",author:"John Doe",date:"2026-08-19",views:190},
 {id:5,title:"FAQ: How are SLA times measured?",category:"Cloud Services",content:"SLA time starts when a ticket is created and stops when it is marked Resolved. On Hold time is excluded.",author:"Jane Smith",date:"2026-07-22",views:305}];
let user=null,charts=[],page="dashboard",nid=100;

// ---------- Helpers ----------
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cname=id=>(clients.find(c=>c.id==id)||{}).name||"—";
const sname=id=>(services.find(s=>s.id==id)||{}).name||"—";
const pill=(t,i)=>`<span class="pill">${i?i[t]+" ":""}${esc(t)}</span>`;
const staff=()=>user&&user.role!=="Client";
const admin=()=>user&&user.role==="Admin";
function toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
function table(cols,rows){return `<div class="tw"><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.join("")||`<tr><td colspan="${cols.length}">No records found.</td></tr>`}</tbody></table></div>`}
function slaInfo(t){
  if(t.status==="Resolved"||t.status==="Closed")return "✅ Met";
  const due=new Date(t.created_date).getTime()+SLA_H[t.priority]*3600e3;
  return Date.now()>due?"<span style='color:var(--bad);font-weight:600'>⚠ Breached</span>":"⏱ On track";
}
function form(title,fields,vals,save){
  const m=document.createElement("div");m.className="modal";
  m.innerHTML=`<div class="card"><h3>${title}</h3>${fields.map(([k,l,t,o])=>{
    const v=vals[k]??"";
    if(t==="select")return `<label>${l}</label><select data-k="${k}">${o.map(x=>{const [val,lab]=Array.isArray(x)?x:[x,x];return `<option value="${esc(val)}" ${String(val)===String(v)?"selected":""}>${esc(lab)}</option>`}).join("")}</select>`;
    if(t==="textarea")return `<label>${l}</label><textarea rows="3" data-k="${k}">${esc(v)}</textarea>`;
    return `<label>${l}</label><input type="${t||"text"}" data-k="${k}" value="${esc(v)}">`}).join("")}
    <p style="display:flex;gap:8px;justify-content:flex-end;margin:16px 0 0"><button class="btn ghost" data-x>Cancel</button><button class="btn" data-s>Save</button></p></div>`;
  document.body.appendChild(m);
  m.querySelector("[data-x]").onclick=()=>m.remove();
  m.querySelector("[data-s]").onclick=()=>{
    const o={};m.querySelectorAll("[data-k]").forEach(e=>o[e.dataset.k]=e.value);
    if(fields.some(([k,,t])=>k&&o[k]===""&&t!=="optional"&&["title","name","email"].includes(k))){toast("Please fill the required fields");return}
    save(o);m.remove();render()};
}
function chart(id,type,labels,data,colors,label){
  const el=document.getElementById(id);if(!el||!window.Chart)return;
  const tick=getComputedStyle(document.documentElement).getPropertyValue("--mut").trim()||"#64748B";
  charts.push(new Chart(el,{type,data:{labels,datasets:[{label,data,backgroundColor:colors,borderWidth:0}]},
   options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:type==="doughnut",labels:{color:tick}}},
   scales:type==="doughnut"?{}:{x:{ticks:{color:tick},grid:{display:false}},y:{ticks:{color:tick,precision:0},beginAtZero:true}}}}));
}
const PAL=["#2563EB","#60A5FA","#93C5FD","#1D4ED8","#38BDF8","#818CF8"];
const filt=(arr,q,keys)=>arr.filter(x=>!q||keys.some(k=>String(x[k]).toLowerCase().includes(q.toLowerCase())));

// ---------- Pages ----------
const PAGES={
 dashboard:{t:"📊 Dashboard",roles:["Admin","Technician","Client"],r(){
  const mine=user.role==="Client"?tickets.filter(t=>t.client_id==1):tickets;
  const open=mine.filter(t=>!["Resolved","Closed"].includes(t.status)).length;
  const crit=mine.filter(t=>t.priority==="Critical"&&!["Resolved","Closed"].includes(t.status)).length;
  const br=mine.filter(t=>slaInfo(t).includes("Breached")).length;
  return `<div class="grid">
   <div class="card stat"><b>${mine.length}</b><span>Total tickets</span></div>
   <div class="card stat"><b>${open}</b><span>Open / active</span></div>
   <div class="card stat"><b>${crit}</b><span>Critical open</span></div>
   <div class="card stat"><b>${br}</b><span>SLA breaches</span></div></div>
   <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
   <div class="card"><h3>Tickets by status</h3><div class="cv"><canvas id="c1"></canvas></div></div>
   <div class="card"><h3>Tickets by priority</h3><div class="cv"><canvas id="c2"></canvas></div></div></div>
   <div class="card"><h3>Recent activity</h3>${table(["Ticket","Client","Priority","Status"],mine.slice().sort((a,b)=>b.id-a.id).slice(0,5).map(t=>`<tr><td>#${t.id} ${esc(t.title)}</td><td>${esc(cname(t.client_id))}</td><td>${pill(t.priority,PRI_ICON)}</td><td>${pill(t.status,STA_ICON)}</td></tr>`))}</div>`},
  after(){chart("c1","doughnut",STA,STA.map(s=>tickets.filter(t=>t.status===s).length),["#2563EB","#60A5FA","#F59E0B","#16A34A","#94A3B8"]);
   chart("c2","bar",PRI,PRI.map(p=>tickets.filter(t=>t.priority===p).length),["#DC2626","#F97316","#EAB308","#22C55E","#94A3B8"],"Tickets")}},
 services:{t:"🛠️ Service Catalog",roles:["Admin","Technician","Client"],q:1,r(q){
  const l=filt(services,q,["name","description","category"]);
  return (admin()?`<div class="bar"><button class="btn" id="add">+ Add service</button></div>`:"")+`<div class="cards">${l.map(s=>`<div class="card"><span class="pill">${CAT_ICON[s.category]||""} ${esc(s.category)}</span><h3 style="margin:10px 0 0">${esc(s.name)}</h3><p>${esc(s.description)}</p><p><b style="color:var(--pri)">${esc(s.price)}</b> · SLA ${esc(s.sla_time)}</p><button class="btn sm" data-req="${s.id}">Request</button> ${admin()?`<button class="btn ghost sm" data-del="${s.id}">Delete</button>`:""}</div>`).join("")||"No services found."}</div>`},
  after(){
   document.querySelectorAll("[data-req]").forEach(b=>b.onclick=()=>reqForm(+b.dataset.req));
   document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{services=services.filter(s=>s.id!=b.dataset.del);render()});
   if($("#add"))$("#add").onclick=()=>form("Add service",[["name","Name"],["description","Description","textarea"],["category","Category","select",CATS],["price","Price"],["sla_time","SLA time"]],{},o=>services.push({id:++nid,...o,status:"Active"}))}},
 tickets:{t:"🎫 Ticket Management",roles:["Admin","Technician","Client"],q:1,r(q){
  let l=filt(tickets,q,["title","description","priority","status","assigned_to"]);
  const f=window.tf||"";if(f)l=l.filter(t=>t.status===f);
  return `<div class="bar"><button class="btn" id="add">+ New ticket</button><select id="tf"><option value="">All statuses</option>${STA.map(s=>`<option ${f===s?"selected":""}>${s}</option>`).join("")}</select></div>`+
  table(["#","Title","Client","Priority","Status","Assigned","SLA",""],l.map(t=>`<tr><td>${t.id}</td><td><b>${esc(t.title)}</b><br><span class="who">${esc(t.description)}</span></td><td>${esc(cname(t.client_id))}</td><td>${pill(t.priority,PRI_ICON)}</td><td>${pill(t.status,STA_ICON)}</td><td>${esc(t.assigned_to||"Unassigned")}</td><td>${slaInfo(t)}</td><td style="white-space:nowrap"><button class="btn ghost sm" data-ed="${t.id}">Edit</button> ${staff()?`<button class="btn danger sm" data-del="${t.id}">Delete</button>`:""}</td></tr>`))},
  after(){
   $("#tf").onchange=e=>{window.tf=e.target.value;render()};
   $("#add").onclick=()=>tForm({});
   document.querySelectorAll("[data-ed]").forEach(b=>b.onclick=()=>tForm(tickets.find(t=>t.id==b.dataset.ed)));
   document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{tickets=tickets.filter(t=>t.id!=b.dataset.del);toast("Ticket deleted");render()})}},
 requests:{t:"📝 Service Requests",roles:["Admin","Technician","Client"],r(){
  return `<div class="bar"><button class="btn" id="add">+ New request</button></div>`+table(["#","Client","Service","Date","Details","Status"],requests.map(r=>`<tr><td>${r.id}</td><td>${esc(cname(r.client_id))}</td><td>${esc(sname(r.service_id))}</td><td>${r.request_date}</td><td>${esc(r.details)}</td><td>${staff()?`<select data-st="${r.id}">${STA.map(s=>`<option ${r.status===s?"selected":""}>${s}</option>`).join("")}</select>`:pill(r.status,STA_ICON)}</td></tr>`))},
  after(){$("#add").onclick=()=>reqForm();document.querySelectorAll("[data-st]").forEach(s=>s.onchange=()=>{requests.find(r=>r.id==s.dataset.st).status=s.value;toast("📧 Email notification sent (simulated)")})}},
 assets:{t:"🗄️ Asset Management",roles:["Admin","Technician"],q:1,r(q){
  return `<div class="bar"><button class="btn" id="add">+ Add asset</button></div>`+table(["Name","Type","Serial","Assigned to","Status","Warranty end",""],filt(assets,q,["name","type","serial_no","assigned_to","status"]).map(a=>`<tr><td><b>${esc(a.name)}</b></td><td>${esc(a.type)}</td><td>${esc(a.serial_no)}</td><td>${esc(a.assigned_to||"—")}</td><td>${pill(a.status)}</td><td>${a.warranty_end}</td><td><button class="btn ghost sm" data-ed="${a.id}">Edit</button> ${admin()?`<button class="btn danger sm" data-del="${a.id}">Delete</button>`:""}</td></tr>`))},
  after(){const F=[["name","Name"],["type","Type","select",["Hardware","Software License","Network Device","Mobile Device"]],["serial_no","Serial no."],["assigned_to","Assigned to"],["status","Status","select",["In Use","In Stock","Under Repair","Retired"]],["purchase_date","Purchase date","date"],["warranty_end","Warranty end","date"]];
   $("#add").onclick=()=>form("Add asset",F,{},o=>assets.push({id:++nid,...o}));
   document.querySelectorAll("[data-ed]").forEach(b=>b.onclick=()=>{const a=assets.find(x=>x.id==b.dataset.ed);form("Edit asset",F,a,o=>Object.assign(a,o))});
   document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{assets=assets.filter(a=>a.id!=b.dataset.del);render()})}},
 clients:{t:"👥 Client Management",roles:["Admin","Technician"],q:1,r(q){
  return `<div class="bar"><button class="btn" id="add">+ Add client</button></div><div class="cards">${filt(clients,q,["name","company","email"]).map(c=>{const n=tickets.filter(t=>t.client_id==c.id).length,m=requests.filter(r=>r.client_id==c.id).length;return `<div class="card"><h3 style="margin:0">${esc(c.name)}</h3><p>${esc(c.company)} · ${esc(c.contact)}</p><p>✉️ ${esc(c.email)}<br>📞 ${esc(c.phone)}<br>📍 ${esc(c.address)}</p><p><b>History:</b> ${n} tickets, ${m} requests</p><button class="btn ghost sm" data-ed="${c.id}">Edit</button></div>`}).join("")}</div>`},
  after(){const F=[["name","Name"],["contact","Contact role"],["email","Email","email"],["phone","Phone"],["company","Company"],["address","Address"]];
   $("#add").onclick=()=>form("Add client",F,{},o=>clients.push({id:++nid,...o}));
   document.querySelectorAll("[data-ed]").forEach(b=>b.onclick=()=>{const c=clients.find(x=>x.id==b.dataset.ed);form("Edit client",F,c,o=>Object.assign(c,o))})}},
 knowledge:{t:"📚 Knowledge Base",roles:["Admin","Technician","Client"],q:1,r(q){
  return (staff()?`<div class="bar"><button class="btn" id="add">+ New article</button></div>`:"")+`<div class="cards">${filt(articles,q,["title","category","content"]).map(a=>`<div class="card"><span class="pill">${esc(a.category)}</span><h3 style="margin:10px 0 4px">${esc(a.title)}</h3><p>${esc(a.content)}</p><p class="who">By ${esc(a.author)} · ${a.date} · 👁 ${a.views}</p></div>`).join("")||"No articles found."}</div>`},
  after(){if($("#add"))$("#add").onclick=()=>form("New article",[["title","Title"],["category","Category","select",CATS],["content","Content","textarea"]],{},o=>articles.unshift({id:++nid,...o,author:user.name,date:new Date().toISOString().slice(0,10),views:0}))}},
 reports:{t:"📈 Reports & Analytics",roles:["Admin","Technician"],r(){
  const done=tickets.filter(t=>t.resolved_date);
  const avg=done.length?(done.reduce((s,t)=>s+(new Date(t.resolved_date)-new Date(t.created_date))/864e5,0)/done.length).toFixed(1):"0";
  return `<div class="grid"><div class="card stat"><b>${avg} days</b><span>Avg. resolution time</span></div><div class="card stat"><b>${Math.round(done.length/tickets.length*100)}%</b><span>Resolved rate</span></div><div class="card stat"><b>4.6 / 5</b><span>Client satisfaction (sample)</span></div></div>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))"><div class="card"><h3>Requests by service category</h3><div class="cv"><canvas id="c3"></canvas></div></div><div class="card"><h3>Tickets per technician</h3><div class="cv"><canvas id="c4"></canvas></div></div></div>
  <div class="card"><h3>Ticket report</h3>${table(["Technician","Total","Resolved/Closed","Active"],TECHS.map(n=>{const l=tickets.filter(t=>t.assigned_to===n);return `<tr><td>${n}</td><td>${l.length}</td><td>${l.filter(t=>["Resolved","Closed"].includes(t.status)).length}</td><td>${l.filter(t=>!["Resolved","Closed"].includes(t.status)).length}</td></tr>`}))}</div>`},
  after(){chart("c3","bar",CATS.map(c=>c.split(" ")[0]),CATS.map(c=>requests.filter(r=>(services.find(s=>s.id==r.service_id)||{}).category===c).length),PAL,"Requests");
   chart("c4","bar",TECHS,TECHS.map(n=>tickets.filter(t=>t.assigned_to===n).length),PAL,"Tickets")}}
};

function tForm(t){
  const isNew=!t.id;
  form(isNew?"New ticket":"Edit ticket #"+t.id,[["title","Title"],["description","Description","textarea"],["client_id","Client","select",clients.map(c=>[c.id,c.name])],["priority","Priority","select",PRI],["status","Status","select",STA],...(staff()?[["assigned_to","Assign to","select",["",...TECHS]]]:[])],isNew?{priority:"Medium",status:"Open"}:t,o=>{
    o.client_id=+o.client_id;
    if(isNew){tickets.push({id:++nid,resolved_date:"",assigned_to:"",...o,created_date:new Date().toISOString().slice(0,10)});toast("📧 Confirmation email sent (simulated)")}
    else{Object.assign(t,o);if(["Resolved","Closed"].includes(o.status)&&!t.resolved_date)t.resolved_date=new Date().toISOString().slice(0,10);toast("Ticket updated")}});
}
function reqForm(sid){
  form("Service request",[["client_id","Client","select",clients.map(c=>[c.id,c.name])],["service_id","Service","select",services.map(s=>[s.id,s.name])],["details","Details (e.g. software install, hardware setup)","textarea"]],{service_id:sid},o=>{
    requests.push({id:++nid,client_id:+o.client_id,service_id:+o.service_id,request_date:new Date().toISOString().slice(0,10),status:"Open",details:o.details});
    toast("Request submitted");location.hash="requests"});
}

// ---------- Shell ----------
function render(){
  charts.forEach(c=>c.destroy());charts=[];
  const p=PAGES[page]&&PAGES[page].roles.includes(user.role)?PAGES[page]:PAGES.dashboard;
  if(p!==PAGES[page])page="dashboard";
  $("#title").textContent=p.t;
  document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.dataset.p===page));
  const q=window.sq||"";
  const search=p.q?`<div class="bar"><input id="sq" placeholder="Search…" value="${esc(q)}"></div>`:"";
  $("#view").innerHTML=search+p.r(q);
  if($("#sq")){const el=$("#sq");el.oninput=()=>{window.sq=el.value;const pos=el.selectionStart;render();const n=$("#sq");n.focus();n.setSelectionRange(pos,pos)}}
  p.after&&p.after();
}
function nav(){
  $("#nav").innerHTML=Object.entries(PAGES).filter(([,p])=>p.roles.includes(user.role)).map(([k,p])=>`<li><a href="#${k}" data-p="${k}">${p.t}</a></li>`).join("");
}
function route(){
  if(!user)return;
  const h=location.hash.slice(1);
  if(PAGES[h])page=h;
  window.sq="";$("#sb").classList.remove("open");render();
}
function enter(){
  $("#login").classList.add("hide");$("#app").classList.remove("hide");
  $("#who").textContent=`${user.name} · ${user.role}`;nav();route();
}
$("#bLogin").onclick=()=>{
  const e=$("#lEmail").value.trim(),p=$("#lPass").value;
  if(!e||!p){$("#lMsg").textContent="Enter email and password.";return}
  user={name:e.split("@")[0].replace(/^./,c=>c.toUpperCase()),role:$("#lRole").value};enter()};
$("#bReg").onclick=()=>{
  const e=$("#lEmail").value.trim();
  if(!e.includes("@")){$("#lMsg").textContent="Enter a valid email to register.";return}
  $("#lMsg").textContent="✅ Account registered (simulated). You can now log in.";};
$("#bOut").onclick=()=>{user=null;$("#app").classList.add("hide");$("#login").classList.remove("hide")};
$("#bMenu").onclick=()=>$("#sb").classList.toggle("open");
$("#bTheme").onclick=()=>{
  const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
  r.dataset.theme=dark?"light":"dark";render()};
addEventListener("hashchange",route);