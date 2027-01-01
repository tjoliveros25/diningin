/* DiningIn cloud, stage 1: sign in by email link, keep plans online, open them on any device.
   Copyright (c) 2026 Tristan James Oliveros. All rights reserved. See LICENSE.
   Runs only when app/cloud-config.js has a Supabase URL and anon key; otherwise it does nothing. */
(() => {
  const cfg = window.DININGIN_CLOUD || {};
  const App = window.DiningInApp;
  const key = cfg.publishableKey || cfg.anonKey;
  if (!cfg.url || !key || !window.supabase || !App) return;
  if (/^sb_secret_|service_role/.test(key)) { console.error('DiningIn cloud: app/cloud-config.js holds a secret key. Use the publishable key.'); return }

  const sb = window.supabase.createClient(cfg.url, key, {
    auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  const AK = 'diningin-cloud-plan';           // the online plan this device is linked to: {id, version, name, dirty}
  const ROLE = { planner: 'Planner', door: 'Door staff', viewer: 'Viewer' };
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const read = () => { try { let raw = localStorage.getItem(AK); if (!raw) { raw = localStorage.getItem('seatsmith-cloud-plan'); if (raw) localStorage.setItem(AK, raw) } return JSON.parse(raw || 'null') } catch (e) { return null } };
  const write = v => { try { v ? localStorage.setItem(AK, JSON.stringify(v)) : localStorage.removeItem(AK) } catch (e) {} };
  const when = t => { try { return new Date(t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) } catch (e) { return '' } };

  let user = null, link = read(), status = 'out', timer = null, busy = false, again = false;

  /* ---------- the header button ---------- */
  const ICON = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 15.5h8.2a3.3 3.3 0 0 0 .5-6.6 4.8 4.8 0 0 0-9.2-.9A3.8 3.8 0 0 0 6 15.5z"/></svg>';
  const btn = document.createElement('button');
  btn.type = 'button'; btn.id = 'bCloud'; btn.className = 'tb ico';
  btn.innerHTML = ICON + '<i class="cdot"></i>';
  const anchor = document.querySelector('#top .more');
  anchor ? anchor.before(btn) : document.querySelector('#top')?.append(btn);

  const css = document.createElement('style');
  css.textContent = `
#bCloud{position:relative;display:inline-flex;align-items:center;justify-content:center}
#bCloud svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6}
#bCloud .cdot{position:absolute;right:5px;bottom:5px;width:7px;height:7px;border-radius:50%;background:var(--mute);box-shadow:0 0 0 2px var(--hdr)}
#bCloud.ok .cdot{background:var(--ok)}#bCloud.busy .cdot{background:var(--gold,#a8823f)}#bCloud.err .cdot{background:var(--warn)}#bCloud.out .cdot{display:none}
#cloudOv{position:fixed;inset:0;z-index:80;background:#0b142680;display:grid;place-items:center;padding:16px}
#cloudOv[hidden]{display:none}
#cloudDlg{background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:14px;box-shadow:0 24px 60px #0b142640;width:min(560px,100%);max-height:calc(100vh - 32px);overflow:auto;padding:22px 24px}
#cloudDlg h2{font:400 28px/1.1 var(--serif);margin:0 0 6px}
#cloudDlg p{margin:0 0 12px;color:var(--mute);line-height:1.5}
#cloudDlg label{display:block;font-size:13px;color:var(--mute);margin:14px 0 6px}
#cloudDlg input{width:100%}
#cloudDlg .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;align-items:center}
#cloudDlg .row .sp{flex:1}
#cloudDlg .msg{min-height:1.4em;font-size:14px;margin-top:10px;color:var(--ink)}
#cloudDlg .msg.bad{color:var(--warn)}
#cloudDlg .box{border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin-top:12px;background:var(--bg)}
#cloudDlg .box b{font-weight:500}
#cloudDlg ul{list-style:none;margin:8px 0 0;padding:0}
#cloudDlg li{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--line)}
#cloudDlg li:first-child{border-top:0}
#cloudDlg li div{flex:1;min-width:0}
#cloudDlg li b{display:block;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#cloudDlg li small{color:var(--mute)}
#cloudDlg a{color:inherit}
#cloudDlg .who{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:14px;color:var(--mute);margin:2px 0 0}
#cloudDlg .who b{color:var(--ink);font-weight:500}
#cloudDlg .link{border:0;background:none;min-height:32px;padding:4px 2px;color:var(--ink);text-decoration:underline;text-underline-offset:3px;font-weight:400}
#cloudDlg .sec{margin-top:18px;padding-top:14px;border-top:1px solid var(--line)}
#cloudDlg .sec h3{font:600 13px/1.2 var(--sans);color:var(--mute);margin:0 0 10px}
#cloudDlg .box.now{margin-top:0}
#cloudDlg .st{display:flex;gap:10px;margin:0;color:var(--ink)}
#cloudDlg .st i{width:10px;height:10px;border-radius:50%;flex:none;margin-top:6px;background:var(--mute)}
#cloudDlg .st.ok i{background:var(--ok)}#cloudDlg .st.busy i{background:var(--gold,#a8823f)}#cloudDlg .st.err i{background:var(--warn)}
#cloudDlg .st b{display:block;font-weight:500}#cloudDlg .st small{display:block;color:var(--mute);font-size:13.5px;line-height:1.45}
#cloudDlg .acts{display:flex;gap:6px;align-items:center;flex:none}
#cloudDlg .here{font-size:12.5px;padding:4px 10px;border-radius:999px;background:var(--soft);color:var(--mute);white-space:nowrap}
#cloudDlg .warnbox{border-color:var(--warn)}
#cloudDlg .foot{margin-top:20px}
#cloudDlg .msg:empty{display:none}
@media(max-width:520px){#cloudDlg{padding:18px}#cloudDlg li{flex-wrap:wrap}#cloudDlg li>div{flex-basis:100%}#cloudDlg li b{white-space:normal}#cloudDlg .acts{margin-left:auto}}
#cloudDlg .pri.dan{background:var(--warn);border-color:var(--warn);color:#fff}
#cloudDlg .pri.dan:hover{filter:brightness(1.08)}
#cloudDlg .x{float:right;border:0;background:none;font-size:20px;line-height:1;min-height:32px;width:32px;padding:0;color:var(--mute)}
@media(max-width:1400px) and (min-width:1241px){#top #ev{width:180px}}
@media(max-width:1040px) and (min-width:761px){#top #ev{width:92px}#top{gap:4px}}`;
  document.head.append(css);

  const ov = document.createElement('div');
  ov.id = 'cloudOv'; ov.hidden = true;
  ov.innerHTML = '<div id="cloudDlg" role="dialog" aria-modal="true" aria-labelledby="cloudH"></div>';
  document.body.append(ov);
  const dlg = $('#cloudDlg');
  let back = null;

  function setStatus(s, why) {
    status = s;
    btn.className = 'tb ico ' + s;
    const label = { out: 'Sign in to work together online', ok: 'Saved online', busy: 'Saving online…', err: why || 'Not saved online yet', local: 'Signed in. This plan is only on this device' }[s];
    btn.title = label; btn.setAttribute('aria-label', label);
  }

  function open(view, note) { if (ov.hidden) back = document.activeElement; ov.hidden = false; render(view, note); }
  function close() { ov.hidden = true; if (back && back.focus) back.focus(); }
  ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-x]')) close() });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !ov.hidden) { e.stopPropagation(); close() } }, true);
  btn.addEventListener('click', () => open());

  /* ---------- dialog views ---------- */
  async function render(view, note) {
    if (!user) {
      dlg.innerHTML = `<button class="x" data-x aria-label="Close">×</button>
        <h2 id="cloudH">Work together online</h2>
        <p>Sign in to keep this plan online, open it on another computer or tablet, and, soon, invite co-planners and door staff.</p>
        <form id="cfm"><label for="cem">Your email</label><input id="cem" type="email" autocomplete="email" placeholder="name@example.com" aria-describedby="cmsg">
        <div class="row"><button class="pri" type="submit">Email me a sign-in link</button><span class="sp"></span><button type="button" data-x>Not now</button></div></form>
        <div class="msg" id="cmsg" aria-live="polite"></div>
        <p style="margin-top:12px;font-size:13px">No password. The link signs you in on this device. Without signing in, DiningIn keeps working on this device as before.</p>
        <p style="font-size:13px">By signing in you agree to the <a href="../terms.html" target="_blank" rel="noopener">Terms of Use</a> and <a href="../privacy.html" target="_blank" rel="noopener">Privacy Policy</a>. In short: only the people on a plan can open it, nothing is sold or shared for ads, and you can delete your plans or account at any time.</p>`;
      $('#cem').focus();
      $('#cfm').onsubmit = async e => {
        e.preventDefault();
        const email = $('#cem').value.trim(), m = $('#cmsg');
        if (!/^\S+@\S+\.\S+$/.test(email)) { m.className = 'msg bad'; m.textContent = 'Enter an email address, like name@example.com.'; return }
        m.className = 'msg'; m.textContent = 'Sending…';
        const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
        if (error) { m.className = 'msg bad'; m.textContent = 'Could not send the link: ' + error.message; return }
        m.textContent = `Check ${email} for a link from DiningIn. Open it on this device to finish signing in.`;
      };
      return;
    }
    if (view === 'conflict') return renderConflict(note);
    dlg.innerHTML = `<button class="x" data-x aria-label="Close">×</button>
      <h2 id="cloudH">Online plans</h2>
      <div class="who"><span>Signed in as <b>${esc(user.email)}</b></span><button type="button" class="link" id="cout">Sign out</button></div>
      <div class="msg" id="cmsg" aria-live="polite">${esc(note || '')}</div>
      <section class="sec" aria-labelledby="csNow"><h3 id="csNow">This plan</h3><div class="box now" id="cnow"></div></section>
      <section class="sec" aria-labelledby="csList"><h3 id="csList">Your plans</h3><ul id="clist"><li><small>Loading…</small></li></ul></section>
      <section class="sec" aria-labelledby="csAcct"><h3 id="csAcct">Account and privacy</h3>
        <p style="font-size:14px;margin:0 0 10px">Online plans are stored in DiningIn's database, and only the people on a plan can open it. Read the <a href="../privacy.html" target="_blank" rel="noopener">Privacy Policy</a> and <a href="../terms.html" target="_blank" rel="noopener">Terms of Use</a>.</p>
        <div id="cdel"><button type="button" class="dan" id="cdelbtn">Delete my account…</button></div>
      </section>
      <div class="row foot"><span class="sp"></span><button type="button" class="pri" data-x>Done</button></div>`;
    const now = $('#cnow');
    if (link) {
      now.innerHTML = `<p class="st ${status === 'ok' ? 'ok' : status === 'busy' ? 'busy' : 'err'}"><i aria-hidden="true"></i><span><b>Saved online as “${esc(link.name)}”</b><small>${status === 'ok' ? 'Every change saves automatically.' : status === 'busy' ? 'Saving…' : esc(btn.title)}</small></span></p>
        <div class="row"><button type="button" id="cunlink">Stop saving online on this device</button></div>`;
      $('#cunlink').onclick = () => { write(link = null); setStatus('local'); render(null, 'This device keeps its copy. The online plan is still there.') };
    } else {
      now.innerHTML = `<p class="st local"><i aria-hidden="true"></i><span><b>Only on this device</b><small>Save it online to open it on any computer or tablet. Sharing with co-planners is coming next.</small></span></p>
        <div class="row"><button type="button" class="pri" id="cup">Save this plan online</button></div>`;
      $('#cup').onclick = upload;
    }
    $('#cdelbtn').onclick = () => {
      $('#cdel').innerHTML = `<div class="box warnbox"><b>Delete your account?</b><p style="margin:6px 0 0;font-size:14px">This deletes your account and every online plan you own, for everyone on them. Plans saved on this device stay here. It can't be undone.</p>
        <div class="row"><span class="sp"></span><button type="button" id="cdelno">Cancel</button><button type="button" class="pri dan" id="cdelgo">Delete account and plans</button></div></div>`;
      $('#cdelno').onclick = () => render();
      $('#cdelgo').onclick = async () => {
        const m = $('#cmsg'); m.className = 'msg'; m.textContent = 'Deleting…';
        const { error } = await sb.rpc('delete_my_account');
        if (error) { m.className = 'msg bad'; m.textContent = 'Could not delete your account: ' + error.message; return }
        write(link = null); await sb.auth.signOut(); user = null; setStatus('out');
        render(); const n = $('#cmsg'); if (n) n.textContent = 'Your account and online plans were deleted. This device still has its copy of the plan.';
      };
      $('#cdelgo').focus();
    };
    $('#cout').onclick = async () => { await sb.auth.signOut(); user = null; setStatus(link ? 'err' : 'out', 'Sign in to keep saving this plan online'); render() };
    list();
  }

  async function list() {
    const ul = $('#clist'); if (!ul) return;
    const { data, error } = await sb.from('plan_members')
      .select('role, plans(id, name, updated_at, version, owner)')
      .eq('user_id', user.id);
    if (error) { ul.innerHTML = `<li><small>Could not load your plans: ${esc(error.message)}</small></li>`; return }
    const rows = (data || []).filter(r => r.plans).sort((a, b) => String(b.plans.updated_at).localeCompare(String(a.plans.updated_at)));
    if (!rows.length) { ul.innerHTML = '<li><small>No online plans yet.</small></li>'; return }
    ul.innerHTML = rows.map(r => `<li><div><b>${esc(r.plans.name)}</b><small>${esc(ROLE[r.role] || r.role)} · saved ${esc(when(r.plans.updated_at))}</small></div><span class="acts">${link && link.id === r.plans.id ? '<span class="here">Open on this device</span>' : `<button type="button" data-open="${esc(r.plans.id)}">Open</button>`}${r.plans.owner === user.id ? `<button type="button" class="dan" data-del="${esc(r.plans.id)}" aria-label="Delete ${esc(r.plans.name)}">Delete</button>` : ''}</span></li>`).join('');
    ul.querySelectorAll('[data-open]').forEach(b => b.onclick = () => openPlan(b.dataset.open));
    ul.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const li = b.closest('li'), id = b.dataset.del, name = li.querySelector('b').textContent;
      li.innerHTML = `<div><b>Delete “${esc(name)}” online?</b><small>Everyone on it loses access. Copies saved on devices stay.</small></div><span class="acts"><button type="button" data-no>Keep</button><button type="button" class="pri dan" data-yes>Delete</button></span>`;
      li.querySelector('[data-no]').onclick = list;
      li.querySelector('[data-yes]').onclick = async () => {
        const { error } = await sb.from('plans').delete().eq('id', id);
        const m = $('#cmsg');
        if (error) { m.className = 'msg bad'; m.textContent = 'Could not delete it: ' + error.message; return }
        if (link && link.id === id) { write(link = null); setStatus('local') }
        m.className = 'msg'; m.textContent = `Deleted “${name}” online.`; render(null, `Deleted “${name}” online. This device keeps its copy.`);
      };
      li.querySelector('[data-yes]').focus();
    });
  }

  function renderConflict(remote) {
    dlg.innerHTML = `<h2 id="cloudH">Someone saved a newer version</h2>
      <p>“${esc(remote.name)}” was changed online at ${esc(when(remote.updated_at))}, after this device's last save. Choose which one to keep.</p>
      <div class="row"><button type="button" class="pri" id="ctheirs">Load the online version</button><button type="button" id="cmine">Keep this device's version</button></div>
      <p style="margin-top:12px;font-size:13px">Keeping this device's version replaces the online one. Loading the online version replaces what's on this device; Undo can't bring it back.</p>`;
    $('#ctheirs').onclick = () => { App.load(remote.data, 'Loaded the online version'); write(link = { id: remote.id, version: remote.version, name: remote.name, dirty: false }); setStatus('ok'); close() };
    $('#cmine').onclick = () => { link.version = remote.version; link.dirty = true; write(link); close(); push() };
    $('#ctheirs').focus();
  }

  /* ---------- saving and opening ---------- */
  async function upload() {
    const m = $('#cmsg'); if (m) { m.className = 'msg'; m.textContent = 'Saving…' }
    const d = App.get();
    const { data, error } = await sb.from('plans').insert({ name: d.name || 'Untitled project', data: d }).select('id, version, name').single();
    if (error) { if (m) { m.className = 'msg bad'; m.textContent = 'Could not save online: ' + error.message } return }
    write(link = { id: data.id, version: data.version, name: data.name, dirty: false });
    setStatus('ok'); App.toast('Saved online');
    render(null, 'Saved. Changes now save online automatically.');
  }

  async function openPlan(id) {
    const m = $('#cmsg');
    if (!link && App.hasWork && App.hasWork() && !m.dataset.ok) {
      m.className = 'msg bad'; m.dataset.ok = '1';
      m.textContent = 'This device has a plan that is not online. Opening another plan replaces it here. Choose Open again to go ahead, or save this one online first.';
      return;
    }
    m.className = 'msg'; m.textContent = 'Opening…';
    const { data, error } = await sb.from('plans').select('id, name, data, version, updated_at').eq('id', id).single();
    if (error || !data) { m.className = 'msg bad'; m.textContent = 'Could not open it: ' + (error ? error.message : 'not found'); return }
    write(link = { id: data.id, version: data.version, name: data.name, dirty: false });
    App.load(data.data, `Opened ${data.name}`);
    setStatus('ok'); close();
  }

  async function push() {
    if (!user || !link) return;
    if (busy) { again = true; return }
    busy = true; again = false; setStatus('busy');
    const d = App.get();
    const { data, error } = await sb.from('plans').update({ name: d.name || 'Untitled project', data: d })
      .eq('id', link.id).eq('version', link.version).select('version, name');
    busy = false;
    if (error) { link.dirty = true; write(link); setStatus('err', navigator.onLine === false ? 'Offline. Changes will save online when you reconnect' : 'Not saved online: ' + error.message); return }
    if (!data || !data.length) {                       // nothing matched: the online plan moved on, or access was removed
      const r = await sb.from('plans').select('id, name, data, version, updated_at').eq('id', link.id).maybeSingle();
      if (r.data) { setStatus('err', 'Someone saved a newer version'); open('conflict', r.data) }
      else { setStatus('err', 'This plan is no longer online, or you no longer have access'); }
      return;
    }
    link.version = data[0].version; link.name = data[0].name; link.dirty = false; write(link);
    setStatus('ok');
    if (again) push();
  }

  // A plan opened from a file becomes a separate, local plan: stop saving it over the online one.
  App.detach = () => { if (!link) return; link = null; write(null); clearTimeout(timer); setStatus(user ? 'local' : 'out') };

  App.onSave = () => {
    if (!link) return;
    link.dirty = true; write(link);
    if (!user) return;
    clearTimeout(timer); timer = setTimeout(push, 1200);
  };
  addEventListener('online', () => { if (link && link.dirty && user) push() });

  /* ---------- start ---------- */
  async function start(session) {
    user = session ? session.user : null;
    if (!user) { setStatus(link ? 'err' : 'out', link ? 'Sign in to keep saving this plan online' : ''); return }
    if (!link) { setStatus('local'); return }
    const { data, error } = await sb.from('plans').select('id, name, data, version, updated_at').eq('id', link.id).maybeSingle();
    if (error) { setStatus('err', 'Could not reach the online plan: ' + error.message); return }
    if (!data) { setStatus('err', 'This plan is no longer online, or you no longer have access'); return }
    if (data.version === link.version) { link.dirty ? push() : setStatus('ok'); return }
    if (!link.dirty) { App.load(data.data, 'Loaded the latest online version'); write(link = { id: data.id, version: data.version, name: data.name, dirty: false }); setStatus('ok'); return }
    setStatus('err', 'Someone saved a newer version'); open('conflict', data);
  }

  setStatus(link ? 'busy' : 'out');
  // Supabase asks that its own calls not run inside this callback, so each start waits a tick.
  sb.auth.onAuthStateChange((ev, session) => {
    if (ev === 'INITIAL_SESSION') setTimeout(() => start(session), 0);
    else if (ev === 'SIGNED_IN' && session && (!user || user.id !== session.user.id)) setTimeout(() => start(session).then(() => App.toast('Signed in as ' + session.user.email)), 0);
    else if (ev === 'SIGNED_OUT') { user = null; setStatus(link ? 'err' : 'out', 'Sign in to keep saving this plan online') }
  });
})();
