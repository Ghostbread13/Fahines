const SUPABASE_URL = 'https://jujaxqllxfeifrcfepek.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_fvzcS10l3cZqTSARnWbWSg_2S4JDXbt';
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function escapeHtml(text) {
  if (text === null || text === undefined) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function selectCategory(prefix, btnEl) {
  const productInput = document.getElementById('productName');
  document.querySelectorAll('.quick-tag-btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');

  const cleanedVal = productInput.value.trim().replace(/^(مناسبات - |هدايا - |مطبوعات - )/, '');
  productInput.value = prefix + cleanedVal;
  productInput.focus();
}

function resetConfirmation() {
  const form = document.getElementById('orderForm');
  const card = document.getElementById('confirmationCard');
  form.style.display = 'block';
  form.reset();
  card.style.display = 'none';
  card.innerHTML = '';
  document.querySelectorAll('.quick-tag-btn').forEach(b => b.classList.remove('active'));
}

async function submitOrderToSupabase(event) {
  event.preventDefault();

  const btn = document.getElementById('submitBtn');
  const form = document.getElementById('orderForm');
  const card = document.getElementById('confirmationCard');

  const qtyValue = parseInt(document.getElementById('quantity').value, 10);
  const orderData = {
    customer_name: document.getElementById('customerName').value.trim(),
    customer_phone: document.getElementById('customerPhone').value.trim(),
    product_name: document.getElementById('productName').value.trim(),
    quantity: Number.isFinite(qtyValue) && qtyValue > 0 ? qtyValue : 1,
    notes: document.getElementById('notes').value.trim() || null,
    wilaya: document.getElementById('wilaya').value.trim(),
    commune: document.getElementById('commune').value.trim()
  };

  btn.disabled = true;
  btn.textContent = 'جاري إرسال الطلب...';
  card.style.display = 'none';
  card.innerHTML = '';

  const { error } = await supabaseClient
    .from('orders')
    .insert([orderData]);

  btn.disabled = false;
  btn.textContent = 'إرسال الطلب 💌';

  if (error) {
    card.className = 'confirmation-box error-box';
    card.style.display = 'block';
    card.textContent = `حدث خطأ أثناء حفظ الطلب: ${error.message}`;
    return;
  }

  form.style.display = 'none';
  card.className = 'confirmation-box success-box';
  card.style.display = 'block';
  card.innerHTML = `
    <div class="confirm-title">تم تسجيل طلبك بنجاح! شكراً لاختياركم Fahines ♡</div>
    <div class="confirm-line"><strong>الاسم:</strong> ${escapeHtml(orderData.customer_name)}</div>
    <div class="confirm-line"><strong>المنتج:</strong> ${escapeHtml(orderData.product_name)} — <strong>الكمية:</strong> ${escapeHtml(orderData.quantity)}</div>
    <div class="confirm-line"><strong>العنوان:</strong> ${escapeHtml(orderData.wilaya)} / ${escapeHtml(orderData.commune)}</div>
    <button type="button" class="new-order-btn" onclick="resetConfirmation()">+ إرسال طلب آخر</button>
  `;
}
const SUPABASE_URL = 'https://jujaxqllxfeifrcfepek.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_fvzcS10l3cZqTSARnWbWSg_2S4JDXbt';
const supabaseClient = window.supabaseClient || window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function escapeHtml(text) {
  if (text === null || text === undefined) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function selectCategory(prefix, btnEl) {
  const productInput = document.getElementById('productName');
  document.querySelectorAll('.quick-tag-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  const cleanedVal = productInput.value.trim().replace(/^(مناسبات - |هدايا - |مطبوعات - )/, '');
  productInput.value = prefix + cleanedVal;
  productInput.focus();
}

function resetConfirmation() {
  const form = document.getElementById('orderForm');
  const card = document.getElementById('confirmationCard');
  form.style.display = 'block';
  form.reset();
  card.className = 'confirmation-box';
  card.style.display = 'none';
  card.innerHTML = '';
  delete card.dataset.enhanced;
  document.querySelectorAll('.quick-tag-btn').forEach(b => b.classList.remove('active'));
}

async function submitOrderToSupabase(event) {
  event.preventDefault();

  const btn = document.getElementById('submitBtn');
  const form = document.getElementById('orderForm');
  const card = document.getElementById('confirmationCard');

  const qtyValue = parseInt(document.getElementById('quantity').value, 10);
  const orderData = {
    customer_name: document.getElementById('customerName').value.trim(),
    customer_phone: document.getElementById('customerPhone').value.trim(),
    product_name: document.getElementById('productName').value.trim(),
    quantity: Number.isFinite(qtyValue) && qtyValue > 0 ? qtyValue : 1,
    notes: document.getElementById('notes').value.trim() || null,
    wilaya: document.getElementById('wilaya').value.trim(),
    commune: document.getElementById('commune').value.trim(),
    status: 'جديد'
  };

  btn.disabled = true;
  btn.textContent = 'جاري إرسال الطلب...';
  delete card.dataset.enhanced;
  card.style.display = 'none';
  card.innerHTML = '';

  const { error } = await supabaseClient
    .from('orders')
    .insert([orderData]);

  btn.disabled = false;
  btn.textContent = 'إرسال الطلب 💌';

  if (error) {
    card.className = 'confirmation-box error-box';
    card.style.display = 'block';
    card.textContent = `حدث خطأ أثناء حفظ الطلب: ${error.message}`;
    return;
  }

  form.style.display = 'none';
  card.className = 'confirmation-box success-box';
  card.style.display = 'block';
  card.innerHTML = `
    <div class="confirm-title">تم تسجيل طلبك بنجاح! شكراً لاختياركم Fahines ♡</div>
    <div class="confirm-line"><strong>الاسم:</strong> ${escapeHtml(orderData.customer_name)}</div>
    <div class="confirm-line"><strong>المنتج:</strong> ${escapeHtml(orderData.product_name)} — <strong>الكمية:</strong> ${escapeHtml(orderData.quantity)}</div>
    <div class="confirm-line"><strong>العنوان:</strong> ${escapeHtml(orderData.wilaya)} / ${escapeHtml(orderData.commune)}</div>
    <button type="button" class="new-order-btn" onclick="resetConfirmation()">+ إرسال طلب آخر</button>
  `;
}
