// Order form: composes an email to Saran (no backend, nothing stored). Also carries ?p= / ?s= from Stripe's redirect.
(function () {
  const f = document.getElementById('f'); if (!f) return;
  const q = new URLSearchParams(location.search), th = document.documentElement.lang === 'th';
  const PK = { th4900: 'Starter ฿4,900', th9900: 'Pro ฿9,900', us199: 'Starter $199', us399: 'Pro $399' };
  if (q.get('s')) f.paid.value = q.get('s') + ' (' + (PK[q.get('p')] || q.get('p') || '') + ')';
  if (q.get('p') && PK[q.get('p')]) { for (const o of f.pk.options) if (o.value.indexOf(PK[q.get('p')].split(' ')[1]) >= 0) f.pk.value = o.value; }
  if (q.get('n')) f.product.value = q.get('n').slice(0, 60);
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (k) => (f[k] && f[k].value || '').trim();
    const L = th
      ? ['ชื่อ: ' + v('name'), 'บริษัท / สินค้า: ' + v('product'), 'เว็บไซต์: ' + v('site'), 'คลิปต้องอธิบายเรื่อง: ' + v('what'), 'ภาษาเสียงบรรยาย: ' + v('lang'), 'แพ็กเกจ: ' + v('pk'), v('paid') ? 'รหัสชำระเงิน Stripe: ' + v('paid') : '']
      : ['Name: ' + v('name'), 'Company / product: ' + v('product'), 'Website: ' + v('site'), 'The clip must make clear: ' + v('what'), 'Voice-over language(s): ' + v('lang'), 'Package: ' + v('pk'), v('paid') ? 'Stripe payment: ' + v('paid') : ''];
    const sub = (th ? 'บรีฟคลิปอธิบายสินค้า: ' : 'Explainer brief: ') + v('product');
    location.href = 'mailto:saran.pol@gmail.com?subject=' + encodeURIComponent(sub) + '&body=' + encodeURIComponent(L.filter(Boolean).join('\n'));
  });
})();
