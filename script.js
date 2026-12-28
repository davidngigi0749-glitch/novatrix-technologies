const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const inquiryForm = document.getElementById('inquiryForm');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!inquiryForm.reportValidity()) return;

    const status = document.getElementById('formStatus');
    const submitButton = document.getElementById('submitInquiry');
    const cfg = window.NOVATRIX_SUPABASE;
    if (!cfg?.url || !cfg?.publishableKey) {
      if (status) status.textContent = 'The inquiry service is not configured yet. Please contact us by WhatsApp or email.';
      return;
    }

    const values = new FormData(inquiryForm);
    const payload = {
      name: String(values.get('name') || '').trim(),
      email: String(values.get('email') || '').trim(),
      phone: String(values.get('phone') || '').trim(),
      service: String(values.get('service') || '').trim(),
      message: String(values.get('message') || '').trim(),
      website: String(values.get('website') || '').trim()
    };

    if (submitButton) { submitButton.disabled = true; submitButton.textContent = 'Sending…'; }
    if (status) status.textContent = 'Sending your inquiry securely…';

    try {
      const response = await fetch(`${cfg.url}/functions/v1/submit-inquiry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': cfg.publishableKey
        },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) {
        throw new Error(result.error || `Submission failed (${response.status}).`);
      }
      inquiryForm.reset();
      if (status) status.textContent = 'Thank you! Your inquiry has been received. Novatrix will get back to you soon.';
    } catch (error) {
      console.error('Novatrix inquiry submission:', error);
      if (status) status.textContent = 'We could not submit your inquiry just now. Please contact us using the WhatsApp or email buttons.';
    } finally {
      if (submitButton) { submitButton.disabled = false; submitButton.innerHTML = 'Send inquiry <span>→</span>'; }
    }
  });
}
