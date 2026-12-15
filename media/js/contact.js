const inquiry = document.querySelector('#inquiry');
const endpoint = inquiry.dataset.endpoint;
const feedback = inquiry.querySelector('[role="status"]');
const submit = inquiry.querySelector('button');

if (endpoint) {
  const fields = inquiry.querySelector('#reply-fields');
  fields.hidden = false;
  fields.querySelectorAll('input').forEach(input => { input.disabled = false; });
  inquiry.querySelector('#privacy').hidden = false;
  inquiry.querySelector('#draft-note').hidden = true;
  submit.textContent = 'Send message · 发送留言';
}

async function sendMessage() {
  if (submit.disabled) return;
  submit.disabled = true;
  feedback.textContent = 'Sending… 正在发送…';
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(inquiry),
      signal: AbortSignal.timeout(30000)
    });
    if (!response.ok) throw new Error('Submission failed');
    inquiry.reset();
    feedback.textContent = 'Thank you. Your message was submitted. 感谢您的留言，提交成功。';
  } catch {
    feedback.textContent = 'Submission unconfirmed. Please retry or email songchunlin@scu.edu.cn. 未确认提交成功，请重试或直接发送邮件。';
  } finally {
    submit.disabled = false;
  }
}

inquiry.hidden = false;
inquiry.addEventListener('submit', event => {
  event.preventDefault();
  if (endpoint) return sendMessage();
  const subject = document.querySelector('#topic').value.trim();
  const message = document.querySelector('#message').value.trim();
  const sender = document.querySelector('#sender').value.trim();
  const recipient = document.querySelector('main a[href^="mailto:"]').href;
  const draft = recipient + '?subject=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(message + '\r\n\r\n' + sender);
  const status = inquiry.querySelector('[role="status"]');
  if (draft.length > 1900) {
    status.textContent = 'For longer messages, copy your text into an email. 长留言请复制到邮箱中发送。';
    return;
  }
  status.textContent = 'If no draft opens, copy your message into an email. 若未打开草稿，请复制留言到邮箱中发送。';
  window.location.href = draft;
});
