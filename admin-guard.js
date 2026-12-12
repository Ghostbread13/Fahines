(function () {
  // غيّر رمز الدخول إلى الرمز الخاص بك
  const ADMIN_PASSCODE = 'FAHINES-2026';
  const SESSION_KEY = 'fahines_admin_unlocked_v1';

  function isUnlocked() {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function setUnlocked(val) {
    try {
      if (val) {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } else {
        window.sessionStorage.removeItem(SESSION_KEY);
      }
    } catch (_) {}
  }

  function lockPage() {
    setUnlocked(false);
    window.location.reload();
  }

  window.fahinesLockAdmin = lockPage;

  if (isUnlocked()) {
    return;
  }

  const hideStyle = document.createElement('style');
  hideStyle.id = 'fahines-guard-hide';
  hideStyle.textContent = `
    body > main.container {
      filter: blur(8px);
      pointer-events: none;
      user-select: none;
    }
    #fahinesLockOverlay {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(51, 34, 40, 0.55);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: clamp(12px, 3vw, 24px);
      overflow-y: auto;
      font-family: 'Cairo', sans-serif;
    }
    #fahinesLockCard {
      width: 100%;
      max-width: min(420px, 94vw);
      max-height: 92dvh;
      overflow-y: auto;
      background: #ffffff;
      border: 2.5px solid #f3b5cb;
      border-radius: clamp(20px, 3vw, 28px);
      padding: clamp(18px, 3.5vw, 24px) clamp(14px, 3vw, 20px);
      text-align: center;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.22);
      color: #332228;
    }
    #fahinesLockCard h2 {
      font-size: clamp(16px, 2.4vw, 19px);
      font-weight: 800;
      color: #c9587e;
      margin-bottom: 6px;
    }
    #fahinesLockCard p {
      font-size: clamp(12.5px, 1.8vw, 13.5px);
      color: #7a5c66;
      margin-bottom: 14px;
      line-height: 1.5;
    }
    #fahinesPassInput {
      width: 100%;
      background: #fde8ef;
      border: 1.5px solid #f3b5cb;
      border-radius: 16px;
      padding: clamp(9px, 1.5vw, 11px) 14px;
      font-family: 'Cairo', sans-serif;
      font-size: clamp(13.5px, 2vw, 14.5px);
      color: #332228;
      outline: none;
      text-align: center;
      margin-bottom: 10px;
    }
    #fahinesPassInput:focus {
      background: #ffffff;
      border-color: #e57a9e;
    }
    #fahinesUnlockBtn {
      width: 100%;
      background: #e57a9e;
      color: #ffffff;
      border: none;
      border-radius: 50px;
      padding: clamp(9px, 1.5vw, 11px) 16px;
      font-family: 'Cairo', sans-serif;
      font-size: clamp(13.5px, 2vw, 14.5px);
      font-weight: 800;
      cursor: pointer;
    }
    #fahinesUnlockBtn:hover {
      background: #c9587e;
    }
    #fahinesPassErr {
      display: none;
      margin-top: 10px;
      font-size: 12.5px;
      font-weight: 700;
      color: #a61e4d;
      background: #ffe5ea;
      border: 1px solid #d6336c;
      border-radius: 12px;
      padding: 6px 10px;
    }
  `;
  document.head.appendChild(hideStyle);

  document.addEventListener('DOMContentLoaded', () => {
    if (isUnlocked()) return;

    const overlay = document.createElement('div');
    overlay.id = 'fahinesLockOverlay';
    overlay.innerHTML = `
      <form id="fahinesLockCard">
        <h2>🔒 دخول الإدارة والطلبيات</h2>
        <p>أدخل رمز المرور للوصول إلى لوحة FAHINES DESIGN</p>
        <input type="password" id="fahinesPassInput" placeholder="رمز المرور" autocomplete="current-password" required />
        <button type="submit" id="fahinesUnlockBtn">فتح اللوحة</button>
        <div id="fahinesPassErr">رمز المرور غير صحيح، حاول مرة أخرى.</div>
      </form>
    `;
    document.body.appendChild(overlay);

    const input = document.getElementById('fahinesPassInput');
    const errBox = document.getElementById('fahinesPassErr');
    const form = document.getElementById('fahinesLockCard');

    setTimeout(() => input && input.focus(), 50);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (input.value === ADMIN_PASSCODE) {
        setUnlocked(true);
        overlay.remove();
        const styleEl = document.getElementById('fahines-guard-hide');
        if (styleEl) styleEl.remove();
      } else {
        errBox.style.display = 'block';
        input.value = '';
        input.focus();
      }
    });
  });
})();
