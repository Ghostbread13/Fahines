(function () {
  const SUPABASE_URL = 'https://jujaxqllxfeifrcfepek.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_fvzcS10l3cZqTSARnWbWSg_2S4JDXbt';
  const AUTH_KEY = 'fahines_admin_unlocked_v1';

  const guardClient =
    window.supabaseClient ||
    (window.supabase && window.supabase.createClient
      ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
      : null);

  if (guardClient && !window.supabaseClient) {
    window.supabaseClient = guardClient;
  }

  function isUnlocked() {
    return sessionStorage.getItem(AUTH_KEY) === '1';
  }

  function setUnlocked(val) {
    if (val) {
      sessionStorage.setItem(AUTH_KEY, '1');
    } else {
      sessionStorage.removeItem(AUTH_KEY);
    }
  }

  function injectStyles() {
    if (document.getElementById('fahinesGuardStyle')) return;
    const style = document.createElement('style');
    style.id = 'fahinesGuardStyle';
    style.textContent = `
      #fahinesLockOverlay {
        position: fixed;
        inset: 0;
        background: rgba(51, 34, 40, 0.72);
        backdrop-filter: blur(4px);
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        font-family: 'Cairo', sans-serif;
      }
      #fahinesLockBox {
        width: 100%;
        max-width: 380px;
        background: #ffffff;
        border: 2.5px solid #f3b5cb;
        border-radius: 24px;
        padding: 24px 20px;
        text-align: center;
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.25);
        color: #332228;
      }
      #fahinesLockTitle {
        font-size: 18px;
        font-weight: 800;
        color: #c9587e;
        margin-bottom: 6px;
      }
      #fahinesLockSub {
        font-size: 13px;
        color: #7a5c66;
        margin-bottom: 14px;
      }
      #fahinesLockInput {
        width: 100%;
        background: #fde8ef;
        border: 1.5px solid #f3b5cb;
        border-radius: 14px;
        padding: 10px 14px;
        font-family: 'Cairo', sans-serif;
        font-size: 14px;
        text-align: center;
        outline: none;
        margin-bottom: 10px;
        color: #332228;
      }
      #fahinesLockInput:focus {
        background: #ffffff;
        border-color: #e57a9e;
      }
      #fahinesLockBtn {
        width: 100%;
        background: #e57a9e;
        color: #ffffff;
        border: none;
        border-radius: 50px;
        padding: 10px 16px;
        font-family: 'Cairo', sans-serif;
        font-size: 14.5px;
        font-weight: 800;
        cursor: pointer;
      }
      #fahinesLockBtn:hover:not(:disabled) {
        background: #c9587e;
      }
      #fahinesLockBtn:disabled {
        opacity: 0.65;
        cursor: not-allowed;
      }
      #fahinesLockError {
        min-height: 20px;
        margin-top: 8px;
        font-size: 12.5px;
        font-weight: 700;
        color: #c92a2a;
      }
    `;
    document.head.appendChild(style);
  }

  function showLockModal(onSuccess) {
    injectStyles();
    if (document.getElementById('fahinesLockOverlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'fahinesLockOverlay';
    overlay.innerHTML = `
      <div id="fahinesLockBox">
        <div id="fahinesLockTitle">🔒 دخول الإدارة — FAHINES DESIGN</div>
        <div id="fahinesLockSub">أدخل كلمة المرور للوصول إلى لوحة التحكم</div>
        <form id="fahinesLockForm">
          <input
            type="password"
            id="fahinesLockInput"
            placeholder="كلمة المرور..."
            autocomplete="current-password"
            required
          />
          <button type="submit" id="fahinesLockBtn">دخول</button>
          <div id="fahinesLockError"></div>
        </form>
      </div>
    `;

    document.body.appendChild(overlay);

    const form = document.getElementById('fahinesLockForm');
    const input = document.getElementById('fahinesLockInput');
    const btn = document.getElementById('fahinesLockBtn');
    const errEl = document.getElementById('fahinesLockError');

    setTimeout(() => input.focus(), 50);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pw = input.value.trim();
      if (!pw) return;

      if (!guardClient) {
        errEl.textContent = 'تعذر الاتصال بقاعدة البيانات.';
        return;
      }

      btn.disabled = true;
      btn.textContent = 'جاري التحقق...';
      errEl.textContent = '';

      try {
        const { data, error } = await guardClient.rpc('verify_admin_password', {
          input_password: pw
        });

        btn.disabled = false;
        btn.textContent = 'دخول';

        if (error) {
          errEl.textContent = `خطأ في التحقق: ${error.message}`;
          return;
        }

        if (data === true) {
          setUnlocked(true);
          overlay.remove();
          if (typeof onSuccess === 'function') onSuccess();
        } else {
          errEl.textContent = 'كلمة المرور غير صحيحة.';
          input.select();
        }
      } catch (_) {
        btn.disabled = false;
        btn.textContent = 'دخول';
        errEl.textContent = 'تعذر التحقق من الاتصال.';
      }
    });
  }

  window.lockAdminPanel = function () {
    setUnlocked(false);
    showLockModal();
  };

  window.ensureAdminAccess = function (callback) {
    if (isUnlocked()) {
      if (typeof callback === 'function') callback();
      return;
    }
    showLockModal(callback);
  };

  document.addEventListener('DOMContentLoaded', () => {
    if (!isUnlocked()) {
      showLockModal();
    }
  });
})();
