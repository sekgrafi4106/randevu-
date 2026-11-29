const screen = document.querySelector('#screen');
const progress = document.querySelector('#progress');
const counter = document.querySelector('#counter');
const steps = document.querySelector('#steps');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const endpoint = 'https://formspree.io/f/xvkannza';

const pages = {
  intro: { step: 1, image: '01-shy.jpg', alt: 'Elini yüzüne yaklaştırmış bir makak', title: 'Şeyyy... Merhaba. 👀',
    body: ["Daha önce Instagram'dan hiç kimseye ilk mesajı atmadım. Ne yazacağımı düşünürken olay biraz kontrolden çıktı ve kendimi sana bunu hazırlarken buldum."] },
  explain: { step: 2, image: '02-smile.jpg', alt: 'Gülümseyen bir maymun', title: 'İyi olmuş, değil mi? 🥹',
    lead: 'Normalde başkaları sohbete nasıl girer, hiçbir fikrim yok. O yüzden böyle bir şey yaptım.' },
  review: { step: 3, image: '03-curious.jpg', alt: 'Merakla bakan bir maymun', title: 'Sence bu şekilde ilk adımı atmam nasıl oldu?' },
  proud: { step: 3, image: '03a-proud.jpg', alt: 'Kendinden emin bakan bir maymun', title: 'Bunu duyduğuma sevindim. Özgüvenim biraz yerine geldi. 😎' },
  shocked: { step: 3, image: '03b-shocked.jpg', alt: 'Şaşkın görünen bir maymun', title: 'O kadar da kötü değildi be... 😭', note: 'Maymun duygusal hasar aldı.' },
  disappointed: { step: 3, image: '03c-disappointed.jpg', alt: 'Dalgın bir maymun', title: 'Tüh ya... Ben de kendimi yaratıcı sanıyordum.' },
  rose: { step: 4, image: '04-rose.jpg', alt: 'Elinde sarı çiçekler tutan bir maymun', title: 'Aslında bütün bunların bir sebebi var.',
    body: ["Seni biraz daha yakından tanımak istiyorum. Bunu da klasik bir 'Selam, nasılsın?' mesajıyla ya da bir limon emojisi 🍋 göndererek yapmak yerine böyle yapmak istedim."] },
  courage: { step: 5, image: '05-nervous.jpg', alt: 'Ellerine bakan bir makak', title: 'Şu anki cesaret seviyem:' },
  ask: { step: 6, image: '06-hopeful.jpg', alt: 'Beklentiyle bakan bir maymun', title: 'Benimle bir kahve içmeye ne dersin? ☕',
    lead: 'Şeyyy... Iııı... Nasıl desem ki, bilemedim.', body: ['Kahve bahane, seni tanımak şahane.'] },
  party: { step: 7, image: '07-celebration.gif', alt: 'Dallar arasında zıplayan bir maymun', title: 'YAŞASINNN!' },
  planner: { step: 8, image: '08-coffee.jpg', alt: 'Bardaktan içen bir makak', title: 'İlk randevumuz ne zaman olsun? ☕', body: ['Günü ve saati sen seç, gerisini ben hallederim.'] },
  success: { step: 9, image: '09-happy.jpg', alt: 'Mutlu görünen bir maymun', title: 'RANDEVU TALEBİ ONAYLANDI! 🎉',
    body: ['Müşteri temsilcimiz (yani ben) en kısa sürede seninle iletişime geçecektir.'] }
};

