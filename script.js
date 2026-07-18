// ============================================
// DATA — organisasi & aktivitas (dari CV)
// ============================================
const activities = [
  {
    time: "2022–2026",
    org: "PIK Remaja Kab. Purwakarta",
    role: "Wakil Ketua",
    detail: "Membantu ketua umum, menggantikan peran saat berhalangan, mengoordinasi acara.",
    badge: "lead"
  },
  {
    time: "2021–2022",
    org: "OSIS SMA Negeri 1 Campaka",
    role: "Wakil Presiden OSIS",
    detail: "Mengatur jalannya organisasi & menjalankan program kerja sesuai bidang.",
    badge: "lead"
  },
  {
    time: "2020–2021",
    org: "OSIS SMA Negeri 1 Campaka",
    role: "Anggota Seksi Bidang Informatika",
    detail: "Menjalankan program kerja pada seksi bidang informatika.",
    badge: "member"
  },
  {
    time: "2021–2022",
    org: "Forum OSIS Jawa Barat",
    role: "Anggota Pengurus",
    detail: "Berkontribusi dalam kepengurusan forum OSIS tingkat provinsi.",
    badge: "member"
  },
  {
    time: "2021–2022",
    org: "IRMA Jawa Barat",
    role: "Anggota Pengurus",
    detail: "Aktif dalam kepengurusan IRMA tingkat provinsi Jawa Barat.",
    badge: "member"
  },
  {
    time: "2023",
    org: "UPTD BLK Disnakertrans Purwakarta",
    role: "Peserta Pelatihan Vokasi Tata Boga",
    detail: "Mengikuti pelatihan vokasi bidang tata boga.",
    badge: "member"
  },
  {
    time: "2017–2018",
    org: "OSIS SMP Negeri 1 Campaka",
    role: "Anggota Seksi Bidang Bahasa Inggris",
    detail: "Bertanggung jawab atas program kerja & tertib administrasi organisasi.",
    badge: "member"
  },
  {
    time: "2020–2023",
    org: "Ekstrakurikuler SMA Negeri 1 Campaka",
    role: "Multimedia (Editing) · Jurnalistik (Ketua) · IRMA Al-Furqon (Sekretaris) · PMR · Japanese Club · English Club",
    detail: "Mengelola waktu dan tanggung jawab lintas enam unit ekstrakurikuler sekaligus.",
    badge: "member"
  }
];

const logBody = document.getElementById('logBody');
activities.forEach(a => {
  const row = document.createElement('div');
  row.className = 'log-entry';
  row.innerHTML = `
    <span class="log-entry__time">${a.time}</span>
    <span class="log-entry__badge log-entry__badge--${a.badge}">${a.badge === 'lead' ? 'PIMPINAN' : 'ANGGOTA'}</span>
    <span class="log-entry__main"><strong>${a.org}</strong><span>${a.role} — ${a.detail}</span></span>
    <span class="log-entry__period">STATUS: OK</span>
  `;
  logBody.appendChild(row);
});
const cursorLine = document.createElement('div');
cursorLine.style.padding = '14px 20px';
cursorLine.innerHTML = `<span style="font-family:var(--font-mono);color:var(--paper-dim);font-size:.82rem;">$ tail -f aktivitas.log</span><span class="terminal__cursor"></span>`;
logBody.appendChild(cursorLine);

// ============================================
// NAV toggle (mobile)
// ============================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ============================================
// Scroll reveal
// ============================================
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));
