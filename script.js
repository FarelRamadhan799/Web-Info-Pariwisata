// DATA (minimal 6 destinasi, tiap item ada id + kategori sesuai instruksi)
const DATA = [
  {
    id: 'w1',
    nama: 'Lembah Harau',
    lokasi: 'Sumatera Barat',
    kategori: 'alam',
    deskripsi: 'Lembah indah dengan tebing granit tinggi dan suasana hijau khas Sumatera Barat.',
    img: 'img/lembah harau.jpg'
  },
  {
    id: 'w2',
    nama: 'Danau Maninjau',
    lokasi: 'Agam, Sumatera Barat',
    kategori: 'alam',
    deskripsi: 'Danau indah yang dikelilingi bukit dan terkenal dengan jalur kelok 44.',
    img: 'img/danau maninjau.jpg'
  },
  {
    id: 'w3',
    nama: 'Masjid Raya Sumatra Barat',
    lokasi: 'Padang',
    kategori: 'religi',
    deskripsi: 'Masjid ikonik dengan arsitektur unik yang terinspirasi dari rumah gadang.',
    img: 'img/Masjid-Raya-Sumatera-Barat.jpg'
  },
  {
    id: 'w4',
    nama: 'Pura Jagatnatha Padang',
    lokasi: 'Padang',
    kategori: 'religi',
    deskripsi: 'Pura bernuansa Bali yang menjadi pusat kegiatan keagamaan umat Hindu di Padang.',
    img: 'img/Natha-Jagat.jpg'
  },
  {
    id: 'w5',
    nama: 'Desa Adat Pariangan',
    lokasi: 'Tanah Datar, Sumatera Barat',
    kategori: 'budaya',
    deskripsi: 'Salah satu desa tertua di Minangkabau dengan budaya tradisional yang masih terjaga.',
    img: 'img/Nagari-Pariangan.jpg'
  },
  {
    id: 'w6',
    nama: 'Istano Basa Pagaruyung',
    lokasi: 'Tanah Datar, Sumatera Barat',
    kategori: 'budaya',
    deskripsi: 'Istana adat Minangkabau yang megah dan menjadi simbol sejarah serta budaya Sumatera Barat.',
    img: 'img/istana-pagaruyung_.jpeg'
  }
];


// Elements references
const cardsContainer = document.getElementById('cardsContainer');
const searchInput = document.getElementById('searchInput');
const notFound = document.getElementById('notFound');

const kategoriBtns = Array.from(document.querySelectorAll('.kategori-btn'));
const btnHome = document.getElementById('btnHome');
const btnFav = document.getElementById('btnFav');
const btnKontak = document.getElementById('btnKontak');

const favSection = document.getElementById('favSection');
const favList = document.getElementById('favList');
const kontakSection = document.getElementById('kontakSection');

const modal = document.getElementById('detailModal');
const modalClose = document.getElementById('modalClose');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalLoc = document.getElementById('modalLoc');
const modalDesc = document.getElementById('modalDesc');

const kontakForm = document.getElementById('kontakForm');
const kontakInfo = document.getElementById('kontakInfo');

let currentCategory = 'semua';

// localStorage helpers (favorites stored as array of ids)
function getFavs() {
  try { return JSON.parse(localStorage.getItem('favs') || '[]'); } catch { return []; }
}
function setFavs(arr) { localStorage.setItem('favs', JSON.stringify(arr)); }
function toggleFav(id) {
  const arr = getFavs();
  const idx = arr.indexOf(id);
  if (idx === -1) { arr.push(id); } else { arr.splice(idx,1); }
  setFavs(arr);
}

// Create card via DOM methods
function createCard(item) {
  const card = document.createElement('article');
  card.className = 'card';

  // image
  const img = document.createElement('img');
  img.src = item.img;
  img.alt = item.nama;

  // body
  const body = document.createElement('div');
  body.className = 'card-body';

  const title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = item.nama;

  const loc = document.createElement('div');
  loc.className = 'card-loc';
  loc.textContent = item.lokasi;

  const actions = document.createElement('div');
  actions.className = 'actions';

  // detail button
  const btnDetail = document.createElement('button');
  btnDetail.className = 'btn';
  btnDetail.textContent = 'Detail';
  btnDetail.addEventListener('click', () => openModal(item));

  // favorite button
  const btnFav = document.createElement('button');
  btnFav.className = 'fav-btn';
  btnFav.setAttribute('aria-label','favorite');
  const favs = getFavs();
  btnFav.innerHTML = favs.includes(item.id) ? '❤' : '♡';
  btnFav.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFav(item.id);
    const nowFavs = getFavs();
    btnFav.innerHTML = nowFavs.includes(item.id) ? '❤' : '♡';
    renderFavs(); // update favorite list view
  });

  actions.appendChild(btnDetail);
  actions.appendChild(btnFav);

  body.appendChild(title);
  body.appendChild(loc);
  body.appendChild(actions);

  card.appendChild(img);
  card.appendChild(body);

  return card;
}

