  // VN Mess's loading screen in place of Facebook's, in Messenger's colours
  // (set by VN Mess before this script), until the chat list is up. Login and
  // other pages show at once.
  let pinnedSplashReady = () => true;
  if (!window.opener && window.__imessengerSplashLogo && /^\/messages(\/|$)/.test(location.pathname)) {
    const dark = window.__imessengerDark ?? matchMedia('(prefers-color-scheme: dark)').matches;
    const splashStyle = document.createElement('style');
    splashStyle.textContent = `
      #imessenger-splash {
        position: fixed;
        inset: 0;
        /* Below only the window's drag strip. */
        z-index: 2147483646;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 16px;
        background: ${dark ? '#1c1c1d' : '#ffffff'};
        color: ${dark ? '#e4e6eb' : '#050505'};
        font: 600 22px/1 -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
        letter-spacing: -0.01em;
        transition: opacity 0.3s ease;
      }
      #imessenger-splash.done { opacity: 0; pointer-events: none; }
      #imessenger-splash img { width: 112px; height: 112px; animation: imessenger-breathe 1.8s ease-in-out infinite; }
      #imessenger-splash i {
        position: relative;
        width: 120px;
        height: 3px;
        margin-top: 6px;
        border-radius: 2px;
        overflow: hidden;
        background: ${dark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)'};
      }
      #imessenger-splash i::after {
        content: '';
        position: absolute;
        inset: 0;
        width: 40%;
        border-radius: 2px;
        background: #ff6a13;
        animation: imessenger-slide 1.1s ease-in-out infinite;
      }
      @keyframes imessenger-breathe { 50% { transform: scale(0.95); } }
      @keyframes imessenger-slide { from { transform: translateX(-100%); } to { transform: translateX(250%); } }
    `;
    const splash = document.createElement('div');
    splash.id = 'imessenger-splash';
    splash.innerHTML = `<img alt="" src="${window.__imessengerSplashLogo}"><span></span><i></i>`;
    splash.querySelector('span').textContent = window.__imessengerSplashName || 'VN Mess';
    withRoot((root) => root.append(splashStyle, splash));
    const shownAt = Date.now();
    let firstRowAt = 0;
    const waitForChats = setInterval(() => {
      const hasRow = Boolean(document.querySelector('[role="grid"] [role="row"]'));
      if (hasRow && !firstRowAt) firstRowAt = Date.now();
      const ready =
        (hasRow && (pinnedSplashReady() || Date.now() - firstRowAt >= 1500)) ||
        document.querySelector('input[name="email"], input[name="pass"]') ||
        !/^\/messages(\/|$)/.test(location.pathname) ||
        Date.now() - shownAt > 20000;
      if (!ready) return;
      clearInterval(waitForChats);
      splash.classList.add('done');
      setTimeout(() => (splash.remove(), splashStyle.remove()), 400);
    }, 100);
  }

