# 🎉 Website Ulang Tahun Romantis - Panduan Lengkap

Selamat datang! Website ini dirancang khusus untuk merayakan ulang tahun orang tercinta dengan animasi yang lucu, cute, dan penuh kasih sayang.

## ✨ Fitur Utama

### 1. **Nyalakan Lampu (Light Switch)**

- Saat pertama kali membuka website, ada layar gelap dengan lampu yang bisa ditekan
- Tekan tombol "NYALAKAN LAMPU" untuk mengungkap kejutan
- Efek cahaya yang indah akan muncul

### 2. **Slideshow Romantis**

- 5 slide dengan pesan cinta yang menyentuh
- Navigasi dengan tombol "Sebelumnya" dan "Selanjutnya"
- Dapat juga menggunakan dot indicators di bawah
- Support keyboard navigation (← dan → arrow keys)
- Support touch/swipe untuk mobile

### 3. **Musik Selamat Ulang Tahun**

- Tombol putar lagu di sudut kiri atas
- Untuk menggunakan lagu custom:
  - Rename file lagu Anda menjadi "birthday.mp3"
  - Letakkan di folder root website

### 4. **Animasi Dekorasi**

- Bunga yang mengapung indah (🌸🌹🌺🌼)
- Kucing yang lucu dan menggemaskan (😻😸)
- Balon yang terbang ke atas (🎈)
- Hati yang berdenyut ❤️

### 5. **Customizable Background**

- Tombol "📸 Ganti Background" di sudut kanan atas
- Upload foto couple favorit kalian
- Background akan berubah dengan efek blur yang romantis

### 6. **Animasi Teks**

- Judul slide yang mengapung
- Teks yang berkedip dengan lembut
- Typography yang cute dan playful

### 7. **Confetti & Effect**

- Confetti otomatis saat lampu dinyalakan
- Confetti juga muncul di slide tertentu
- Emoji yang berguguran indah

## 🎨 Cara Menggunakan

### Membuka Website

1. Buka folder `HAPPY_BIRTHDAY!!!` di komputer
2. Double-click file `index.html`
3. Website akan terbuka di browser

### Menyesuaikan Konten

#### **Mengubah Pesan/Kata-kata**

1. Buka file `index.html` dengan text editor
2. Cari bagian `<div class="slide">` untuk setiap slide
3. Edit teks di antara tag `<h2 class="slide-title">` dan `<p class="slide-text">`

Contoh:

```html
<h2 class="slide-title animated-text">Selamat Ulang Tahun! 🎂</h2>
<p class="slide-text">Untuk orang paling spesial dalam hidupku...</p>
```

#### **Menambah Slide Baru**

1. Copy salah satu slide yang sudah ada
2. Ubah ID-nya (slide6, slide7, dst)
3. Paste di sebelum closing tag `</div>` pada slideshow-container
4. Tambahkan juga dot indicator baru

#### **Mengubah Warna Pink**

1. Buka file `css/style.css`
2. Cari `#ff1493`, `#ff69b4`, `#ffc0d9`
3. Ganti dengan kode warna yang diinginkan

Contoh warna lain:

- Merah Muda Lembut: `#ffb6c1`
- Hot Pink: `#ff1493`
- Light Pink: `#ffc0d9`

#### **Menambahkan Lagu Ulang Tahun Custom**

1. Siapkan file MP3 lagu (bisa dari YouTube converter)
2. Rename file menjadi `birthday.mp3`
3. Letakkan di folder root (sama level dengan index.html)
4. Edit line di `index.html`:

```html
<source src="birthday.mp3" type="audio/mpeg" />
```

#### **Mengubah Emoji/Dekorasi**

1. Buka `index.html`
2. Cari section `<!-- Floating Decorations -->`
3. Ganti emoji sesuai keinginan:
   - 🌸 → Bunga
   - 😻 → Kucing
   - 🎈 → Balon
   - 💖 → Hati

#### **Mengubah Durasi Animasi**

1. Buka `css/style.css`
2. Cari `animation: floatFlower 8s ease-in-out infinite;`
3. Ubah angka (semakin kecil = semakin cepat)

## 📱 Kompatibilitas

✅ Desktop (Chrome, Firefox, Safari, Edge)
✅ Tablet
✅ Mobile
✅ Support keyboard dan touch

## 🎁 Tips Penggunaan

1. **Pertama kali**: Pastikan nyalakan lampu dulu
2. **Foto couple**: Gunakan foto yang bagus untuk background (recommended: 1080p atau lebih)
3. **Musik**: Download lagu MP3 dari YouTube converter untuk hasil terbaik
4. **Customize**: Edit konten sesuai cerita cinta Anda
5. **Share**: Buka file ini di browser dan share link ke orang terkasih

## 🛠️ File Structure

```
HAPPY_BIRTHDAY!!!
├── index.html          # File HTML utama
├── css/
│   └── style.css       # Styling & animasi
├── js/
│   └── script.js       # JavaScript functionality
└── birthday.mp3        # (Optional) Lagu custom
```

## 📝 Edit Tombol Slide

Jika ingin mengubah text tombol:

1. Buka `index.html`
2. Cari bagian `<button class="slide-btn prev">`
3. Ubah text "❮ Sebelumnya" dan "Selanjutnya ❯"

## 🎵 Link Lagu Online (Jika tidak ada file lokal)

Website sudah configure untuk mencoba load dari:

- Soundjay
- Mixkit

Tapi untuk kontrol penuh dan audio quality terbaik, rekomendasikan menggunakan file MP3 lokal.

## ⚡ Fitur Lanjutan (Untuk Developer)

### Keyboard Shortcuts

- ← Slide Sebelumnya
- → Slide Selanjutnya
- Swipe (mobile) untuk navigasi

### Confetti Customization

Edit jumlah confetti di function `createConfetti()` pada `js/script.js`:

```javascript
for (let i = 0; i < 30; i++) {  // Ubah angka 30
```

### Font Customization

Di `css/style.css`, ubah:

```css
font-family: "Arial", "Comic Sans MS", cursive, sans-serif;
```

## 🐛 Troubleshooting

**Masalah**: Musik tidak bermain

- Solusi: Download MP3 lokal dan letakkan di folder root dengan nama `birthday.mp3`

**Masalah**: Background tidak berubah

- Solusi: Pastikan file gambar format .jpg, .png, atau .webp
- Coba refresh halaman setelah upload

**Masalah**: Animasi tidak smooth

- Solusi: Update browser ke versi terbaru
- Coba tutup aplikasi lain yang menggunakan CPU banyak

**Masalah**: Touch swipe tidak berfungsi

- Solusi: Gunakan tombol navigasi atau keyboard arrow keys

## 💝 Tips Membuat Spesial

1. **Personalisasi pesan**: Tulis pesan pribadi di setiap slide
2. **Gunakan foto couple**: Upload foto kalian berdua
3. **Background musik**: Pilih lagu favorit couple
4. **Warna favorite**: Ganti dengan warna favorite pacar Anda
5. **Emoji favorit**: Customize emoji dekorasi

## 🎯 Saran Penggunaan

1. **Sebagai Surprise**: Buka di komputer/HP dan suruh buka lampu 😊
2. **Di Ulang Tahun**: Buka di tengah perayaan
3. **Gift**: Share link atau kirim file lewat USB
4. **Custom**: Edit sesuai cerita unik kalian

---

**Dibuat dengan ❤️ untuk orang terkasih**

Happy Birthday! 🎂🎉✨
