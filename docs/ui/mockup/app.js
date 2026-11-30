'use strict';

// This prototype only changes browser-local demonstration data. No API calls.
const STORAGE_KEY = 'social-workspace-mockup-v1';
const DEMO_DAY = '2026-11-30';
const ART = 'assets/workbench.svg';
const icons = {
  queue:'M4 4h4v16H4z M10 4h4v16h-4z M16 4h4v16h-4z',
  calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M3 10h18 M8 3v4 M16 3v4',
  drafts:'M14 3H5v18h14V8z M14 3v5h5 M8 12h8 M8 16h6',
  media:'M4 4h16v16H4z M4 16l5-5 4 4 3-3 4 4 M9 8h.01',
  history:'M4 5v5h5 M4 10a8 8 0 1 1 1 8 M12 7v5l3 2',
  accounts:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M19 21v-2a4 4 0 0 0-3-4 M16 3a4 4 0 0 1 0 8',
  settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1z',
  search:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14 M15 15l6 6',
  plus:'M12 5v14 M5 12h14', close:'M5 5l14 14 M19 5L5 19',
  check:'M4 12l5 5L20 6', pause:'M8 5v14 M16 5v14', play:'M8 5l11 7-11 7z',
  pin:'M8 3h8l-1 6 4 4H5l4-4z M12 13v8', edit:'M14 4l6 6 M4 20l5-1L20 8l-4-4L5 15z',
  move:'M12 3v18 M8 7l4-4 4 4 M8 17l4 4 4-4', dots:'M5 12h.01 M12 12h.01 M19 12h.01',
  list:'M8 5h12 M8 12h12 M8 19h12 M3 5h.01 M3 12h.01 M3 19h.01',
  left:'M15 5l-7 7 7 7', right:'M9 5l7 7-7 7', clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7v5l3 2',
  info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 11v6 M12 7h.01', upload:'M12 16V3 M7 8l5-5 5 5 M4 16v5h16v-5',
  link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2 M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2'
};
const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[name] || icons.media}"/></svg>`;
const h = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = prefix => `${prefix}-${globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2)}`;
const clone = value => JSON.parse(JSON.stringify(value));
const seed = {
  accounts:[
    {id:'bluesky',name:'Bluesky',label:'Studio',handle:'@studio',mark:'B',paused:false,connected:true,days:[1,2,3,4,5],times:['09:00','16:00']},
    {id:'mastodon',name:'Mastodon',label:'Studio',handle:'@studio',mark:'M',paused:false,connected:true,days:[1,2,3,4,5],times:['12:30']},
    {id:'linkedin',name:'LinkedIn',label:'Studio Company',handle:'Company page',mark:'in',paused:false,connected:true,days:[1,2,3,4,5],times:['08:00']}
  ],
  posts:[
    {id:'studio-update',title:'Studio update',text:'Small details. Better workflows.\n\nA first look at what we have been building.',overrides:{mastodon:'A first look at our latest workflow project, and how the pieces fit together.',linkedin:'Good tools make room for better work. What we learned while building our latest project.'},media:'project-preview',alt:'A prototype and its assembly drawings on a workbench.',targets:[
      {id:'target-b1',account:'bluesky',mode:'queue',at:'2026-12-01T09:00',state:'scheduled'},
      {id:'target-m1',account:'mastodon',mode:'fixed',at:'2026-12-01T12:30',state:'scheduled'},
      {id:'target-l1',account:'linkedin',mode:'fixed',at:'2026-12-02T08:00',state:'scheduled'}]},
    {id:'workbench-notes',title:'Workbench notes',text:"From sketch to prototype: notes from this week's workbench.",overrides:{},media:'assembly-detail',alt:'A close view of the orange prototype.',targets:[{id:'target-b2',account:'bluesky',mode:'queue',at:'2026-12-01T16:00',state:'scheduled'}]},
    {id:'draft-process',title:'Behind the process',text:'The little refinements that made our prototype easier to use.',overrides:{},media:'project-preview',alt:'The prototype on a workbench.',targets:[]},
    {id:'draft-next',title:'Next on the workbench',text:'A closer look at what comes next.',overrides:{},media:'workbench',alt:'Orange prototype on a workbench.',targets:[]}
  ],
  media:[
    {id:'workbench',name:'workbench-preview.mp4',kind:'video',format:'mp4',width:1920,height:1080,bytes:60817408,duration:42,versions:[
      {id:'workbench-mp4',name:'workbench-preview_modified_mp4_encoding_1280x720.mp4',format:'mp4',width:1280,height:720,bytes:18874368,status:'cached'},
      {id:'workbench-webm',name:'workbench-preview_modified_webm_encoding_1920x1080.webm',format:'webm',width:1920,height:1080,bytes:27262976,status:'cached'}]},
    {id:'project-preview',name:'project-preview.jpg',kind:'image',format:'jpg',width:1920,height:1080,bytes:5033164,versions:[]},
    {id:'assembly-detail',name:'assembly-detail.png',kind:'image',format:'png',width:1920,height:1080,bytes:3250585,versions:[]}
  ],
  history:[{id:'history-1',title:'November studio notes',account:'bluesky',at:'2026-11-27T09:00',state:'published'},{id:'history-2',title:'Weekend workshop',account:'mastodon',at:'2026-11-28T12:30',state:'unconfirmed'}],
  plugins:{bluesky:true,mastodon:true,linkedin:true}
};
let state;
try { state = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { /* Private browsing may deny storage. */ }
if (!state || !Array.isArray(state.posts) || !Array.isArray(state.media) || !Array.isArray(state.accounts) || !state.plugins) state = clone(seed);
// Recovered demo metadata remains available; simulated in-flight work is interrupted by a reload.
state.media.forEach(asset => asset.versions.forEach(v => { if (v.status === 'preparing') v.status = 'interrupted'; }));
let persistenceAvailable = true;
function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); persistenceAvailable = true; } catch { persistenceAvailable = false; } }
let route = 'queue', queueView = 'columns', accountFilter = 'all', globalQuery = '', mediaQuery = '', mediaFilter = 'all';
let selectedAsset = 'workbench', selectedVersion = 'original', mediaTab = 'create', sizeMode = 'edge', audioMode = 'remove';
let calendarView = 'week', weekStart = DEMO_DAY, selectedTarget = 'target-m1';
let editor = null, editorTab = 'shared', modalCallback = null, toastTimer, uploadURLs = new Map();
let processTimers = new Set();
const main = document.getElementById('main');
const modal = document.getElementById('modal');
const account = id => state.accounts.find(a => a.id === id);
const assetById = id => state.media.find(a => a.id === id);
const versionKind = (asset, version) => ['jpg','png','webp'].includes(version.format) ? 'image' : asset.kind;
const getTargets = () => state.posts.flatMap(post => post.targets.map(target => ({post,target}))).filter(x => x.target.state === 'scheduled');
const getTarget = id => getTargets().find(x => x.target.id === id);
const textFor = (post, id) => Object.hasOwn(post.overrides, id) ? post.overrides[id] : post.text;
function addDays(date, days) { const d = new Date(`${date}T12:00:00Z`); d.setUTCDate(d.getUTCDate()+days); return d.toISOString().slice(0,10); }
function dateLabel(value, weekday = false) {
  const d = new Date(`${value.slice(0,10)}T12:00:00Z`);
  return d.toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',...(weekday ? {weekday:'short'} : {})});
}
const dateTime = at => `${dateLabel(at)} · ${at.slice(11,16)}`;
const sizeLabel = bytes => bytes == null ? 'Size not simulated' : `${(bytes / 1048576).toFixed(bytes >= 10485760 ? 0 : 1)} MB`;
const badge = (label,type='') => `<span class="badge ${type}">${h(label)}</span>`;
const mark = a => `<span class="service-mark ${a.id}">${h(a.mark)}</span>`;
const accountLabel = a => `<span class="account-label">${mark(a)}<span><strong>${h(a.name)}</strong><small>${h(a.label)}</small></span></span>`;
function thumb(asset, alt='') { const url = uploadURLs.get(asset?.id); return `<img class="media-art" src="${h(asset?.kind === 'image' && url ? url : ART)}" alt="${h(alt)}" ${asset?.id === 'assembly-detail' ? 'style="object-position:65% 60%"' : ''}>`; }
function matches(post) { return `${post.title} ${post.text} ${Object.values(post.overrides).join(' ')}`.toLowerCase().includes(globalQuery.toLowerCase()); }
function notify(message) { const box=document.getElementById('toast');box.textContent=message;box.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('show'),4200); }
function empty(title,detail='',action='new-post',label='Create post') { return `<div class="empty-state">${icon('calendar')}<strong>${h(title)}</strong><p>${h(detail)}</p>${action?`<button data-action="${action}">${icon('plus')}${h(label)}</button>`:''}</div>`; }
function showModal(title,body,callback=null,confirm='Confirm') {
  modalCallback=callback;
  document.getElementById('modal-content').innerHTML=`<form id="modal-form"><div class="modal-heading"><h2 id="modal-title">${h(title)}</h2><button type="button" class="icon-button" data-action="close-modal" aria-label="Close dialog">${icon('close')}</button></div>${body}<div class="footer-actions"><button type="button" data-action="close-modal">Cancel</button>${callback?`<button class="primary" type="submit">${h(confirm)}</button>`:''}</div></form>`;
  if (!modal.open) modal.showModal();
}
function closeModal() { modal.close();modalCallback=null; }
function nextSlots(a,count=10,ignoreTarget=null) {
  const used=new Set(getTargets().filter(x=>x.target.account===a.id&&x.target.id!==ignoreTarget).map(x=>x.target.at));
  const slots=[];
  for(let d=1;d<=90&&slots.length<count;d++) { const day=addDays(DEMO_DAY,d); const weekday=new Date(`${day}T12:00:00Z`).getUTCDay(); if(!a.days.includes(weekday))continue; for(const time of [...a.times].sort()){const at=`${day}T${time}`;if(!used.has(at))slots.push(at);if(slots.length===count)break;} }
  return slots;
}
function renderNavigation() {
  const items=[['queue','Queue'],['calendar','Calendar'],['drafts','Drafts'],['media','Media'],['history','History'],['accounts','Accounts'],['settings','Settings']];
  document.getElementById('navigation').innerHTML=items.map(([id,label],i)=>`${i===5?'<div class="nav-group">WORKSPACE</div>':''}<a href="#${id}" class="${route===id||(route==='composer'&&id==='drafts')?'active':''}" ${route===id?'aria-current="page"':''} aria-label="${label}" title="${label}">${icon(id)}<span>${label}</span>${id==='drafts'?`<span class="nav-count">${state.posts.filter(p=>!p.targets.length).length}</span>`:''}</a>`).join('');
}
function render() {
  renderNavigation();
  ({queue:renderQueue,composer:renderComposer,calendar:renderCalendar,media:renderMedia,drafts:renderDrafts,history:renderHistory,accounts:renderAccounts,settings:renderSettings}[route]||renderQueue)();
}
function navigate(next) { if(location.hash===`#${next}`){route=next;render();}else location.hash=next; }
function heading(title,description,action='') { return `<div class="page-heading"><div><h1>${h(title)}</h1><p>${h(description)}</p></div>${action}</div>`; }
function accountOptions() { return `<option value="all">All accounts</option>${state.accounts.map(a=>`<option value="${a.id}" ${accountFilter===a.id?'selected':''}>${h(a.name)} · ${h(a.label)}</option>`).join('')}`; }
const zone = () => `<span class="zone">${icon('clock')}America/Toronto · EST</span>`;
function renderQueue() {
  const accounts=state.accounts.filter(a=>accountFilter==='all'||a.id===accountFilter);
  const items=getTargets().filter(x=>(accountFilter==='all'||x.target.account===accountFilter)&&matches(x.post)).sort((a,b)=>a.target.at.localeCompare(b.target.at));
  main.innerHTML=heading('Publishing queue','One workspace. Independent account schedules.')+`<div class="toolbar"><div class="segmented" aria-label="Queue view"><button data-action="queue-view" data-value="columns" class="${queueView==='columns'?'active':''}" aria-pressed="${queueView==='columns'}">${icon('queue')}Columns</button><button data-action="queue-view" data-value="list" class="${queueView==='list'?'active':''}" aria-pressed="${queueView==='list'}">${icon('list')}List</button></div><select id="account-filter" aria-label="Filter accounts">${accountOptions()}</select><span class="spacer"></span>${zone()}</div>`+(queueView==='columns'?`<div class="board">${accounts.map(a=>{
    const entries=items.filter(x=>x.target.account===a.id);const next=entries[0]?.target.at;
    return `<section class="channel" aria-label="${h(a.name)} queue"><div class="channel-head">${accountLabel(a)}<button class="small" data-action="pause-account" data-id="${a.id}">${icon(a.paused?'play':'pause')}${a.paused?'Resume':'Pause'}</button></div><div class="channel-meta"><strong>${entries.length} upcoming</strong><button class="text-button small" data-action="edit-slots" data-id="${a.id}">Edit slots</button></div><p class="next-time">${next?`Next publication · ${dateTime(next)}`:'No publications scheduled'}</p>${a.paused?'<div class="notice pause-banner">Paused · New publications are on hold.</div>':''}${!a.connected?'<div class="notice pause-banner">Needs connection. Reconnect in Accounts.</div>':''}<div class="channel-content">${entries.length?entries.map((x,i)=>`${i===0||entries[i-1].target.at.slice(0,10)!==x.target.at.slice(0,10)?`<div class="date-label">${h(dateLabel(x.target.at,true).toUpperCase())}</div>`:''}${postCard(x)}`).join(''):empty('Your queue is clear.','', 'new-post','Create post')}<div class="empty-slot">${nextSlots(a,1)[0]?`Next slot · ${dateTime(nextSlots(a,1)[0])}`:'Choose posting times for this account.'}<br><button class="small" data-action="new-for-account" data-id="${a.id}">${icon('plus')}Add to this slot</button></div></div></section>`;
  }).join('')}</div>`:`<div class="panel table-scroll">${items.length?`<table class="data-table"><thead><tr><th>Account</th><th>Publication</th><th>Publish time · EST</th><th>Mode</th><th>Actions</th></tr></thead><tbody>${items.map(x=>`<tr><td>${accountLabel(account(x.target.account))}</td><td><strong>${h(x.post.title)}</strong><p class="post-copy">${h(textFor(x.post,x.target.account))}</p></td><td>${dateTime(x.target.at)}</td><td>${badge(x.target.mode==='queue'?'Queued':'Fixed time')}</td><td><button data-action="edit-post" data-id="${x.post.id}">Edit</button></td></tr>`).join('')}</tbody></table>`:empty('No matching publications.')}</div>`);
}
function postCard({post,target}) { const a=account(target.account);return `<article class="post-card"><div class="row between"><span class="card-time">${h(target.at.slice(11,16))}</span><span class="mode-label">${icon(target.mode==='queue'?'queue':'pin')}${target.mode==='queue'?'Queue':'Fixed time'}</span></div><p class="post-copy">${h(textFor(post,a.id))}</p>${post.media?thumb(assetById(post.media),post.alt):''}<p class="card-context">${h(post.title)} · ${Object.hasOwn(post.overrides,a.id)?'Text customized':'Shared content'}</p><div class="card-footer">${badge(!a.connected?'Needs connection':a.paused?'Paused':target.mode==='queue'?'Queued':'Scheduled',!a.connected||a.paused?'amber':'')}<div class="card-buttons"><button class="small" data-action="edit-post" data-id="${post.id}">${icon('edit')}Edit</button><button class="small" data-action="${target.mode==='queue'?'move-target':'reschedule'}" data-id="${target.id}">${icon(target.mode==='queue'?'move':'clock')}${target.mode==='queue'?'Move':'Time'}</button><button class="small icon-button" data-action="target-menu" data-id="${target.id}" aria-label="More actions for ${h(post.title)} on ${h(a.name)}">${icon('dots')}</button></div></div></article>`; }
function openComposer(id=null,onlyAccount=null) {
  const existing=state.posts.find(p=>p.id===id);
  const post=existing?clone(existing):{id:uid('post'),title:'Untitled post',text:'',overrides:{},media:null,alt:'',targets:[]};
  editor={post,selections:state.accounts.filter(a=>a.connected&&(onlyAccount?a.id===onlyAccount:existing?.targets.length?existing.targets.some(t=>t.account===a.id):true)).map(a=>a.id),schedules:{},existing:!!existing};
  state.accounts.forEach(a=>{const t=post.targets.find(t=>t.account===a.id);editor.schedules[a.id]=t?{mode:t.mode,at:t.at}:{mode:'queue',at:nextSlots(a,1)[0]||''};});
  if(existing?.draftSchedule){editor.selections=clone(existing.draftSchedule.selections);editor.schedules=clone(existing.draftSchedule.schedules);}
  editorTab='shared';navigate('composer');
}
function saveEditor() {
  if(!editor)return;
  const found=state.posts.find(p=>p.id===editor.post.id);
  if(found){found.text=editor.post.text;found.title=editor.post.title;found.overrides=clone(editor.post.overrides);found.media=editor.post.media;found.alt=editor.post.alt;}
  else state.posts.push({...clone(editor.post),targets:[]});
  state.posts.find(p=>p.id===editor.post.id).draftSchedule={selections:clone(editor.selections),schedules:clone(editor.schedules)};
  save(); const indicator=document.getElementById('save-state');if(indicator){indicator.textContent=persistenceAvailable?'Draft saved':'Session only · storage unavailable';indicator.className=`badge ${persistenceAvailable?'green':'amber'}`;}
}
function targetIssue(id) {
  const a=account(id), s=editor.schedules[id];
  if(!a.connected)return 'Needs connection';
  if(!state.plugins[id])return 'Plugin unavailable';
  if(!textFor(editor.post,id).trim()&&!editor.post.media)return 'Add text or media';
  if(!s.at)return s.mode==='queue'?'No queue slots':'Choose a time';
  if(s.mode!=='now'&&s.at<`${DEMO_DAY}T00:00`)return 'Choose a future time';
  return '';
}
function renderComposer() {
  if(!editor){openComposer();return;}
  const p=editor.post,previewId=editorTab==='shared'?(editor.selections[0]||'bluesky'):editorTab;
  const a=account(previewId),media=assetById(p.media);
  main.innerHTML=`<div class="composer"><div class="composer-head"><div class="row"><h1>${editor.existing?'Edit post':'New post'}</h1><span id="save-state" class="badge green">${persistenceAvailable?'Draft saved':'Session only'}</span></div><button class="icon-button" data-action="close-composer" aria-label="Close composer">${icon('close')}</button></div><section class="panel compose-panel"><div class="account-chips">${state.accounts.map(a=>`<label class="account-chip"><input type="checkbox" name="destination" value="${a.id}" ${editor.selections.includes(a.id)?'checked':''}>${mark(a)}${h(a.name)} · ${h(a.label)}</label>`).join('')}</div><div class="compose-grid"><div class="compose-editor"><div class="tabs" role="tablist" aria-label="Content by account"><button data-action="editor-tab" data-id="shared" role="tab" aria-selected="${editorTab==='shared'}" class="${editorTab==='shared'?'active':''}">Shared</button>${editor.selections.map(id=>`<button data-action="editor-tab" data-id="${id}" role="tab" aria-selected="${editorTab===id}" class="${editorTab===id?'active':''}">${h(account(id).name)}${Object.hasOwn(p.overrides,id)?' · customized':''}</button>`).join('')}</div><div class="editor-info">${icon('info')}Shared edits keep account overrides intact.</div><label class="field"><span>${editorTab==='shared'?'Shared content':`${h(a.name)} content`}</span><textarea id="post-text" placeholder="What would you like to share?">${h(editorTab==='shared'?p.text:textFor(p,editorTab))}</textarea></label><div class="editor-meta"><span id="character-count">${(editorTab==='shared'?p.text:textFor(p,editorTab)).length} characters</span>${editorTab!=='shared'?'<button class="text-button small" data-action="reset-override">Reset to shared</button>':''}</div>${media?`<div class="attachment">${thumb(media)}<div><div class="row between"><strong>${h(media.name)}</strong><button class="text-button small" data-action="choose-media">Change</button></div><small>Original and cached versions available</small><label for="alt-text">Alt text</label><input id="alt-text" value="${h(p.alt)}" placeholder="Describe the media"><button class="text-button small" data-action="remove-media">Remove</button></div></div>`:'<button data-action="choose-media">'+icon('media')+'Add media</button>'}</div><aside class="preview-area"><h3>Preview · ${h(a.name)}</h3><small>Approximate preview</small><article class="preview-post"><div class="account-label"><span class="monogram">S</span><span><strong>${h(a.label)}</strong><small>${h(a.handle)}</small></span></div><p class="post-copy" id="preview-text">${h(textFor(p,previewId)||'Your post preview will appear here.')}</p>${media?thumb(media,p.alt):''}</article><p class="preview-note">Each account keeps its own content and publish time.</p></aside></div></section><section class="panel schedule-section"><div class="schedule-heading"><h2>When should each account publish?</h2><div class="row">${zone()}<button class="small" data-action="same-time">Use this time for all</button></div></div><div id="schedule-rows"></div><p id="schedule-error" class="field-error" role="status"></p><div class="footer-actions"><span class="muted" id="schedule-count"></span><button data-action="save-draft">Save draft</button><button class="primary" id="schedule-button" data-action="schedule">Schedule publications</button></div></section></div>`;
  renderScheduleRows();
}
function renderScheduleRows() {
  const container=document.getElementById('schedule-rows');if(!container)return;
  container.innerHTML=editor.selections.length?`<table class="schedule-table"><thead><tr><th>Account</th><th>Mode</th><th>Publish time · EST</th><th>Status</th></tr></thead><tbody>${editor.selections.map(id=>{const s=editor.schedules[id],issue=targetIssue(id);return `<tr><td>${accountLabel(account(id))}</td><td><select data-schedule-mode="${id}" aria-label="${h(account(id).name)} schedule mode"><option value="queue" ${s.mode==='queue'?'selected':''}>Next queue slot</option><option value="fixed" ${s.mode==='fixed'?'selected':''}>Fixed time</option><option value="now" ${s.mode==='now'?'selected':''}>Publish now</option></select></td><td>${s.mode==='now'?'<span>Now (demo)</span>':`<input type="datetime-local" data-schedule-time="${id}" aria-label="${h(account(id).name)} publish time" value="${h(s.at)}" ${s.mode==='queue'?'readonly':''}>`}</td><td>${badge(issue|| (account(id).paused?'Account paused':'Ready'),issue||account(id).paused?'amber':'green')}</td></tr>`;}).join('')}</tbody></table>`:empty('Select an account.','Choose where this post should appear.',null);
  updateScheduleAction();
}
function updateScheduleAction() {
  if(!editor)return;
  const issues=editor.selections.filter(id=>targetIssue(id));const ready=editor.selections.length-issues.length;
  const button=document.getElementById('schedule-button');if(!button)return;
  button.disabled=!editor.selections.length||issues.length>0;
  const now=editor.selections.filter(id=>editor.schedules[id].mode==='now').length;
  button.textContent=now?`Publish ${now} now${editor.selections.length>now?` · schedule ${editor.selections.length-now}`:''}`:`Schedule ${editor.selections.length} publication${editor.selections.length===1?'':'s'}`;
  document.getElementById('schedule-count').textContent=`${editor.selections.length} destination${editor.selections.length===1?'':'s'} · ${new Set(editor.selections.map(id=>editor.schedules[id].at)).size} publish times`;
  document.getElementById('schedule-error').innerHTML=issues.length?`${issues.map(id=>`${h(account(id).name)}: ${h(targetIssue(id))}`).join(' · ')}${ready?` <button class="text-button small" data-action="schedule-ready">Schedule ${ready} ready targets only</button>`:''}`:'';
}
function schedule(ids=editor.selections) {
  if(!ids.length||ids.some(id=>targetIssue(id)))return;
  const immediate=ids.filter(id=>editor.schedules[id].mode==='now');
  if(immediate.length){showModal('Confirm immediate publications',`<p class="modal-description">Publish now to ${immediate.map(id=>h(account(id).name)).join(', ')}. ${ids.length-immediate.length} other targets keep their later times. This mockup simulates the result.</p>`,()=>commitSchedule(ids),'Publish now');}
  else commitSchedule(ids);
}
function commitSchedule(ids) {
  saveEditor(); const p=state.posts.find(p=>p.id===editor.post.id);
  ids.forEach(id=>{const s=editor.schedules[id];let t=p.targets.find(t=>t.account===id);if(!t){t={id:uid('target'),account:id};p.targets.push(t);}Object.assign(t,{mode:s.mode,at:s.at,state:s.mode==='now'?'published':'scheduled'});if(s.mode==='now')state.history.unshift({id:uid('history'),title:p.title,account:id,at:`${DEMO_DAY}T14:00`,state:'published'});});
  // Unselected accounts are deliberately kept as existing targets when editing a post.
  delete p.draftSchedule;save();closeModal();editor=null;navigate('queue');notify(`${ids.length} publication${ids.length===1?'':'s'} saved in this demo.`);
}
function moveTarget(id) {
  const current=getTarget(id);if(!current)return;
  const entries=getTargets().filter(x=>x.target.account===current.target.account&&x.target.mode==='queue').sort((a,b)=>a.target.at.localeCompare(b.target.at));
  if(entries.length<2){notify('There is only one queued publication for this account.');return;}
  showModal('Move queued publication',`<p class="modal-description">${h(current.post.title)} · ${h(account(current.target.account).name)}. Choose another queue position. Fixed-time publications stay unchanged.</p><label class="field"><span>Position</span><select id="move-position">${entries.map((x,i)=>`<option value="${x.target.id}" ${x.target.id===id?'selected':''}>${i+1} · ${dateTime(x.target.at)} · ${h(x.post.title)}</option>`).join('')}</select></label><div id="move-preview"></div>`,()=>{
    const other=getTarget(document.getElementById('move-position').value);if(!other)return;
    const at=current.target.at;current.target.at=other.target.at;other.target.at=at;save();closeModal();render();notify('Queue order updated.');
  },'Save order');
  const preview=()=>{const other=getTarget(document.getElementById('move-position').value);document.getElementById('move-preview').innerHTML=`<table class="change-table"><thead><tr><th>Publication</th><th>Before</th><th>After</th></tr></thead><tbody><tr><td>${h(current.post.title)}</td><td>${dateTime(current.target.at)}</td><td>${dateTime(other.target.at)}</td></tr>${other.target.id!==id?`<tr><td>${h(other.post.title)}</td><td>${dateTime(other.target.at)}</td><td>${dateTime(current.target.at)}</td></tr>`:''}</tbody></table>`;};document.getElementById('move-position').addEventListener('change',preview);preview();
}
function rescheduleTarget(id) {
  const item=getTarget(id);if(!item)return;
  showModal('Reschedule publication',`<p class="modal-description">${h(item.post.title)} · ${h(account(item.target.account).name)}. Changes affect this account only.</p><p class="muted">Current: ${dateTime(item.target.at)} · America/Toronto</p><label class="field" style="margin-top:14px"><span>New fixed time · America/Toronto</span><input id="reschedule-time" type="datetime-local" required value="${h(item.target.at)}" min="${DEMO_DAY}T00:00"></label><p class="editor-info" style="margin-top:12px">This target will use Fixed time.</p>`,()=>{item.target.at=document.getElementById('reschedule-time').value;item.target.mode='fixed';save();closeModal();render();notify('Only this account’s publication was rescheduled.');},'Save new time');
}
function pauseAccount(id) {
  const a=account(id);
  showModal(a.paused?'Resume account':'Pause account',`<p class="modal-description">${a.paused?`Resume ${h(a.name)} publications? Other account queues remain unchanged.`:`Pause all new publications for ${h(a.name)}? Publications already sending may finish.`}</p>`,()=>{a.paused=!a.paused;save();closeModal();render();notify(`${a.name} ${a.paused?'paused':'resumed'}.`);},a.paused?'Resume':'Pause');
}
function editSlots(id) {
  const a=account(id),names=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  showModal(`${a.name} posting times`,`<div class="stack"><label class="field"><span>Timezone</span><input value="America/Toronto" readonly></label><div class="field"><span>Days</span><div class="weekday-chips">${[1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" name="slot-day" value="${d}" ${a.days.includes(d)?'checked':''}>${names[d]}</label>`).join('')}</div></div><label class="field"><span>Times (comma separated, 24-hour)</span><input id="slot-times" required value="${h(a.times.join(', '))}" placeholder="09:00, 16:00"></label><p class="field-error" id="slot-error" role="status"></p><div><strong>Next available slots</strong><ol class="schedule-preview" id="slot-preview"></ol></div><p class="muted" style="font-size:11px">Nonexistent daylight-saving slots are skipped; repeated slots run once at the first occurrence. This demo previews December dates.</p></div>`,()=>{
    const values=readSlots();if(!values)return false;Object.assign(a,values);save();closeModal();render();notify('Posting times saved. Existing scheduled targets keep their times.');
  },'Save posting times');
  const readSlots=()=>{const days=[...document.querySelectorAll('[name=slot-day]:checked')].map(e=>Number(e.value));const times=[...new Set(document.getElementById('slot-times').value.split(',').map(t=>t.trim()))];const valid=days.length&&times.length&&times.every(t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t));document.getElementById('slot-error').textContent=valid?'':'Select a day and enter valid times, such as 09:00, 16:00.';return valid?{days,times}:null;};
  const preview=()=>{const values=readSlots();document.getElementById('slot-preview').innerHTML=values?nextSlots({...a,...values},10).map(at=>`<li>${dateTime(at)}</li>`).join(''):'';};document.getElementById('slot-times').addEventListener('input',preview);document.querySelectorAll('[name=slot-day]').forEach(el=>el.addEventListener('change',preview));preview();
}
function renderDrafts() {
  const drafts=state.posts.filter(p=>!p.targets.length&&matches(p));
  main.innerHTML=heading('Drafts','Shared ideas, ready when you are.',`<button class="primary" data-action="new-post">${icon('plus')}New post</button>`)+`<div class="draft-grid">${drafts.map(p=>`<article class="panel draft-card"><div class="row between"><h3>${h(p.title)}</h3>${badge('Draft','gray')}</div>${p.media?thumb(assetById(p.media),p.alt):''}<p class="post-copy">${h(p.text||'No content yet.')}</p><small>${Object.keys(p.overrides).length} account overrides</small><div class="card-footer"><button data-action="edit-post" data-id="${p.id}">Continue editing</button><button class="text-button" data-action="delete-draft" data-id="${p.id}">Delete</button></div></article>`).join('')}</div>${drafts.length?'':empty('No matching drafts.','Start with a shared post.')}`;
}
function renderCalendar() {
  const days=Array.from({length:7},(_,i)=>addDays(weekStart,i));
  const entries=getTargets().filter(x=>(accountFilter==='all'||x.target.account===accountFilter)&&matches(x.post));
  main.innerHTML=heading('Calendar','Each account keeps its own publication time.')+`<div class="toolbar"><button data-action="calendar-today">Today</button><button class="icon-button" data-action="calendar-shift" data-value="-1" aria-label="Previous ${calendarView==='month'?'month':'week'}">${icon('left')}</button><button class="icon-button" data-action="calendar-shift" data-value="1" aria-label="Next ${calendarView==='month'?'month':'week'}">${icon('right')}</button><strong>${calendarView==='month'?new Date(`${weekStart}T12:00:00Z`).toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'}):`${dateLabel(weekStart)} ${weekStart.slice(0,4)} – ${dateLabel(days[6])} ${days[6].slice(0,4)}`}</strong><span class="spacer"></span><div class="segmented">${['week','month','agenda'].map(v=>`<button data-action="calendar-view" data-value="${v}" class="${calendarView===v?'active':''}">${v[0].toUpperCase()+v.slice(1)}</button>`).join('')}</div><select id="account-filter" aria-label="Filter calendar accounts">${accountOptions()}</select>${zone()}</div><div class="calendar-layout"><div class="calendar-scroll">${calendarView==='week'?weekCalendar(days,entries):calendarView==='month'?monthCalendar(entries):agendaCalendar(entries)}</div><aside class="panel calendar-inspector" id="calendar-inspector">${calendarInspector()}</aside></div>`;
}
function weekCalendar(days,entries) {
  const visible=entries.filter(x=>days.includes(x.target.at.slice(0,10)));
  const hours=visible.map(x=>Number(x.target.at.slice(11,13)));const start=Math.min(8,...hours),end=Math.max(18,...hours.map(x=>x+1));const height=(end-start)*60;
  return `<div class="calendar-grid"><div class="calendar-header"></div>${days.map(day=>`<div class="calendar-header ${day===DEMO_DAY?'today':''}"><strong>${new Date(`${day}T12:00:00Z`).toLocaleDateString('en-GB',{weekday:'short',timeZone:'UTC'})}</strong><small>${dateLabel(day)}</small></div>`).join('')}<div class="time-ruler" style="height:${height}px">${Array.from({length:end-start},(_,i)=>`<div class="time-tick">${String(start+i).padStart(2,'0')}:00</div>`).join('')}</div>${days.map(day=>`<div class="calendar-day" style="height:${height}px">${visible.filter(x=>x.target.at.startsWith(day)).map(x=>{const top=(Number(x.target.at.slice(11,13))-start)*60+Number(x.target.at.slice(14,16));return `<button class="calendar-event ${x.target.account}" style="top:${top}px" data-action="calendar-target" data-id="${x.target.id}" aria-label="${h(account(x.target.account).name)} ${h(x.post.title)} ${dateTime(x.target.at)}"><strong>${h(account(x.target.account).name)} · ${x.target.at.slice(11,16)}</strong>${h(x.post.title)}<br>${badge(x.target.mode==='queue'?'Queue':'Fixed time')}</button>`;}).join('')}</div>`).join('')}</div>`;
}
function monthCalendar(entries) {
  const first=weekStart.slice(0,7)+'-01';const weekday=new Date(`${first}T12:00:00Z`).getUTCDay();const start=addDays(first,-((weekday+6)%7));
  return `<div class="month-grid">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<div class="month-day-label">${d}</div>`).join('')}${Array.from({length:42},(_,i)=>{const d=addDays(start,i);return `<div class="month-cell ${d.slice(0,7)!==first.slice(0,7)?'other':''}"><strong>${Number(d.slice(8,10))}</strong>${entries.filter(x=>x.target.at.startsWith(d)).map(x=>`<button data-action="calendar-target" data-id="${x.target.id}">${x.target.at.slice(11,16)} ${h(account(x.target.account).name)}<br>${h(x.post.title)}</button>`).join('')}</div>`;}).join('')}</div>`;
}
function agendaCalendar(entries) { return `<div class="panel">${entries.length?[...entries].sort((a,b)=>a.target.at.localeCompare(b.target.at)).map(x=>`<button class="target-row" data-action="calendar-target" data-id="${x.target.id}">${mark(account(x.target.account))}<span><strong>${h(x.post.title)}</strong><small>${h(account(x.target.account).name)} · ${dateTime(x.target.at)}</small></span>${badge(x.target.mode==='queue'?'Queue':'Fixed time')}</button>`).join(''):empty('No matching publications.','',null)}</div>`; }
function calendarInspector() {
  const selected=getTarget(selectedTarget);if(!selected)return empty('Select a publication.','View account-specific timing here.',null);
  return `<h2>${h(selected.post.title)}</h2>${selected.post.media?thumb(assetById(selected.post.media),selected.post.alt):''}${selected.post.targets.filter(t=>t.state==='scheduled').map(t=>`<button class="target-row ${t.id===selectedTarget?'active':''}" data-action="calendar-target" data-id="${t.id}">${mark(account(t.account))}<span><strong>${h(account(t.account).name)}</strong><small>${dateTime(t.at)}</small></span>${badge(t.mode==='queue'?'Queue':'Fixed time')}</button>`).join('')}<p class="editor-info" style="margin-top:16px">${icon('info')}Changes affect this account only.</p><button class="primary" data-action="reschedule" data-id="${selectedTarget}">Reschedule target</button><button data-action="edit-post" data-id="${selected.post.id}">Edit post</button>`;
}

function originalVersion(asset) { return {...asset,id:'original',status:'original'}; }
function versions(asset) { return [originalVersion(asset),...asset.versions]; }
function currentVersion(asset) { return versions(asset).find(v=>v.id===selectedVersion)||originalVersion(asset); }
function modifiedFilename(name,format,width,height) { const stem=name.replace(/\.[^.]+$/,'');return `${stem}_modified_${format}_encoding_${width}x${height}.${format}`; }
function mediaCards() {
  return state.media.flatMap(a=>[{asset:a,version:originalVersion(a)},...a.versions.map(version=>({asset:a,version}))]).filter(({asset,version})=>(mediaFilter==='all'||versionKind(asset,version)===mediaFilter)&&version.name.toLowerCase().includes((mediaQuery||globalQuery).toLowerCase()));
}
function renderMedia() {
  const a=assetById(selectedAsset)||state.media[0];if(a)selectedAsset=a.id;
  main.innerHTML=heading('Media','Originals and versions for your publications.',`<button class="primary" data-action="upload">${icon('upload')}Upload media</button>`)+`<div class="media-layout"><section class="media-library"><div class="media-toolbar"><div class="segmented">${[['all','All media'],['image','Images'],['video','Video']].map(([v,t])=>`<button data-action="media-filter" data-value="${v}" class="${mediaFilter===v?'active':''}">${t}</button>`).join('')}</div><label class="search">${icon('search')}<input id="media-search" type="search" placeholder="Search assets…" aria-label="Search media" value="${h(mediaQuery)}"></label></div><div class="asset-grid" id="asset-grid">${renderAssetCards()}</div></section><aside class="panel media-inspector" id="media-inspector">${a?renderInspector(a):empty('Upload a file.','', 'upload','Upload media')}</aside></div>`;
  updateFilename();
}
function renderAssetCards() { return mediaCards().map(({asset:a,version:v})=>`<button class="asset-card ${a.id===selectedAsset&&v.id===selectedVersion?'selected':''}" data-action="select-asset" data-id="${a.id}" data-version="${v.id}" aria-label="Select ${h(v.name)}"><div class="asset-thumb">${thumb(a)}${versionKind(a,v)==='video'?`<span class="play-overlay">${icon('play')}</span><span class="duration">00:${String(Math.round(a.duration||0)).padStart(2,'0')}</span>`:''}</div><h3>${h(v.name)}</h3><div class="asset-meta"><span>${v.id==='original'?`Original · ${sizeLabel(a.bytes)}`:`${v.width} × ${v.height}`}</span>${badge(v.status==='preparing'?'Preparing media':v.status==='interrupted'?'Interrupted':v.id==='original'?'Ready':'Cached',v.status==='preparing'||v.status==='interrupted'?'amber':v.id==='original'?'green':'')}</div></button>`).join('')||empty('No matching media.','',null); }
function renderInspector(a) {
  const v=currentVersion(a);const image=a.kind==='image',audio=a.kind==='audio';const cached=versions(a);
  return `<section aria-label="Cached file versions"><div class="versions-header"><div><h2>Versions of ${h(a.name)}</h2><small>All alternative versions cached</small></div>${badge(`${a.versions.length} versions`,'gray')}</div><div class="version-list">${cached.map(x=>`<button class="version-row ${x.id===v.id?'active':''}" data-action="select-version" data-id="${x.id}" aria-pressed="${x.id===v.id}">${icon(a.kind==='video'?'play':'media')}<span class="version-copy"><strong>${h(x.name)}</strong><small>${x.id==='original'?'Original':h(x.format.toUpperCase())} · ${x.width} × ${x.height}</small></span>${x.status==='preparing'?'<span class="spinner" aria-label="Preparing media"></span>':''}${badge(x.status==='preparing'?'Preparing':x.status==='interrupted'?'Interrupted':x.id==='original'?'Ready':'Cached',x.status==='preparing'||x.status==='interrupted'?'amber':x.id==='original'?'green':'')}</button>`).join('')}</div></section><div class="file-header"><h3>${h(v.name)}</h3><p>${v.width} × ${v.height}${a.duration?` · ${Math.round(a.duration)} sec`:''} · ${sizeLabel(v.bytes)}</p></div><div class="large-preview">${a.kind==='video'&&uploadURLs.has(a.id)&&v.id==='original'?`<video src="${h(uploadURLs.get(a.id))}" controls preload="metadata"></video>`:a.kind==='audio'&&uploadURLs.has(a.id)?`<audio src="${h(uploadURLs.get(a.id))}" controls></audio>`:`${thumb(a,a.name)}${versionKind(a,v)==='video'?`<div class="mock-player"><button data-action="preview-demo" aria-label="Preview sample video">${icon('play')}</button><span>00:00 / 00:${String(Math.round(a.duration||0)).padStart(2,'0')}</span><small style="color:#e2e8f0">Sample preview</small></div>`:''}`}</div><div class="tabs"><button data-action="media-tab" data-value="details" class="${mediaTab==='details'?'active':''}">Details</button><button data-action="media-tab" data-value="create" class="${mediaTab==='create'?'active':''}">Create version</button></div>${mediaTab==='details'?`<dl class="details-grid"><dt>Original</dt><dd>${h(a.name)}</dd><dt>Selected file</dt><dd>${h(v.name)}</dd><dt>Format</dt><dd>${h(v.format.toUpperCase())}</dd><dt>Dimensions</dt><dd>${v.width} × ${v.height}</dd><dt>Status</dt><dd>${h(v.status)}</dd><dt>Cached alternatives</dt><dd>${a.versions.length}</dd></dl><p class="notice info">The original and all alternative versions are retained. Prototype metadata persists in this browser.</p>`:audio?'<p class="notice info">Audio conversion is not simulated in this visual mockup. Image and video variants can be created.</p>':`<form id="version-form"><div class="form-row"><label for="operation">Operation</label><select id="operation"><option value="${image?'resize':'transcode'}">${image?'Resize / convert image':'Convert video'}</option>${image?'':'<option value="trim">Trim video</option><option value="thumbnail">Create thumbnail</option><option value="remux">Remux video</option>'}</select></div><div class="form-row"><label for="output-format">Output format</label><select id="output-format">${image?'<option value="webp">WebP</option><option value="jpg">JPEG</option><option value="png">PNG</option>':'<option value="mp4">MP4 · H.264</option><option value="webm">WebM · VP9</option>'}</select></div><div id="geometry-fields"><div class="form-row"><span id="size-label">Size mode</span><div class="segmented" aria-labelledby="size-label"><button type="button" data-action="size-mode" data-value="edge" class="${sizeMode==='edge'?'active':''}">Longest edge</button><button type="button" data-action="size-mode" data-value="exact" class="${sizeMode==='exact'?'active':''}">Exact dimensions</button></div></div><div class="form-row ${sizeMode==='edge'?'':'hidden'}" id="edge-row"><label for="max-edge">Maximum edge</label><div><div class="unit-input"><input type="number" id="max-edge" value="${Math.min(1080,Math.max(a.width,a.height))}" min="16" max="4096" step="2"><span>px</span></div><small>Preserve proportions. Never upscale.</small></div></div><div class="form-row ${sizeMode==='exact'?'':'hidden'}" id="dimensions-row"><label for="output-width">Dimensions</label><div class="dimensions"><input id="output-width" aria-label="Output width" type="number" value="${Math.min(1280,a.width)}" min="16" max="4096" step="2"><span>×</span><input id="output-height" aria-label="Output height" type="number" value="${Math.min(720,a.height)}" min="16" max="4096" step="2"></div></div><div class="form-row ${sizeMode==='exact'?'':'hidden'}" id="fit-row"><label for="fit-mode">Fit</label><select id="fit-mode"><option value="contain">Contain · pad</option><option value="cover">Cover · crop</option></select></div></div><div id="video-fields" ${image?'hidden':''}><div class="form-row"><label for="max-fps">Maximum frame rate</label><select id="max-fps"><option>30</option><option>24</option><option>60</option></select></div><div class="form-row" id="bitrate-row"><label for="max-bitrate">Maximum video bitrate</label><div class="unit-input"><input id="max-bitrate" type="number" min="100" max="20000" value="8000"><span>kbps</span></div></div><div class="form-row"><span>Audio</span><div class="segmented">${['keep','remove'].map(mode=>`<button type="button" data-action="audio-mode" data-value="${mode}" class="${audioMode===mode?'active':''}">${mode[0].toUpperCase()+mode.slice(1)}</button>`).join('')}</div></div></div><div id="trim-fields" hidden><div class="form-row"><label for="trim-start">Start (seconds)</label><input id="trim-start" type="number" value="0" min="0" step="0.1"></div><div class="form-row"><label for="trim-duration">Duration (seconds)</label><input id="trim-duration" type="number" value="${Math.min(10,a.duration||10)}" min="0.1" step="0.1"></div></div><div id="thumbnail-fields" hidden><div class="form-row"><label for="thumbnail-at">Frame at (seconds)</label><input id="thumbnail-at" type="number" value="0" min="0" step="0.1"></div></div><details><summary>Advanced</summary><div class="form-row"><label for="quality">${image?'Image quality':'Video quality'}</label><input id="quality" type="number" min="${image?50:18}" max="${image?95:35}" value="${image?85:23}"></div></details><div class="filename-preview">Output filename<code id="filename-preview"></code></div><p id="version-error" class="field-error" role="status"></p><div class="footer-actions"><button type="button" data-action="cancel-version">Cancel</button><button class="primary" type="submit">Create version</button></div></form>`}`;
}
function outputDimensions(a) {
  if(document.getElementById('operation')?.value==='remux')return [a.width,a.height];
  if(sizeMode==='exact')return [Number(document.getElementById('output-width')?.value),Number(document.getElementById('output-height')?.value)];
  const edge=Number(document.getElementById('max-edge')?.value);const ratio=Math.min(1,edge/Math.max(a.width,a.height));
  return [Math.max(2,Math.floor(a.width*ratio/2)*2),Math.max(2,Math.floor(a.height*ratio/2)*2)];
}
function updateFilename() {
  const field=document.getElementById('filename-preview'),a=assetById(selectedAsset);if(!field||!a)return;
  const [w,he]=outputDimensions(a);field.textContent=modifiedFilename(a.name,document.getElementById('output-format').value,w,he);
}
function refreshOperation() {
  const op=document.getElementById('operation').value;const image=assetById(selectedAsset).kind==='image';
  const format=document.getElementById('output-format');const old=format.value;
  format.innerHTML=image?'<option value="webp">WebP</option><option value="jpg">JPEG</option><option value="png">PNG</option>':op==='thumbnail'?'<option value="jpg">JPEG</option><option value="png">PNG</option>':'<option value="mp4">MP4 · H.264</option><option value="webm">WebM · VP9</option>';
  if([...format.options].some(o=>o.value===old))format.value=old;
  document.getElementById('geometry-fields').hidden=op==='remux';
  document.getElementById('video-fields').hidden=image||op==='thumbnail';
  document.getElementById('max-fps').closest('.form-row').hidden=op==='remux';
  document.getElementById('bitrate-row').hidden=op==='remux'||format.value!=='mp4';
  document.getElementById('trim-fields').hidden=op!=='trim';document.getElementById('thumbnail-fields').hidden=op!=='thumbnail';updateFilename();
}
function createVersion() {
  const a=assetById(selectedAsset),format=document.getElementById('output-format').value,op=document.getElementById('operation').value;
  const [width,height]=outputDimensions(a),error=document.getElementById('version-error');
  if(!Number.isFinite(width)||!Number.isFinite(height)||width<16||height<16||width>4096||height>4096){error.textContent='Choose dimensions between 16 and 4096 pixels.';return;}
  if(op!=='remux'&&sizeMode==='exact'){
    const scale=document.getElementById('fit-mode').value==='cover'?Math.max(width/a.width,height/a.height):Math.min(width/a.width,height/a.height);
    if(scale>1){error.textContent='The requested dimensions would upscale this source.';return;}
  }
  if(op==='trim'&&Number(document.getElementById('trim-start').value)+Number(document.getElementById('trim-duration').value)>a.duration){error.textContent='Trim range must fit within the source duration.';return;}
  if(op==='thumbnail'&&Number(document.getElementById('thumbnail-at').value)>=a.duration){error.textContent='Choose a frame before the end of the video.';return;}
  const name=modifiedFilename(a.name,format,width,height);
  const settings={operation:op,format,width,height,audio:a.kind==='video'&&op!=='thumbnail'?audioMode:null,quality:Number(document.getElementById('quality').value),fit:sizeMode==='exact'?document.getElementById('fit-mode').value:null,fps:!['remux','thumbnail'].includes(op)&&a.kind==='video'?Number(document.getElementById('max-fps').value):null,bitrate:format==='mp4'&&op!=='remux'?Number(document.getElementById('max-bitrate').value):null,start:op==='trim'?Number(document.getElementById('trim-start').value):null,duration:op==='trim'?Number(document.getElementById('trim-duration').value):null,timestamp:op==='thumbnail'?Number(document.getElementById('thumbnail-at').value):null};
  const signature=JSON.stringify(settings);const existing=a.versions.find(v=>v.signature===signature&&v.status!=='interrupted');
  if(existing){selectedVersion=existing.id;renderMedia();notify('The existing cached version was selected.');return;}
  // A distinct id preserves every alternative even when the requested filename is the same.
  const v={id:uid('version'),name,format,width,height,bytes:null,status:'preparing',signature,settings};a.versions.push(v);save();selectedVersion=v.id;renderMedia();notify('Preparing a simulated version. No media is sent to a server.');
  const timer=setTimeout(()=>{processTimers.delete(timer);v.status='cached';save();if(route==='media')renderMedia();notify('Version cached in the demo. The original is retained.');},1600);processTimers.add(timer);
}
async function uploadFiles(files) {
  let first=null;
  for(const file of files){
    const kind=file.type.startsWith('image/')?'image':file.type.startsWith('video/')?'video':file.type.startsWith('audio/')?'audio':null;
    if(!kind){notify(`${file.name}: choose an image, video, or audio file.`);continue;}
    const id=uid('asset'),url=URL.createObjectURL(file);uploadURLs.set(id,url);
    const metadata=await new Promise(resolve=>{
      const element=kind==='image'?new Image():document.createElement(kind);const timer=setTimeout(()=>resolve({width:0,height:0,duration:0}),5000);
      const done=()=>{clearTimeout(timer);resolve({width:element.naturalWidth||element.videoWidth||0,height:element.naturalHeight||element.videoHeight||0,duration:Number.isFinite(element.duration)?element.duration:0});};
      element.onload=done;element.onloadedmetadata=done;element.onerror=()=>{clearTimeout(timer);resolve({width:0,height:0,duration:0});};element.src=url;
    });
    if(kind!=='audio'&&(!metadata.width||!metadata.height)){URL.revokeObjectURL(url);uploadURLs.delete(id);notify(`${file.name}: this browser could not read the media.`);continue;}
    state.media.push({id,name:file.name,kind,format:file.name.split('.').pop().toLowerCase(),bytes:file.size,...metadata,versions:[]});if(!first)first=id;
  }
  if(first){selectedAsset=first;selectedVersion='original';mediaFilter='all';mediaQuery='';save();navigate('media');notify('Media added locally. Uploaded previews last for this session.');}
  document.getElementById('file-input').value='';
}

function renderHistory() { main.innerHTML=heading('History','Separate results for each publication target.')+`<div class="panel table-scroll"><table class="data-table"><thead><tr><th>Publication</th><th>Account</th><th>Time · EST</th><th>Result</th><th>Action</th></tr></thead><tbody>${state.history.filter(e=>`${e.title} ${account(e.account).name}`.toLowerCase().includes(globalQuery.toLowerCase())).map(e=>`<tr><td><strong>${h(e.title)}</strong></td><td>${accountLabel(account(e.account))}</td><td>${dateTime(e.at)}</td><td>${badge(e.state==='published'?'Published':e.state==='unconfirmed'?'Publication unconfirmed':'Not published',e.state==='published'?'green':'amber')}</td><td><button data-action="history-details" data-id="${e.id}">${e.state==='unconfirmed'?'Check status':'View details'}</button></td></tr>`).join('')}</tbody></table></div>`; }
function renderAccounts() { main.innerHTML=heading('Accounts','Connections and independent posting schedules.')+`<div class="settings-layout">${state.accounts.map(a=>`<section class="panel panel-pad"><div class="row between">${accountLabel(a)}${badge(!state.plugins[a.id]?'Plugin unavailable':a.connected?'Connected':'Needs connection',!state.plugins[a.id]||!a.connected?'amber':'green')}</div><div class="settings-row"><div><strong>Posting times</strong><p>America/Toronto · ${a.times.join(', ')}<br>${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].filter((_,i)=>a.days.includes(i)).join(', ')}</p></div><button data-action="edit-slots" data-id="${a.id}">Edit schedule</button></div><div class="settings-row"><div><strong>${a.paused?'Queue paused':'Queue active'}</strong><p>${getTargets().filter(x=>x.target.account===a.id).length} upcoming publications</p></div><div class="account-actions"><button data-action="pause-account" data-id="${a.id}">${a.paused?'Resume':'Pause'}</button><button data-action="connection" data-id="${a.id}">${a.connected?'Disconnect':'Reconnect'}</button></div></div></section>`).join('')}</div>`; }
function renderSettings() { main.innerHTML=heading('Settings','Workspace preferences and installed providers.')+`<div class="settings-layout"><section class="panel panel-pad"><h2>Workspace</h2><div class="settings-row"><div><strong>Display timezone</strong><p>Queue, composer and calendar share this display timezone.</p></div><span>America/Toronto</span></div><div class="settings-row"><div><strong>Media versions</strong><p>All alternative versions are cached alongside the original.</p></div>${badge('Enabled','green')}</div></section><section class="panel panel-pad"><h2>Plugins</h2><p class="muted">Installed provider examples · owner controls</p>${state.accounts.map(a=>`<div class="settings-row"><div>${accountLabel(a)}<p>${getTargets().filter(x=>x.target.account===a.id).length} pending publications · ${state.plugins[a.id]?'Enabled':'Disabled'}</p></div><button data-action="toggle-plugin" data-id="${a.id}">${state.plugins[a.id]?'Disable':'Enable'}</button></div>`).join('')}</section><section class="panel panel-pad"><h2>Demo data</h2><p class="muted">This prototype stores metadata in your browser. Publishing and conversions are simulated. No credentials are requested.</p><button style="margin-top:14px" data-action="reset">Reset demo</button></section></div>`; }
function chooseMedia() {
  showModal('Choose media',`<div class="modal-options">${state.media.map(a=>`<button type="button" data-action="attach-media" data-id="${a.id}">${icon('media')}<span class="filename">${h(a.name)}</span></button>`).join('')}</div>`);
}
const actions={
  'new-post':()=>openComposer(), 'new-for-account':el=>openComposer(null,el.dataset.id), 'edit-post':el=>openComposer(el.dataset.id),
  'close-composer':()=>{saveEditor();navigate('queue');}, 'save-draft':()=>{saveEditor();notify(persistenceAvailable?'Draft saved.':'Draft retained for this session; browser storage is unavailable.');},
  'queue-view':el=>{queueView=el.dataset.value;renderQueue();},'pause-account':el=>pauseAccount(el.dataset.id),'edit-slots':el=>editSlots(el.dataset.id),
  'move-target':el=>moveTarget(el.dataset.id),'reschedule':el=>rescheduleTarget(el.dataset.id),'close-modal':closeModal,
  'target-menu':el=>{const x=getTarget(el.dataset.id);showModal(x.post.title,`<p class="modal-description">${h(account(x.target.account).name)} · ${dateTime(x.target.at)}</p><div class="modal-options"><button type="button" data-action="reschedule" data-id="${x.target.id}">Set fixed time</button><button type="button" class="danger" data-action="cancel-target" data-id="${x.target.id}">Cancel this publication</button></div>`);},
  'cancel-target':el=>{const x=getTarget(el.dataset.id);showModal('Cancel this publication',`<p class="modal-description">Remove the ${h(account(x.target.account).name)} target? Other accounts keep their schedules.</p>`,()=>{x.post.targets=x.post.targets.filter(t=>t.id!==x.target.id);save();closeModal();render();notify('Publication cancelled for this account.');},'Cancel publication');},
  'editor-tab':el=>{editorTab=el.dataset.id;renderComposer();},'reset-override':()=>{delete editor.post.overrides[editorTab];saveEditor();renderComposer();},
  'choose-media':chooseMedia,'attach-media':el=>{editor.post.media=el.dataset.id;saveEditor();closeModal();renderComposer();},'remove-media':()=>{editor.post.media=null;saveEditor();renderComposer();},
  'same-time':()=>{if(!editor.selections.length)return;const first=editor.schedules[editor.selections[0]];showModal('Use one time for selected accounts',`<p class="modal-description">All ${editor.selections.length} selected accounts will switch to Fixed time. Content overrides are kept.</p><label class="field"><span>Publish time · America/Toronto</span><input id="common-time" type="datetime-local" required value="${h(first.at||'2026-12-01T09:00')}"></label>`,()=>{const at=document.getElementById('common-time').value;editor.selections.forEach(id=>editor.schedules[id]={mode:'fixed',at});closeModal();renderScheduleRows();},'Apply to selected accounts');},
  'schedule':()=>schedule(),'schedule-ready':()=>schedule(editor.selections.filter(id=>!targetIssue(id))),
  'delete-draft':el=>showModal('Delete draft',`<p class="modal-description">Delete this draft from the demo?</p>`,()=>{state.posts=state.posts.filter(p=>p.id!==el.dataset.id);save();closeModal();render();},'Delete draft'),
  'calendar-view':el=>{calendarView=el.dataset.value;renderCalendar();},'calendar-today':()=>{weekStart=DEMO_DAY;renderCalendar();},
  'calendar-shift':el=>{const shift=Number(el.dataset.value);if(calendarView==='month'){const d=new Date(`${weekStart.slice(0,7)}-01T12:00:00Z`);d.setUTCMonth(d.getUTCMonth()+shift);weekStart=d.toISOString().slice(0,10);}else weekStart=addDays(weekStart,shift*7);renderCalendar();},
  'calendar-target':el=>{selectedTarget=el.dataset.id;document.getElementById('calendar-inspector').innerHTML=calendarInspector();},
  'upload':()=>document.getElementById('file-input').click(),'media-filter':el=>{mediaFilter=el.dataset.value;renderMedia();},
  'select-asset':el=>{selectedAsset=el.dataset.id;selectedVersion=el.dataset.version||'original';renderMedia();},
  'select-version':el=>{selectedVersion=el.dataset.id;renderMedia();},'media-tab':el=>{mediaTab=el.dataset.value;renderMedia();},
  'size-mode':el=>{sizeMode=el.dataset.value;document.querySelectorAll('[data-action=size-mode]').forEach(b=>b.classList.toggle('active',b.dataset.value===sizeMode));document.getElementById('edge-row').classList.toggle('hidden',sizeMode!=='edge');document.getElementById('dimensions-row').classList.toggle('hidden',sizeMode!=='exact');document.getElementById('fit-row').classList.toggle('hidden',sizeMode!=='exact');updateFilename();},
  'audio-mode':el=>{audioMode=el.dataset.value;document.querySelectorAll('[data-action=audio-mode]').forEach(b=>b.classList.toggle('active',b.dataset.value===audioMode));},
  'cancel-version':()=>{mediaTab='details';renderMedia();},'preview-demo':()=>notify('Sample artwork preview. Upload a video to play real media locally.'),
  'connection':el=>{const a=account(el.dataset.id);showModal(a.connected?'Disconnect account':'Reconnect account',`<p class="modal-description">${a.connected?'Drafts and queued targets are preserved. Publications wait for reconnection.':'Simulate reconnecting this account. No credentials are required in the mockup.'}</p>`,()=>{a.connected=!a.connected;save();closeModal();render();notify(`${a.name} ${a.connected?'connected':'disconnected'} in the demo.`);},a.connected?'Disconnect':'Reconnect');},
  'toggle-plugin':el=>{const id=el.dataset.id;const n=getTargets().filter(x=>x.target.account===id).length;showModal(state.plugins[id]?'Disable plugin':'Enable plugin',`<p class="modal-description">${h(account(id).name)} · ${n} pending publications. ${state.plugins[id]?'Disabling pauses delivery for the affected account. Drafts are preserved.':'Enable this installed provider in the demo.'}</p>`,()=>{state.plugins[id]=!state.plugins[id];save();closeModal();render();},state.plugins[id]?'Disable plugin':'Enable plugin');},
  'history-details':el=>{const e=state.history.find(x=>x.id===el.dataset.id);showModal(e.title,`<p class="modal-description">${h(account(e.account).name)} · ${dateTime(e.at)}</p>${e.state==='unconfirmed'?'<div class="notice">The provider outcome is uncertain. Check the service before attempting publication again.</div><button type="button" style="margin-top:16px" data-action="verify-unpublished" data-id="'+e.id+'">I verified it was not published</button>':`<p>${h(e.state==='published'?'Published (sample result).':'Marked not published after verification.')}</p>`}`);},
  'verify-unpublished':el=>{const e=state.history.find(x=>x.id===el.dataset.id);showModal('Confirm verification','<p class="modal-description">An incorrect confirmation can lead to duplicate publication. Confirm you checked the account and this post was not published.</p>',()=>{e.state='not-published';save();closeModal();renderHistory();notify('Verification recorded. No automatic retry was sent.');},'Confirm not published');},
  'reset':()=>showModal('Reset demo','<p class="modal-description">Restore the sample posts, schedules and media metadata. This clears changes made in this mockup only.</p>',()=>{processTimers.forEach(clearTimeout);processTimers.clear();uploadURLs.forEach(URL.revokeObjectURL);uploadURLs.clear();state=clone(seed);editor=null;selectedAsset='workbench';selectedVersion='original';globalQuery='';mediaQuery='';accountFilter='all';document.getElementById('global-search').value='';save();closeModal();navigate('queue');notify('Demo reset.');},'Reset demo')
};
document.addEventListener('click',event=>{const button=event.target.closest('[data-action]');if(!button||button.disabled)return;const action=actions[button.dataset.action];if(action){event.preventDefault();action(button);}});
document.addEventListener('submit',event=>{if(event.target.id==='modal-form'){event.preventDefault();modalCallback?.();}if(event.target.id==='version-form'){event.preventDefault();createVersion();}});
document.addEventListener('input',event=>{
  const el=event.target;
  if(el.id==='global-search'){globalQuery=el.value;if(route==='composer')return;render();}
  if(el.id==='media-search'){mediaQuery=el.value;document.getElementById('asset-grid').innerHTML=renderAssetCards();}
  if(el.id==='post-text'&&editor){if(editorTab==='shared'){editor.post.text=el.value;editor.post.title=el.value.trim().split('\n')[0].slice(0,55)||'Untitled post';}else editor.post.overrides[editorTab]=el.value;document.getElementById('character-count').textContent=`${el.value.length} characters`;const id=editorTab==='shared'?(editor.selections[0]||'bluesky'):editorTab;document.getElementById('preview-text').textContent=textFor(editor.post,id)||'Your post preview will appear here.';saveEditor();renderScheduleRows();}
  if(el.id==='alt-text'&&editor){editor.post.alt=el.value;saveEditor();}
  if(el.closest('#version-form'))updateFilename();
});
document.addEventListener('change',event=>{
  const el=event.target;
  if(el.id==='account-filter'){accountFilter=el.value;render();}
  if(el.name==='destination'&&editor){editor.selections=[...document.querySelectorAll('[name=destination]:checked')].map(e=>e.value);if(editorTab!=='shared'&&!editor.selections.includes(editorTab))editorTab='shared';renderComposer();}
  if(el.dataset.scheduleMode){const id=el.dataset.scheduleMode;editor.schedules[id].mode=el.value;if(el.value==='queue')editor.schedules[id].at=nextSlots(account(id),1,editor.post.targets.find(t=>t.account===id)?.id)[0]||'';else if(el.value==='now')editor.schedules[id].at=`${DEMO_DAY}T14:00`;renderScheduleRows();}
  if(el.dataset.scheduleTime){editor.schedules[el.dataset.scheduleTime].at=el.value;renderScheduleRows();}
  if(el.id==='operation')refreshOperation();
  if(el.id==='output-format'){document.getElementById('bitrate-row').hidden=el.value!=='mp4'||document.getElementById('operation').value==='remux';updateFilename();}
  if(el.id==='file-input')uploadFiles([...el.files]);
});
window.addEventListener('hashchange',()=>{const next=location.hash.slice(1);route=['queue','calendar','drafts','media','history','accounts','settings','composer'].includes(next)?next:'queue';render();main.focus({preventScroll:true});window.scrollTo(0,0);});
document.addEventListener('keydown',event=>{if(event.key.toLowerCase()==='n'&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!modal.open&&!event.target.closest('input,textarea,select,[contenteditable]')){event.preventDefault();openComposer();}});
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
route=['queue','calendar','drafts','media','history','accounts','settings','composer'].includes(location.hash.slice(1))?location.hash.slice(1):'queue';
render();
