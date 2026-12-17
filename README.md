# Kuliahku untuk Android

Kebutuhan di laptop: Node.js (versi LTS) dan Android Studio (sudah termasuk Android SDK dan JDK).
Di HP: Pengaturan > Tentang ponsel > ketuk "Nomor build" 7 kali > Opsi pengembang > aktifkan Debugging USB.

## Langkah pertama kali
1. Buka terminal di folder ini.
2. Pasang pustaka:
   npm install @capacitor/core @capacitor/app @capacitor/local-notifications @capacitor/filesystem @capacitor/share jspdf
   npm install -D @capacitor/cli @capacitor/android
3. Buat proyek Android dan tambahkan izin otomatis: npm run android:add
4. Salin aset dan sinkronkan: npm run build
5. Sambungkan HP lewat kabel USB (izinkan debugging di layar HP), lalu pilih salah satu:
   - npm run open   (Android Studio terbuka, tunggu Gradle selesai, pilih HP di bagian atas, klik Run)
   - npx cap run android   (tanpa membuka Android Studio)

## Setelah terpasang
- Saat pertama dibuka, izinkan notifikasi.
- Android 12+: Pengaturan > Aplikasi > Kuliahku > izinkan "Alarm & pengingat".
- Agar pengingat tidak dimatikan sistem: Pengaturan > Aplikasi > Kuliahku > Baterai > Tanpa batasan (di Xiaomi, Oppo, Vivo, dan Samsung juga aktifkan Mulai otomatis).
- Pengingat dijadwalkan ulang setiap kali jadwal diubah dan setiap kali aplikasi dibuka. Jadwal kuliah dijadwalkan 4 minggu ke depan, jadi buka aplikasinya minimal sebulan sekali.
- Data di versi web tidak otomatis pindah ke aplikasi ini.

## Memperbarui aplikasi
Ubah www/index.html, lalu jalankan npm run build dan klik Run lagi.
