const inquiry = document.querySelector('#inquiry');
inquiry.hidden = false;
inquiry.addEventListener('submit', event => {
  event.preventDefault();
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