const next = {
  intro: ['Bakalım ne yapmış →', 'explain'],
  explain: ['Bayıldım, harika bir fikir!', 'review'],
  proud: ['Devam edelim', 'rose'], shocked: ['Devam edelim', 'rose'], disappointed: ['Devam edelim', 'rose'],
  rose: ['Dinliyorum seni...', 'courage'], courage: ['Hadi sor artık!', 'ask']
};
let active;
let timer;
let booking;

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function button(label, className, action) {
  const node = element('button', className, label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function show(key) {
  clearTimeout(timer);
  const page = pages[key];
  const first = !active;
  active = key;
  progress.hidden = key === 'party';
  counter.textContent = page.step + ' / 9';
  steps.replaceChildren(...Array.from({ length: 9 }, (_, i) =>
    element('span', i + 1 === page.step ? 'current' : i + 1 < page.step ? 'done' : '')));

  const figure = element('figure', 'visual');
  const photo = element('img');
  photo.src = './images/' + (key === 'party' && reducedMotion.matches ? '07-celebration-still.jpg' : page.image);
  photo.alt = page.alt;
  figure.append(photo);

  const content = element('div', 'content');
  const title = element('h1', key === 'party' ? 'party' : 'type', page.title);
  title.tabIndex = -1;
  content.append(title);
  if (page.lead) content.append(element('p', 'eyeline', page.lead));
  for (const paragraph of page.body || []) content.append(element('p', '', paragraph));
  if (page.note) content.append(element('p', 'small', page.note));

  if (key === 'review') renderReview(content);
  if (key === 'courage') renderCourage(content);
  if (key === 'ask') renderOffer(content);
  if (key === 'planner') renderForm(content);
  if (key === 'success') {
    const date = new Date(booking.tarih + 'T' + booking.saat + ':00+03:00');
    const format = new Intl.DateTimeFormat('tr-TR', {
      dateStyle: 'full', timeStyle: 'short', timeZone: 'Europe/Istanbul'
    });
    content.append(element('p', 'receipt', format.format(date)), element('p', 'small', 'Görüşmek üzere! ☕'));
  }
  if (next[key]) {
    const [label, destination] = next[key];
    const actions = element('div', 'actions');
    actions.append(button(label, 'primary', () => {
      if (key === 'explain') confetti(36, 850);
      show(destination);
    }));
    content.append(actions);
  }

  screen.dataset.page = key;
  screen.classList.remove('enter');
  screen.replaceChildren(figure, content);
  void screen.offsetWidth;
  screen.classList.add('enter');
  if (!first) {
    window.scrollTo(0, 0);
    title.focus({ preventScroll: true });
  }

  if (key === 'party') {
    confetti(170, 2850);
    timer = setTimeout(() => show('planner'), 3000);
  }
  if (key === 'success') confetti(145, 3000);
}

function renderReview(content) {
  const actions = element('div', 'actions stack');
  for (const [label, result] of [
    ['Yaratıcı, beğendim.', 'proud'],
    ['Çok salakça, bu ne ya?', 'shocked'],
    ['Daha önceden bunu yapanları görmüştüm, pek de etkilenmedim.', 'disappointed']
  ]) actions.append(button(label, 'choice', () => show(result)));
  content.append(actions);
}

function renderCourage(content) {
  const levels = [2, 8, 3, 17, 5, 38, 24, 72, 100];
  const messages = ['Cesaret toplanıyor...', 'Maymundan taktik alınıyor...', 'Kahve bütçesi kontrol ediliyor...',
    'Kalp atışları normale döndürülüyor...', 'Sistem hazır!'];
  const level = element('div', 'level', '%2');
  const meter = element('div', 'meter');
  meter.setAttribute('aria-hidden', 'true');
  const fill = element('span');
  meter.append(fill);
  const message = element('p', 'small', messages[0]);
  content.append(level, meter, element('p', '', "Kalan %98'i de toplarsam sana bir şey soracağım."), message);
  let index = 0;
  function update() {
    index += 1;
    level.textContent = '%' + levels[index];
    fill.style.width = levels[index] + '%';
    message.textContent = messages[Math.floor(index / 2)];
    if (index < levels.length - 1) timer = setTimeout(update, 570);
  }
  timer = setTimeout(update, 570);
}

function renderOffer(content) {
  const celebration = new Image();
  celebration.src = './images/' + (reducedMotion.matches ? '07-celebration-still.jpg' : pages.party.image);
  const moves = [
    ['100%', 0, 'Hop!'],
    ['32%', 42, 'Maymun panikledi.'],
    ['78%', 10, 'Kahveler benden ama...'],
    ['0%', 40, 'Bu buton bugün çok hareketli.']
  ];
  const actions = element('div', 'actions offer');
  const zone = element('div', 'dodge-space');
  const yes = button('Evet', 'yes', () => show('party'));
  const no = button('Hayır', 'no', dodge);
  const joke = element('p', 'joke small');
  joke.setAttribute('role', 'status');
  let count = 0;
  let lastMove = -Infinity;
  function dodge() {
    if (count > moves.length || performance.now() - lastMove < 200) return;
    lastMove = performance.now();
    if (count === moves.length) {
      count += 1;
      no.classList.add('over-yes');
      no.tabIndex = -1;
      if (document.activeElement === no) yes.focus({ preventScroll: true });
      no.setAttribute('aria-hidden', 'true');
      joke.textContent = 'Tamam tamam, şaka bitti. 😂';
      return;
    }
    const [x, y, message] = moves[count];
    no.style.setProperty('--x', x);
    const zoneTop = zone.getBoundingClientRect().top;
    const viewport = window.visualViewport;
    const top = viewport?.offsetTop ?? 0;
    const bottom = top + (viewport?.height ?? innerHeight);
    const upper = Math.min(zone.clientHeight, bottom - zoneTop) - no.offsetHeight;
    const lower = Math.max(0, top - zoneTop);
    const boundedY = upper >= lower ? Math.max(lower, Math.min(y, upper)) : y;
    no.style.setProperty('--y', boundedY + 'px');
    joke.textContent = message;
    count += 1;
  }
  zone.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const rect = no.getBoundingClientRect();
    if (event.clientX >= rect.left - 10 && event.clientX <= rect.right + 10 &&
        event.clientY >= rect.top - 10 && event.clientY <= rect.bottom + 10) dodge();
  });
  zone.append(no);
  actions.append(yes, zone);
  content.append(actions, joke);
}

function istanbulNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts();
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return { date: values.year + '-' + values.month + '-' + values.day, time: values.hour + ':' + values.minute };
}

function renderForm(content) {
  const form = document.querySelector('#planner').content.firstElementChild.cloneNode(true);
  const { gun: day, ay: month, yil: year, saat: hour, dakika: minute } = form.elements;
  const fieldGroups = form.querySelectorAll('.field-group');
  const submit = form.querySelector('button');
  const error = form.querySelector('.error');
  form.addEventListener('input', () => { error.textContent = ''; });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const date = year.value + '-' + month.value + '-' + day.value.padStart(2, '0');
    const calendarDate = new Date(date + 'T00:00:00Z');
    if (!Number.isFinite(calendarDate.getTime()) || calendarDate.toISOString().slice(0, 10) !== date) {
      error.textContent = 'Lütfen geçerli bir gün, ay ve yıl seç.';
      day.focus();
      return;
    }
    if (Number(hour.value) > 23 || Number(minute.value) > 59) {
      error.textContent = 'Saati 00–23, dakikayı 00–59 arasında gir.';
      (Number(hour.value) > 23 ? hour : minute).focus();
      return;
    }
    const time = hour.value.padStart(2, '0') + ':' + minute.value.padStart(2, '0');
    const now = istanbulNow();
    if (date < now.date || (date === now.date && time < now.time)) {
      error.textContent = 'Lütfen henüz geçmemiş bir tarih ve saat seç.';
      return;
    }
    const details = { tarih: date, saat: time };
    submit.disabled = true;
    for (const group of fieldGroups) group.disabled = true;
    submit.textContent = 'Gönderiliyor...';
    error.textContent = '';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(details), signal: controller.signal
      });
      if (!response.ok) throw new Error('Gönderim başarısız');
      booking = details;
      show('success');
    } catch {
      error.textContent = 'Gönderimi doğrulayamadım. Bağlantını kontrol edip tekrar deneyebilirsin.';
    } finally {
      clearTimeout(timeout);
      submit.disabled = false;
      for (const group of fieldGroups) group.disabled = false;
      submit.textContent = 'Randevumuzu ayarla 💌';
    }
  });
  content.append(form);
}

let confettiFrame;
function confetti(count, duration) {
  if (reducedMotion.matches) return;
  cancelAnimationFrame(confettiFrame);
  const canvas = document.querySelector('#confetti');
  const context = canvas.getContext('2d');
  if (!context) return;
  const width = canvas.width = innerWidth;
  const height = canvas.height = innerHeight;
  const colors = ['#ad3f66', '#ec8da8', '#e5af36', '#56967e', '#7b6abe'];
  const pieces = Array.from({ length: count }, (_, i) => ({
    x: Math.random() * width, y: Math.random() * height * .55 - height * .3,
    dx: (Math.random() - .5) * 170, dy: 130 + Math.random() * 340,
    angle: Math.random() * 6, color: colors[i % colors.length]
  }));
  const start = performance.now();
  function draw(now) {
    const elapsed = now - start;
    const t = elapsed / 1000;
    context.clearRect(0, 0, width, height);
    if (elapsed >= duration) return;
    context.globalAlpha = Math.min(1, (duration - elapsed) / 300);
    for (const piece of pieces) {
      context.save();
      context.translate(piece.x + piece.dx * t, piece.y + piece.dy * t);
      context.rotate(piece.angle + t * 5);
      context.fillStyle = piece.color;
      context.fillRect(-4, -3, 8, 6);
      context.restore();
    }
    confettiFrame = requestAnimationFrame(draw);
  }
  confettiFrame = requestAnimationFrame(draw);
}

show('intro');
