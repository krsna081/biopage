/**
 * LOGIKA RENDER & INTERAKSI (main.js)
 * Mengambil data dari 'setting.js' dan me-render elemen secara dinamis ke dalam HTML.
 * Mengelola efek Neobrutalism (Press Effect), pencarian link, QR code modal, dan toast.
 */

if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    // Pastikan data CONFIG dari setting.js tersedia
    if (typeof CONFIG === 'undefined') {
      console.error('Data CONFIG dari setting.js tidak ditemukan!');
      return;
    }

    // Initial Render Call
    initBioPage();
  });
}

/**
 * Inisialisasi seluruh komponen Bio Page
 */
function initBioPage() {
  initTheme();
  renderProfileData();
  renderLinksList();
  renderSocialsList();
  setupEventListeners();
  updateFooterInfo();
  initLiveClock();
}

/**
 * 0. Kelola Tema (Dark Mode / Light Mode)
 */
function initTheme() {
  const savedTheme = localStorage.getItem('bio_theme');
  const isDark = savedTheme === 'dark';
  applyTheme(isDark);
}

function applyTheme(isDark) {
  const themeIcon = document.getElementById('theme-icon');
  if (isDark) {
    document.body.classList.add('dark-mode');
    if (themeIcon) {
      themeIcon.className = 'fa-solid fa-sun text-neoYellow';
    }
  } else {
    document.body.classList.remove('dark-mode');
    if (themeIcon) {
      themeIcon.className = 'fa-solid fa-moon text-black';
    }
  }
}

function toggleTheme() {
  const isDark = document.body.classList.contains('dark-mode');
  const newTheme = !isDark;
  applyTheme(newTheme);
  localStorage.setItem('bio_theme', newTheme ? 'dark' : 'light');
  showToast(`Mode ${newTheme ? 'Gelap' : 'Terang'} diaktifkan!`);
}

/**
 * 1. Render Profil (Foto, Nama, Handle, Bio, Status)
 */
