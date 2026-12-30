(() => {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');
  if (!form || !status) return;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const button = form.querySelector('button[type="submit"]');
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      message: String(data.get('message') || '').trim(),
      website: String(data.get('website') || '').trim()
    };
    button.disabled = true;
    status.dataset.state = '';
    status.textContent = 'Sending your messageâ€¦';
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', credentials: 'same-origin', cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Your message could not be sent. Please try again.');
      status.dataset.state = 'success';
      status.textContent = result.message || 'Thanks. Your message has been sent to Accurix Support.';
      form.reset();
    } catch (error) {
      status.dataset.state = 'error';
      status.textContent = error instanceof Error ? error.message : 'Your message could not be sent right now. Please email support@accurix.in.';
    } finally {
      button.disabled = false;
    }
  });
})();

(() => {
  const dialog = document.getElementById('callback-dialog');
  const form = document.getElementById('callback-form');
  const status = document.getElementById('callback-status');
  if (!dialog || !form || !status) return;
  document.querySelectorAll('[data-open-callback]').forEach(button => {
    button.addEventListener('click', () => { if (!dialog.open) dialog.showModal(); });
  });
  document.getElementById('callback-close').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const phone = String(data.get('phone') || '').trim();
    const digits = phone.replace(/\D/g, '');
    if (!/^[+0-9 ()-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
      status.dataset.state = 'error';
      status.textContent = 'Please enter a valid phone number.';
      return;
    }
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    status.dataset.state = '';
    status.textContent = 'Sending your request…';
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', credentials: 'same-origin', cache: 'no-store',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: String(data.get('name') || '').trim(),
          email: String(data.get('email') || '').trim(),
          message: 'Callback request. Phone: ' + phone,
          website: String(data.get('website') || '').trim()
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Request could not be sent.');
      status.dataset.state = 'success';
      status.textContent = 'Your callback request has been sent.';
      form.reset();
    } catch (error) {
      status.dataset.state = 'error';
      status.textContent = error.message || 'Request could not be sent. Please try again.';
    } finally { button.disabled = false; }
  });
})();
