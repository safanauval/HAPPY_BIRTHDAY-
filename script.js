const passCorrect = "ripa cantik";
let current = 0;
const total = 4;

// 1. LOGIN
function checkPass() {
  const input = document.getElementById("pass-input").value.toLowerCase();
  if (input === passCorrect) {
    document.getElementById("login-screen").style.opacity = "0";
    setTimeout(() => {
      document.getElementById("login-screen").style.display = "none";
      document.getElementById("light-overlay").style.display = "flex";
    }, 500);
  } else {
    document.getElementById("error-msg").style.display = "block";
  }
}

// 2. NYALAKAN LAMPU
function ignite() {
  const music = document.getElementById("bgm");
  document.getElementById("light-overlay").style.opacity = "0";

  setTimeout(() => {
    document.getElementById("light-overlay").style.display = "none";
    document.getElementById("main-container").style.display = "flex";
    setTimeout(() => {
      document.getElementById("main-container").style.opacity = "1";
    }, 50);

    music
      .play()
      .catch((e) => console.log("Musik butuh interaksi user pertama kali"));
    setInterval(spawnBalloon, 600);
  }, 1000);
}

// 3. NAVIGASI SLIDE
function move(step) {
  // Sembunyikan slide sekarang
  document.getElementById(`s${current}`).classList.remove("active");

  // Update index slide
  current += step;

  // Tampilkan slide baru
  document.getElementById(`s${current}`).classList.add("active");

  // Atur tombol navigasi
  document.getElementById("pBtn").disabled = current === 0;
  document.getElementById("nBtn").disabled = current === total - 1;

  // Jalankan animasi teks HANYA jika masuk ke slide index 1 (s1)
  if (current === 1) {
    runTextAnimation();
  }
}

// 5. BALON & TOMBOL NAKAL
function spawnBalloon() {
  const b = document.createElement("div");
  b.className = "balloon";
  const colors = [
    "#ffadad",
    "#ffd6a5",
    "#fdffb6",
    "#caffbf",
    "#9bf6ff",
    "#bdb2ff",
    "#ffc6ff",
  ];
  b.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
  b.style.left = Math.random() * 100 + "vw";
  b.style.animationDuration = Math.random() * 4 + 4 + "s";
  document.getElementById("balloon-container").appendChild(b);
  setTimeout(() => b.remove(), 8000);
}

function moveNo() {
  const btn = document.getElementById("no-btn");
  btn.style.position = "absolute";
  btn.style.left = Math.random() * 80 + "%";
  btn.style.top = Math.random() * 80 + "%";
}