function renderProfileData() {
  const profileContainer = document.getElementById('profile-container');
  if (!profileContainer) return;

  const { name, handle, avatar, verified, statusText, bio, location } = CONFIG.profile;

  // Render HTML Kartu Profil Neobrutalism
  profileContainer.innerHTML = `
    <div class="neo-card bg-white p-6 relative overflow-hidden flex flex-col items-center text-center">

      <!-- Foto Profil (Avatar) -->
      <div class="relative mt-3 mb-4">
        <div class="w-28 h-28 border-4 border-black shadow-[5px_5px_0px_#000] bg-neoYellow overflow-hidden relative">
          <img src="${avatar}" alt="${name}" class="w-full h-full object-cover" onerror="this.onerror=null; this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=FF6B35&color=fff&bold=true';" />
        </div>
        <!-- Status Indicator Pill -->
        ${statusText ? `
          <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap neo-badge bg-black text-white text-[10px] font-extrabold px-3 py-1 flex items-center gap-1.5 shadow-[2px_2px_0px_#A3E635]">
            <span class="w-2 h-2 rounded-full bg-neoGreen animate-ping"></span>
            <span class="w-2 h-2 rounded-full bg-neoGreen"></span>
            <span>${statusText}</span>
          </div>
        ` : ''}
      </div>

      <!-- Nama & Verified Badge -->
      <div class="flex items-center justify-center gap-2 mt-2">
        <h1 class="font-display font-extrabold text-2xl sm:text-3xl text-black tracking-tight">${name}</h1>
        ${verified ? `<i class="fa-solid fa-circle-check text-neoOrange text-xl" title="Profil Terverifikasi"></i>` : ''}
      </div>

      <!-- Handle, Lokasi & Live Time -->
      <div class="flex items-center justify-center gap-2 mt-1.5 text-xs font-bold text-gray-800 flex-wrap">
        <span class="bg-neoYellow text-black px-2 py-0.5 border border-black font-mono">${handle}</span>
        ${location ? `
          <span class="flex items-center gap-1 bg-white px-2 py-0.5 border border-black">
            <i class="fa-solid fa-location-dot text-neoOrange"></i>
            <span>${location}</span>
          </span>
        ` : ''}
        <span id="local-time-badge" class="bg-black text-white px-2 py-0.5 border border-black font-mono flex items-center gap-1">
          <i class="fa-regular fa-clock text-neoYellow"></i>
          <span id="local-time-text">--:-- WIB</span>
        </span>
      </div>

      <!-- Deskripsi Bio -->
      <p class="mt-4 text-sm font-medium text-gray-900 max-w-md leading-relaxed border-t-2 border-dashed border-black/20 pt-3">
        ${bio}
      </p>
    </div>
  `;
}

/**
 * 2. Render Daftar Link Tautan dengan Animasi Press Effect Realistis
 * @param {string} filterQuery - Kata kunci filter pencarian
 */
function renderLinksList(filterQuery = '') {
  const linksContainer = document.getElementById('links-container');
  if (!linksContainer) return;

  const query = filterQuery.toLowerCase().trim();
  const filteredLinks = CONFIG.links.filter(link => {
    return link.title.toLowerCase().includes(query) || 
           (link.description && link.description.toLowerCase().includes(query));
  });

  if (filteredLinks.length === 0) {
    linksContainer.innerHTML = `
      <div class="neo-card bg-white p-6 text-center flex flex-col items-center gap-2">
        <i class="fa-solid fa-circle-exclamation text-3xl text-neoOrange"></i>
        <h3 class="font-display font-bold text-base">Tautan Tidak Ditemukan</h3>
        <p class="text-xs text-gray-600">Tidak ada link yang sesuai dengan kata kunci "${filterQuery}".</p>
      </div>
    `;
    return;
  }

  // Generate Link Cards
  linksContainer.innerHTML = filteredLinks.map((link, index) => {
    const clickCount = getClickCount(link.id);
    const bgColorClass = link.bgColor || 'bg-white';
    const textColorClass = link.textColor || 'text-black';

    return `
      <a 
        href="${link.url}" 
        target="_blank" 
        rel="noopener noreferrer"
        data-link-id="${link.id}"
        class="neo-btn ${bgColorClass} ${textColorClass} w-full p-4 flex items-center justify-between gap-4 group relative overflow-hidden text-left cursor-pointer"
        style="animation-delay: ${index * 50}ms;"
      >
        <!-- Ikon Utama -->
        <div class="w-12 h-12 neo-badge bg-white text-black flex-shrink-0 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
          <i class="${link.icon || 'fa-solid fa-link'}"></i>
        </div>

        <!-- Teks Judul & Deskripsi -->
        <div class="flex-grow min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <h2 class="font-display font-extrabold text-base leading-snug group-hover:underline">
              ${link.title}
            </h2>
            ${link.badge ? `
              <span class="neo-badge ${link.badgeBg || 'bg-black text-white'} text-[9px] font-extrabold px-2 py-0.5 uppercase tracking-wider">
                ${link.badge}
              </span>
            ` : ''}
          </div>
          ${link.description ? `
            <p class="text-xs font-semibold opacity-90 truncate mt-0.5">
              ${link.description}
            </p>
          ` : ''}
        </div>

        <!-- Indikator Arrow / Click Counter -->
        <div class="flex flex-col items-end justify-center flex-shrink-0 gap-1">
          <div class="w-8 h-8 neo-badge bg-black text-white flex items-center justify-center group-hover:bg-neoOrange transition-colors">
            <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
          </div>
          ${clickCount > 0 ? `
            <span class="text-[9px] font-extrabold opacity-75 flex items-center gap-1">
              <i class="fa-solid fa-chart-line"></i> ${clickCount}
            </span>
          ` : ''}
        </div>
      </a>
    `;
  }).join('');

  // Attach Realistis Press Animation to all link elements
  attachPressEffects();
}

/**
 * Attach Neobrutalism Button Press Animation Logic
 */
function attachPressEffects() {
  const linkButtons = document.querySelectorAll('.neo-btn');

  linkButtons.forEach(btn => {
    // Handling Mouse & Touch Press Effect
    const handlePressStart = () => {
      btn.classList.add('pressed');
    };

    const handlePressEnd = () => {
      btn.classList.remove('pressed');
    };

    btn.addEventListener('mousedown', handlePressStart);
    btn.addEventListener('mouseup', handlePressEnd);
    btn.addEventListener('mouseleave', handlePressEnd);

    btn.addEventListener('touchstart', handlePressStart, { passive: true });
    btn.addEventListener('touchend', handlePressEnd);
    btn.addEventListener('touchcancel', handlePressEnd);

    // Track click count on actual click
    btn.addEventListener('click', (e) => {
      const linkId = btn.getAttribute('data-link-id');
      if (linkId) {
        incrementClickCount(linkId);
      }
    });
  });
}

/**
 * 3. Render Daftar Social Media Icons
 */
function renderSocialsList() {
  const socialsContainer = document.getElementById('socials-container');
  if (!socialsContainer) return;

  const { socials } = CONFIG.profile;
  if (!socials || socials.length === 0) {
    socialsContainer.classList.add('hidden');
    return;
  }

  socialsContainer.innerHTML = socials.map(social => `
    <a 
      href="${social.url}" 
      target="_blank" 
      rel="noopener noreferrer" 
      class="neo-icon-btn bg-white text-black w-11 h-11 flex items-center justify-center hover:bg-neoOrange hover:text-white text-lg transition-colors" 
      title="${social.name}"
    >
      <i class="${social.icon}"></i>
    </a>
  `).join('');
}

/**
 * 4. Setup Interaksi (Search, Share, QR Modal, Toast)
 */
function setupEventListeners() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const vcardBtn = document.getElementById('vcard-btn');
  const searchInput = document.getElementById('search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const shareBtn = document.getElementById('share-btn');
  const qrBtn = document.getElementById('qr-btn');
  const qrModal = document.getElementById('qr-modal');
  const closeQrBtn = document.getElementById('close-qr-btn');
  const copyQrUrlBtn = document.getElementById('copy-qr-url-btn');

  // Theme Toggle Handler
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  // vCard Contact Download Handler
  if (vcardBtn) {
    vcardBtn.addEventListener('click', downloadVCard);
  }

  // Search Filter Handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value;
      renderLinksList(query);

      if (clearSearchBtn) {
        if (query.trim().length > 0) {
          clearSearchBtn.classList.remove('hidden');
        } else {
          clearSearchBtn.classList.add('hidden');
        }
      }
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearSearchBtn.classList.add('hidden');
      renderLinksList('');
      searchInput.focus();
    });
  }

  // Share Bio Page Handler
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: CONFIG.profile.name + ' - Bio Page',
        text: CONFIG.profile.bio,
        url: window.location.href
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
        } catch (err) {
          // Fallback to copy link
          copyPageUrl();
        }
      } else {
        copyPageUrl();
      }
    });
  }

  // QR Modal Handlers
  if (qrBtn && qrModal) {
    qrBtn.addEventListener('click', () => {
      const currentUrl = encodeURIComponent(window.location.href);
      const qrImage = document.getElementById('qr-image');
      if (qrImage) {
        qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${currentUrl}&color=000000&bgcolor=ffffff`;
      }
      qrModal.classList.remove('hidden');
      qrModal.classList.add('flex');
    });
  }

  if (closeQrBtn && qrModal) {
    closeQrBtn.addEventListener('click', () => {
      qrModal.classList.add('hidden');
      qrModal.classList.remove('flex');
    });
  }

  if (qrModal) {
    qrModal.addEventListener('click', (e) => {
      if (e.target === qrModal) {
        qrModal.classList.add('hidden');
        qrModal.classList.remove('flex');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !qrModal.classList.contains('hidden')) {
        qrModal.classList.add('hidden');
        qrModal.classList.remove('flex');
      }
    });
  }

  if (copyQrUrlBtn) {
    copyQrUrlBtn.addEventListener('click', () => {
      copyPageUrl();
      if (qrModal) {
        qrModal.classList.add('hidden');
        qrModal.classList.remove('flex');
      }
    });
  }
}

/**
 * Helper: Salin URL Halaman Ke Clipboard & Tampilkan Toast
 */
function copyPageUrl() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    showToast('Tautan Bio Page berhasil disalin ke clipboard!');
  }).catch(() => {
    showToast('Gagal menyalin tautan.', true);
  });
}

/**
 * Helper: Tampilkan Toast Notification Neobrutalist
 */
function showToast(message, isError = false) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const toastIcon = document.getElementById('toast-icon');

  if (!toast || !toastMessage || !toastIcon) return;

  toastMessage.textContent = message;

  if (isError) {
    toastIcon.className = 'fa-solid fa-triangle-exclamation text-neoOrange text-lg';
  } else {
    toastIcon.className = 'fa-solid fa-circle-check text-neoGreen text-lg';
  }

  toast.classList.remove('opacity-0', 'pointer-events-none');
  toast.classList.add('opacity-100');

  setTimeout(() => {
    toast.classList.remove('opacity-100');
    toast.classList.add('opacity-0', 'pointer-events-none');
  }, 3000);
}

/**
 * Helper: Generate & Download vCard (.vcf)
 */
function downloadVCard() {
  if (typeof CONFIG === 'undefined' || !CONFIG.profile) return;
  const { name, bio, location } = CONFIG.profile;
  const emailObj = CONFIG.profile.socials ? CONFIG.profile.socials.find(s => s.name.toLowerCase() === 'email') : null;
  const email = emailObj ? emailObj.url.replace('mailto:', '').trim() : 'krisnaady078@gmail.com';

  const vcardContent = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${name}`,
    `NOTE:${bio || ''}`,
    `EMAIL;TYPE=INTERNET:${email}`,
    `ADR:;;${location || 'Indonesia'};;;;`,
    'END:VCARD'
  ].join('\n');

  const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.setAttribute('download', `${name.replace(/\s+/g, '_')}_contact.vcf`);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast('Kontak .vcf berhasil diunduh!');
}

/**
 * Helper: Real-time Live Clock (WIB / UTC+7)
 */
function initLiveClock() {
  function updateTime() {
    const timeEl = document.getElementById('local-time-text');
    if (!timeEl) return;

    const now = new Date();
    // Time in Asia/Jakarta (WIB)
    const options = { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    const timeStr = new Intl.DateTimeFormat('id-ID', options).format(now);
    timeEl.textContent = `${timeStr} WIB`;
  }

  updateTime();
  setInterval(updateTime, 1000);
}

/**
 * Helper: LocalStorage Click Counter
 */
function getClickCount(linkId) {
  try {
    return parseInt(localStorage.getItem(`bio_click_${linkId}`) || '0', 10);
  } catch (e) {
    return 0;
  }
}

function incrementClickCount(linkId) {
  try {
    const current = getClickCount(linkId);
    localStorage.setItem(`bio_click_${linkId}`, current + 1);
  } catch (e) {
    // Ignore storage errors
  }
}

/**
 * Update Copyright & Info Footer
 */
function updateFooterInfo() {
  const yearEl = document.getElementById('year');
  const footerNameEl = document.getElementById('footer-name');

  if (yearEl) yearEl.textContent = new Date().getFullYear();
  if (footerNameEl && typeof CONFIG !== 'undefined' && CONFIG.profile && CONFIG.profile.name) {
    footerNameEl.textContent = CONFIG.profile.name;
  }
}

/**
 * NODE.JS HTTP SERVER
 * Memungkinkan aplikasi dijalankan langsung via 'node main.js' atau 'npm start'.
 */
if (typeof process !== 'undefined' && process.versions && process.versions.node && typeof window === 'undefined') {
  const http = require('http');
  const fs = require('fs');
  const path = require('path');

  const PORT = process.env.PORT || 3000;

  const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.webp': 'image/webp'
  };

  const server = http.createServer((req, res) => {
    let filePath = req.url === '/' ? '/index.html' : req.url;
    filePath = filePath.split('?')[0];
    const safePath = path.normalize(filePath).replace(/^(\.\.[\/\\])+/, '');
    const absolutePath = path.join(__dirname, safePath);

    fs.readFile(absolutePath, (err, data) => {
      if (err) {
        if (err.code === 'ENOENT') {
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end('<h1 style="font-family:sans-serif;text-align:center;margin-top:50px;">404 - Halaman Tidak Ditemukan</h1>');
        } else {
          res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end(`Server Error: ${err.code}`);
        }
      } else {
        const ext = path.extname(absolutePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
      }
    });
  });

  server.listen(PORT, () => {
    console.log(`\n==================================================`);
    console.log(`🚀 Bio Page Server Berhasil Berjalan!`);
    console.log(`👉 Akses di Browser: http://localhost:${PORT}`);
    console.log(`==================================================\n`);
  });
}