// Render list into cardsContainer based on filters
function renderList(list) {
  cardsContainer.innerHTML = '';
  if (list.length === 0) {
    notFound.classList.remove('hide');
    return;
  } else {
    notFound.classList.add('hide');
  }

  list.forEach(item => {
    const card = createCard(item);
    cardsContainer.appendChild(card);
  });
}

// Apply filters (category + search)
function applyFilters() {
  const kw = searchInput.value.trim().toLowerCase();
  let result = DATA.slice();

  if (currentCategory !== 'semua') {
    result = result.filter(x => x.kategori === currentCategory);
  }
  if (kw) {
    result = result.filter(x => x.nama.toLowerCase().includes(kw));
  }
  renderList(result);
}

// Category buttons events (set active class)
kategoriBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    kategoriBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.kategori;
    // show main cards
    showHome();
    applyFilters();
  });
});

// Search input realtime
searchInput.addEventListener('input', applyFilters);

// Modal: open / close
function openModal(item) {
  modalImg.src = item.img;
  modalTitle.textContent = item.nama;
  modalLoc.textContent = item.lokasi;
  modalDesc.textContent = item.deskripsi;
  modal.classList.remove('hide');
  modal.setAttribute('aria-hidden','false');
}
function closeModal() {
  modal.classList.add('hide');
  modal.setAttribute('aria-hidden','true');
}
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// Favorites view
function renderFavs() {
  favList.innerHTML = '';
  const favIds = getFavs();
  if (favIds.length === 0) {
    const p = document.createElement('p');
    p.textContent = 'Belum ada favorite';
    p.className = 'muted';
    favList.appendChild(p);
    return;
  }
  favIds.forEach(id => {
    const item = DATA.find(d => d.id === id);
    if (!item) return;
    const card = createCard(item);
    favList.appendChild(card);
  });
}

// Navigation buttons
btnHome.addEventListener('click', (e) => { e.preventDefault(); showHome(); applyFilters(); });
btnFav.addEventListener('click', (e) => { e.preventDefault(); showFav(); renderFavs(); });
btnKontak.addEventListener('click', (e) => { e.preventDefault(); showKontak(); });

// Kategori
const btnKategori = document.getElementById('btnKategori');
const kategoriMenu = document.getElementById('kategoriMenu');

// Toggle dropdown
btnKategori.addEventListener('click', (e) => {
  e.stopPropagation();
  kategoriMenu.classList.toggle('hide');
});

// Tutup dropdown jika klik di luar
document.addEventListener('click', (e) => {
  if (!kategoriMenu.contains(e.target) && e.target !== btnKategori) {
    kategoriMenu.classList.add('hide');
  }
});


// View toggles
function showHome() {
  document.getElementById('cardsContainer').classList.remove('hide');
  favSection.classList.add('hide');
  kontakSection.classList.add('hide');
}
function showFav() {
  document.getElementById('cardsContainer').classList.add('hide');
  favSection.classList.remove('hide');
  kontakSection.classList.add('hide');
}
function showKontak() {
  document.getElementById('cardsContainer').classList.add('hide');
  favSection.classList.add('hide');
  kontakSection.classList.remove('hide');
  // restore session data if any
  const s = sessionStorage.getItem('kontak');
  if (s) {
    try {
      const obj = JSON.parse(s);
      document.getElementById('inputNama').value = obj.nama || '';
      document.getElementById('inputEmail').value = obj.email || '';
      document.getElementById('inputPesan').value = obj.pesan || '';
      kontakInfo.textContent = 'Data terakhir tersimpan di sesi ini.';
    } catch { kontakInfo.textContent = ''; }
  } else {
    kontakInfo.textContent = '';
  }
}

// Contact form: use sessionStorage + alert
kontakForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const payload = {
    nama: document.getElementById('inputNama').value.trim(),
    email: document.getElementById('inputEmail').value.trim(),
    pesan: document.getElementById('inputPesan').value.trim(),
    waktu: new Date().toISOString()
  };
  sessionStorage.setItem('kontak', JSON.stringify(payload));
  alert('Terima kasih atas saran Anda!');
  kontakInfo.textContent = 'Data tersimpan di session (akan hilang saat sesi berakhir).';
});

// Initial render
document.addEventListener('DOMContentLoaded', () => {
  // default active category = semua
  const btnAll = document.querySelector('.kategori-btn[data-kategori="semua"]');
  if (btnAll) btnAll.classList.add('active');

  applyFilters();
  renderFavs();
  showHome();
});
