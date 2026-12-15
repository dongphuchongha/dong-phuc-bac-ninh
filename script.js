const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Hotline and Zalo contact configured for Đồng Phục Bắc Ninh.
const ZALO_URL = 'https://zalo.me/0374582863';

document.getElementById('quoteForm').addEventListener('submit', function (event) {
  event.preventDefault();
  const data = new FormData(this);
  const name = (data.get('name') || '').trim();
  const phone = (data.get('phone') || '').trim();
  if (!name || !phone) return;

  const message = [
    'YÊU CẦU TƯ VẤN MAY ĐỒNG PHỤC',
    `Họ tên: ${name}`,
    `Số điện thoại: ${phone}`,
    `Số lượng: ${data.get('quantity') || 'Chưa cung cấp'}`,
    `Loại đồng phục: ${data.get('product')}`,
    `Nội dung: ${data.get('message') || 'Không có'}`
  ].join('\n');

  const feedback = document.getElementById('formFeedback');
  feedback.textContent = 'Đang chuẩn bị nội dung yêu cầu. Nếu chưa tự sao chép, bạn có thể sao chép nội dung bên dưới và gửi qua Zalo.';
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(message).then(() => {
      feedback.textContent = 'Đã sao chép nội dung yêu cầu. Zalo sẽ mở để bạn gửi tới Đồng Phục Bắc Ninh.';
    }).catch(() => {
      feedback.textContent = 'Hãy sao chép nội dung yêu cầu và gửi qua Zalo cho Đồng Phục Bắc Ninh.';
    });
  }
  window.open(ZALO_URL, '_blank', 'noopener');
});
