/* ═══════════════════════════════════════════
   BOUNDLESS FC — shared.js v3
   Auth (localStorage) · Particles · Nav
   Account dropdown · Join dropdown · Scroll-top
   ═══════════════════════════════════════════ */
(function () {

  /* ── Config ── */
  const EXCLUDE_PARTICLES = ['feedback.html','contact.html','resources.html','dashboard.html'];
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  const showParticles = !EXCLUDE_PARTICLES.includes(currentPage);

  /* ── localStorage auth helpers ── */
  const AUTH = {
    getUsers() { try { return JSON.parse(localStorage.getItem('bfc_users') || '{}'); } catch(e){ return {}; } },
    saveUsers(u) { localStorage.setItem('bfc_users', JSON.stringify(u)); },
    getSession() { try { return JSON.parse(sessionStorage.getItem('bfc_session') || 'null'); } catch(e){ return null; } },
    setSession(data) { sessionStorage.setItem('bfc_session', JSON.stringify(data)); },
    clearSession() { sessionStorage.removeItem('bfc_session'); },
    register(email, pass, name) {
      const users = this.getUsers();
      if (users[email.toLowerCase()]) return { error: 'exists' };
      users[email.toLowerCase()] = { pass: btoa(pass), name };
      this.saveUsers(users);
      return { ok: true };
    },
    login(email, pass) {
      // Admin shortcut — obfuscated
      const _a = atob('Ym91bmRsZXNzYWRtaW5AZ21haWwuY29t');
      const _p = atob('Ym91bmRsZXNzYWRtaW5AMjAyNA==');
      if (email.toLowerCase() === _a && pass === _p) {
        return { ok: true, name: 'Admin', email: _a, isAdmin: true };
      }
      const users = this.getUsers();
      const u = users[email.toLowerCase()];
      if (!u) return { error: 'noaccount' };
      if (atob(u.pass) !== pass) return { error: 'wrongpass' };
      return { ok: true, name: u.name, email: email.toLowerCase(), isAdmin: false };
    }
  };

  /* ── Inject global HTML ── */
  document.body.insertAdjacentHTML('beforeend', `
    <div class="mobile-nav" id="mobileNav">
      <div class="mobile-nav-inner">
        <button class="mobile-nav-close" id="mobileNavClose">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
        <nav class="mobile-nav-links">
          <a href="index.html">Home</a>
          <a href="about.html">About</a>
          <a href="activities.html">Activities</a>
          <a href="events.html">Events</a>
          <a href="highlights.html">Highlights</a>
          <a href="news.html">News</a>
          <a href="contact.html">Contact</a>
          <a href="faq.html">FAQ</a>
          <a href="resources.html">Resources</a>
          <a href="sponsors.html">Sponsors</a>
        </nav>
        <a href="#" class="mobile-nav-join open-login" data-tab="register">Join Boundless FC</a>
      </div>
    </div>

    <div class="login-overlay" id="loginOverlay">
      <div class="login-box" id="loginBox">
        <button class="login-box-close" id="loginClose">Close ✕</button>
        <div class="login-tabs" id="loginTabs">
          <button class="login-tab active" data-tab="signin">Sign In</button>
          <button class="login-tab" data-tab="register">Create Account</button>
        </div>
        <div class="login-form-panel active" id="panel-signin">
          <div class="ov-title">WELCOME <span class="stroke">BACK</span></div>
          <p class="ov-subtitle">Member Portal · Boundless FC</p>
          <div><label class="ov-label">Email Address</label><input class="ov-input" type="email" id="si-email" placeholder="your@email.com"/><div class="ov-hint" id="si-email-err">Enter a valid email.</div></div>
          <div><label class="ov-label">Password</label><input class="ov-input" type="password" id="si-pass" placeholder="••••••••"/><div class="ov-hint" id="si-pass-err">Incorrect password.</div></div>
          <div class="ov-hint" id="si-account-err" style="display:none">No account found. <a href="#" data-switch="register" style="color:var(--white)">Create one?</a></div>
          <button class="ov-submit" id="si-submit">Sign In</button>
          <div class="ov-divider">or</div>
          <p class="ov-alt">No account? <a href="#" data-switch="register">Create one free</a></p>
        </div>
        <div class="login-form-panel" id="panel-register">
          <div class="ov-title">JOIN THE <span class="stroke">CLUB</span></div>
          <p class="ov-subtitle">Create your Boundless FC account</p>
          <div class="ov-row">
            <div><label class="ov-label">First Name</label><input class="ov-input" type="text" id="reg-fn" placeholder="Ahmad"/><div class="ov-hint" id="reg-fn-err">Required.</div></div>
            <div><label class="ov-label">Last Name</label><input class="ov-input" type="text" id="reg-ln" placeholder="Razif"/><div class="ov-hint" id="reg-ln-err">Required.</div></div>
          </div>
          <div><label class="ov-label">Email Address</label><input class="ov-input" type="email" id="reg-email" placeholder="your@email.com"/><div class="ov-hint" id="reg-email-err">Enter a valid email.</div></div>
          <div><label class="ov-label">Student / Member ID <span style="color:#555;font-size:10px;">(optional)</span></label><input class="ov-input" type="text" id="reg-id" placeholder="TP000000 — leave blank if none"/></div>
          <div>
            <label class="ov-label">Password</label>
            <input class="ov-input" type="password" id="reg-pass" placeholder="Min. 8 characters"/>
            <div class="strength-bar"><div class="strength-seg" id="ss1"></div><div class="strength-seg" id="ss2"></div><div class="strength-seg" id="ss3"></div><div class="strength-seg" id="ss4"></div></div>
            <div class="strength-text" id="st-text">—</div>
            <div class="ov-hint" id="reg-pass-err">Minimum 8 characters.</div>
          </div>
          <div><label class="ov-label">Confirm Password</label><input class="ov-input" type="password" id="reg-pass2" placeholder="Re-enter password"/><div class="ov-hint" id="reg-pass2-err">Passwords do not match.</div></div>
          <label class="ov-check"><input type="checkbox" id="reg-agree"/><span class="ov-check-box"><span class="ov-check-mark"></span></span><span class="ov-check-text">I agree to the <a href="assets/docs/member-handbook.html" target="_blank">Terms &amp; Code of Conduct</a></span></label>
          <div class="ov-hint" id="reg-agree-err">You must agree to continue.</div>
          <button class="ov-submit" id="reg-submit">Create Account</button>
          <div class="ov-divider">or</div>
          <p class="ov-alt">Already a member? <a href="#" data-switch="signin">Sign in</a></p>
        </div>
        <div class="ov-success" id="ov-success">
          <div class="ov-success-icon">✓</div>
          <div class="ov-success-title" id="ov-succ-title">WELCOME BACK</div>
          <div class="ov-success-sub" id="ov-succ-sub">Taking you to your dashboard…</div>
          <a href="dashboard.html" class="btn-gold" style="font-size:11px;padding:12px 32px;letter-spacing:2px;margin-top:8px;">Go to Dashboard →</a>
        </div>
      </div>
    </div>

    <div class="toast" id="globalToast"></div>
    <button class="scroll-top" id="scrollTop" aria-label="Back to top">
      <svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>
    </button>
  `);

  /* ── Particles ── */
  if (showParticles) {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;inset:0;z-index:0;pointer-events:none;opacity:0.35';
    document.body.insertBefore(canvas, document.body.firstChild);
    const ctx = canvas.getContext('2d');
    let W, H;
    const pts = Array.from({length:55}, () => ({
      x:Math.random()*1920, y:Math.random()*1080,
      r:Math.random()*1.4+0.3,
      vx:(Math.random()-0.5)*0.25, vy:(Math.random()-0.5)*0.25,
      a:Math.random()*0.5+0.1
    }));
    function resizeCanvas() { W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    (function draw() {
      ctx.clearRect(0,0,W,H);
      pts.forEach(p => {
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<0)p.x=W; if(p.x>W)p.x=0; if(p.y<0)p.y=H; if(p.y>H)p.y=0;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle=`rgba(252,194,0,${p.a*0.45})`; ctx.fill();
      });
      requestAnimationFrame(draw);
    })();
  }

  /* ── Navbar scroll + active ── */
  const nav = document.getElementById('navbar');
  if (nav) {
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50));
    nav.querySelectorAll('.nav-links a').forEach(a => {
      if (a.getAttribute('href') === currentPage) a.classList.add('active');
    });
  }

  /* ── Account / Join state ── */
  function initNavState() {
    const session = AUTH.getSession();
    const navJoin = document.querySelector('.nav-join');
    if (!navJoin) return;

    if (session) {
      // Logged in — show account dropdown
      const initials = session.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
      const firstName = session.name.split(' ')[0];
      navJoin.insertAdjacentHTML('afterend', `
        <div class="nav-account" id="navAccount" style="display:flex;">
          <button class="nav-account-btn" id="navAccountBtn">
            <div class="nav-account-avatar">${initials}</div>
            <span class="nav-account-name">${firstName}</span>
            <span class="nav-account-arrow">▾</span>
          </button>
          <div class="nav-account-dropdown">
            <a href="dashboard.html">◈ &nbsp;Dashboard</a>
            <a href="events.html">◷ &nbsp;My Schedule</a>
            ${session.isAdmin ? '<a href="adminevents.html">⚙ &nbsp;Admin Panel</a>' : ''}
            <a href="#" id="navSignOut" class="danger">Sign Out</a>
          </div>
        </div>`);
      navJoin.style.display = 'none';
      const acc = document.getElementById('navAccount');
      document.getElementById('navAccountBtn').addEventListener('click', e => { e.stopPropagation(); acc.classList.toggle('open'); });
      document.addEventListener('click', () => acc.classList.remove('open'));
      document.getElementById('navSignOut').addEventListener('click', e => { e.preventDefault(); AUTH.clearSession(); location.reload(); });
    } else {
      // Not logged in — Join dropdown
      navJoin.insertAdjacentHTML('afterend', `
        <div class="nav-join-drop" id="navJoinDrop" style="display:none;position:absolute;top:calc(100% + 8px);right:0;background:#0d0d0d;border:1px solid var(--line);border-top:2px solid var(--gold);min-width:160px;z-index:300;">
          <a href="events.html" style="display:block;padding:13px 20px;font-family:var(--font-cond);font-size:12px;letter-spacing:2px;text-transform:uppercase;color:var(--gray);text-decoration:none;border-bottom:1px solid var(--line);transition:color 0.2s;" onmouseover="this.style.color='var(--white)'" onmouseout="this.style.color='var(--gray)'">◷ &nbsp;Join Event</a>
          <a href="#" class="open-login" data-tab="register" style="display:block;padding:13px 20px;font-family:var(--font-cond);font-size:12px;letter-spacing:2px;text-transform:uppercase;color:var(--gray);text-decoration:none;border-bottom:1px solid var(--line);transition:color 0.2s;" onmouseover="this.style.color='var(--white)'" onmouseout="this.style.color='var(--gray)'">◻ &nbsp;Sign Up</a>
          <a href="#" class="open-login" data-tab="signin" style="display:block;padding:13px 20px;font-family:var(--font-cond);font-size:12px;letter-spacing:2px;text-transform:uppercase;color:var(--gray);text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='var(--white)'" onmouseout="this.style.color='var(--gray)'">→ &nbsp;Log In</a>
        </div>`);
      // Wrap Join + dropdown in relative container
      const wrapper = document.createElement('div');
      wrapper.style.cssText = 'position:relative;flex-shrink:0;';
      navJoin.parentNode.insertBefore(wrapper, navJoin);
      wrapper.appendChild(navJoin);
      const drop = document.getElementById('navJoinDrop');
      wrapper.appendChild(drop);
      navJoin.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); const v = drop.style.display === 'none' ? 'block' : 'none'; drop.style.display = v; });
      document.addEventListener('click', () => { drop.style.display = 'none'; });
    }
  }
  initNavState();

  /* ── Window resize → reload to reset layout ── */
  let lastW = window.innerWidth;
  window.addEventListener('resize', () => {
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav && mobileNav.classList.contains('open')) mobileNav.classList.remove('open');
    if (Math.abs(window.innerWidth - lastW) > 200) { lastW = window.innerWidth; location.reload(); }
    else lastW = window.innerWidth;
  });

  /* ── Mobile nav ── */
  const hamburger = document.getElementById('navHamburger') || document.querySelector('.nav-hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileNavClose');

  function openMobileNav() { mobileNav.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeMobileNav() { mobileNav.classList.remove('open'); document.body.style.overflow = ''; }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.contains('open') ? closeMobileNav() : openMobileNav());
    mobileClose.addEventListener('click', closeMobileNav);
    mobileNav.querySelectorAll('.mobile-nav-links a').forEach(a => a.addEventListener('click', closeMobileNav));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMobileNav(); closeOverlay(); } });
  }

  /* ── Scroll reveal ── */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('visible');revObs.unobserve(e.target);} });
  }, { threshold: 0.07 });
  document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

  /* ── Scroll to top ── */
  const stBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => stBtn && stBtn.classList.toggle('visible', window.scrollY > 400));
  if (stBtn) stBtn.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

  /* ── Toast ── */
  window.showToast = function(msg, dur=2800) {
    const t = document.getElementById('globalToast');
    t.textContent = msg; t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), dur);
  };

  /* ── LOGIN OVERLAY ── */
  const overlay = document.getElementById('loginOverlay');
  const loginTabs = document.querySelectorAll('.login-tab');
  const success = document.getElementById('ov-success');

  function openOverlay(tab='signin') {
    overlay.classList.add('open'); document.body.style.overflow='hidden'; switchTab(tab);
  }
  function closeOverlay() {
    overlay.classList.remove('open'); document.body.style.overflow='';
  }
  function switchTab(name) {
    loginTabs.forEach(t => t.classList.toggle('active', t.dataset.tab===name));
    document.getElementById('panel-signin').classList.toggle('active', name==='signin');
    document.getElementById('panel-register').classList.toggle('active', name==='register');
    success.classList.remove('show');
    document.getElementById('loginTabs').style.display='';
  }

  document.querySelectorAll('.open-login').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); openOverlay(el.dataset.tab||'signin'); });
  });
  document.getElementById('loginClose').addEventListener('click', closeOverlay);
  overlay.addEventListener('click', e => { if(e.target===overlay) closeOverlay(); });

  loginTabs.forEach(t => t.addEventListener('click', () => switchTab(t.dataset.tab)));
  document.querySelectorAll('[data-switch]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); switchTab(a.dataset.switch); }));

  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function setErr(inpId, errId, show) {
    const i=document.getElementById(inpId), e=document.getElementById(errId);
    if(i) i.classList.toggle('error', show);
    if(e) e.classList.toggle('show', show);
    return !show;
  }

  /* ── Sign In ── */
  document.getElementById('si-submit').addEventListener('click', () => {
    const email = document.getElementById('si-email').value.trim();
    const pass  = document.getElementById('si-pass').value;
    const accErr = document.getElementById('si-account-err');
    accErr.style.display='none';
    document.getElementById('si-pass-err').classList.remove('show');
    document.getElementById('si-pass').classList.remove('error');
    if(!setErr('si-email','si-email-err',!isEmail(email))) return;
    const res = AUTH.login(email, pass);
    if(res.error === 'noaccount') { accErr.style.display='block'; return; }
    if(res.error === 'wrongpass') { setErr('si-pass','si-pass-err',true); return; }
    AUTH.setSession(res);
    document.getElementById('loginTabs').style.display='none';
    document.getElementById('panel-signin').classList.remove('active');
    document.getElementById('ov-succ-title').textContent='WELCOME BACK';
    document.getElementById('ov-succ-sub').textContent='Taking you to your dashboard…';
    success.classList.add('show');
    setTimeout(()=>{ window.location.href='dashboard.html'; },1800);
  });

  /* ── Password strength ── */
  document.getElementById('reg-pass').addEventListener('input', function() {
    const v=this.value; let s=0;
    if(v.length>=8)s++; if(/[A-Z]/.test(v))s++; if(/[0-9]/.test(v))s++; if(/[^A-Za-z0-9]/.test(v))s++;
    const c=['','#e74c3c','#e67e22','#f1c40f','#27ae60'];
    const l=['—','Weak','Fair','Good','Strong'];
    [1,2,3,4].forEach(i=>{ const sg=document.getElementById('ss'+i); if(sg)sg.style.background=i<=s?c[s]:'var(--line)'; });
    const st=document.getElementById('st-text'); if(st){st.textContent=l[s];st.style.color=c[s]||'var(--gray)';}
  });

  /* ── Register ── */
  document.getElementById('reg-submit').addEventListener('click', () => {
    const fn=document.getElementById('reg-fn').value.trim();
    const ln=document.getElementById('reg-ln').value.trim();
    const email=document.getElementById('reg-email').value.trim();
    const pass=document.getElementById('reg-pass').value;
    const pass2=document.getElementById('reg-pass2').value;
    const agreed=document.getElementById('reg-agree').checked;
    const v1=setErr('reg-fn','reg-fn-err',fn.length<1);
    const v2=setErr('reg-ln','reg-ln-err',ln.length<1);
    const v3=setErr('reg-email','reg-email-err',!isEmail(email));
    const v4=setErr('reg-pass','reg-pass-err',pass.length<8);
    const v5=setErr('reg-pass2','reg-pass2-err',pass!==pass2);
    const agEl=document.getElementById('reg-agree-err');
    if(!agreed)agEl.classList.add('show'); else agEl.classList.remove('show');
    if(!v1||!v2||!v3||!v4||!v5||!agreed) return;
    const res = AUTH.register(email, pass, fn+' '+ln);
    if(res.error==='exists') { setErr('reg-email','reg-email-err',true); document.getElementById('reg-email-err').textContent='An account with this email already exists.'; return; }
    AUTH.setSession({name:fn+' '+ln, email:email, isAdmin:false});
    document.getElementById('loginTabs').style.display='none';
    document.getElementById('panel-register').classList.remove('active');
    document.getElementById('ov-succ-title').textContent='WELCOME, '+fn.toUpperCase();
    document.getElementById('ov-succ-sub').textContent='Your Boundless FC account is ready.';
    success.classList.add('show');
    setTimeout(()=>{ window.location.href='dashboard.html'; },1800);
  });

  /* ── Expose AUTH for dashboard ── */
  window.BFC_AUTH = AUTH;

})();
