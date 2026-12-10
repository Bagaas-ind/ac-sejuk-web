# AC Sejuk TITL — Website Layanan Service AC

Landing page layanan service AC dengan daftar layanan, galeri dokumentasi, informasi tim, dan formulir permintaan layanan yang diteruskan ke WhatsApp admin.

**Live demo:** https://web-service-ac.netlify.app/

## Fitur

- Landing page responsif untuk layanan service AC.
- Daftar layanan dan harga contoh yang ditampilkan pada halaman.
- Form permintaan layanan: nama, nomor HP, jenis layanan, kapasitas AC, jumlah unit, alamat, dan catatan.
- Pesan dirangkai dari data form lalu dibuka melalui WhatsApp menggunakan tautan `wa.me`.
- Galeri dokumentasi dan informasi tim.

## Teknologi

- Next.js 16.4.2 (App Router)
- React 19.3
- TypeScript
- Tailwind CSS 4
- Lucide React

## Menjalankan secara lokal

Persyaratan: Node.js yang kompatibel dengan Next.js 16 dan npm.

```bash
git clone https://github.com/Bagaas-ind/ac-sejuk-web.git
cd ac-sejuk-web
npm install
npm run dev
```

Buka http://localhost:3000.

## Perintah

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan development server |
| `npm run build` | Membuat production build |
| `npm run start` | Menjalankan production build |
| `npm run lint` | Menjalankan ESLint |

## Konfigurasi sebelum digunakan

Nomor WhatsApp tujuan saat ini ditetapkan sebagai konstanta `nomorWA` di `app/page.tsx`. Ganti dengan nomor resmi admin dalam format internasional tanpa tanda plus (contoh Indonesia diawali `62`) sebelum menerima permintaan pelanggan.

Harga dan daftar layanan juga didefinisikan langsung di source code. Verifikasi dan perbarui nilai tersebut sebelum website dipakai untuk penawaran nyata.

## Batasan dan privasi

- Form tidak menyimpan booking ke database dan tidak menyediakan dashboard admin; pengiriman hanya membuka WhatsApp dengan pesan yang sudah diisi.
- Pengguna tetap perlu menekan tombol kirim di aplikasi WhatsApp.
- Informasi nama, nomor telepon, alamat, dan catatan akan dimasukkan ke dalam draft pesan WhatsApp. Beri tahu pengguna dan tangani data tersebut sesuai kebijakan privasi layanan.
- Harga yang tampil merupakan nilai statis pada source code, bukan hasil kalkulasi penawaran otomatis.
- Pastikan foto dokumentasi dan aset visual memiliki izin penggunaan.

## Lisensi

Periksa lisensi aset foto dan materi pihak ketiga secara terpisah dari lisensi kode repository.
