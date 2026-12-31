history.scrollRestoration = "manual";
const NAMA = "Sayang"; // ganti nama panggilannya di sini
const NOMOR = "6281294271084"; // ganti nomor lu: awali 62, tanpa + atau 0
const $ = id => document.getElementById(id);
$("nama").textContent = NAMA;

document.querySelectorAll(".photo img").forEach(img => {
  const kosong = () => img.parentNode.textContent = "Taruh " + img.getAttribute("src") + " di sini";
  img.onerror = kosong;
  if (img.complete && !img.naturalWidth) kosong();
});

// efek ngetik di surat
const huruf = [];
document.querySelectorAll(".letter h2, .letter p").forEach((el, urutan) => {
  const nanti = urutan > 3; // judul + 2 paragraf pertama langsung dapet tempat
  const teks = el.textContent.trim().split(/\s+/);
  el.textContent = "";
  el.hidden = nanti;
  teks.forEach(isi => {
    const kata = document.createElement("span");
    kata.style.whiteSpace = "nowrap";
    kata.hidden = nanti;
    [...isi].forEach(c => {
      const s = document.createElement("span");
      s.textContent = c;
      s.style.opacity = 0;
      kata.append(s);
      huruf.push({ s, kata, el });
    });
    el.append(kata, " ");
  });
});

let selesai = false;

function tampilSemua() {
  selesai = true;
  $("skip").hidden = true;
  huruf.forEach(({ s, kata, el }) => {
    el.hidden = kata.hidden = false;
    s.style.opacity = 1;
  });
}

function ketik(i = 0) {
  if (selesai) return;
  if (i >= huruf.length) return tampilSemua();
  $("skip").hidden = false;

  const { s, kata, el } = huruf[i];
  el.hidden = kata.hidden = false;
  s.style.opacity = 1;

  // layar ikut turun kalau ketikan udah mentok bawah
  const bawah = s.getBoundingClientRect().bottom;
  if (bawah > innerHeight - 90 && bawah < innerHeight + 60) scrollBy(0, 30);

  setTimeout(ketik, 35, i + 1);
}

$("skip").onclick = tampilSemua;

// ketuk suratnya buat nampilin semua
document.querySelector(".letter").onclick = () => {
  selesai = true;
  huruf.forEach(({ s, kata, el }) => {
    el.hidden = kata.hidden = false;
    s.style.opacity = 1;
  });
};

// buka amplop
$("env").onclick = () => {
  scrollTo(0, 0);
  $("env").classList.add("open");
  $("env").disabled = true;
  $("song").play().then(() => $("music").hidden = false).catch(() => {});
  setTimeout(() => {
    $("cover").classList.add("gone");
    document.body.classList.remove("locked");
  }, 1700);
  setTimeout(ketik, 2000);
};

$("music").onclick = () => $("song").paused ? $("song").play() : $("song").pause();

function hujan(emot) {
  for (let i = 0; i < 35; i++) {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = emot[i % emot.length];
    h.style.left = Math.random() * 95 + "vw";
    h.style.animationDelay = Math.random() * 1.5 + "s";
    document.body.append(h);
    setTimeout(() => h.remove(), 6000);
  }
}

document.querySelectorAll(".jawab").forEach(btn => {
  btn.onclick = () => {
    hujan(btn.dataset.emot.split(","));
    $("loading").hidden = false;
    const pesan = encodeURIComponent(btn.textContent);
    setTimeout(() => {
      location.href = `https://wa.me/${NOMOR}?text=${pesan}`;
      setTimeout(() => $("loading").hidden = true, 1000);
    }, 2500);
  };
});

// foto muncul satu-satu pas di-scroll
const pengamat = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("muncul");
    pengamat.unobserve(e.target);
  });
}, { threshold: 0.25 });

document.querySelectorAll("figure").forEach(f => pengamat.observe(f));