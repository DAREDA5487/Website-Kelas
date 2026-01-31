# Setup Website Kelas 8H dengan Real-Time Synchronization

## Cara Menjalankan Website dengan Real-Time

### 1. Install Dependencies
```bash
npm install
```

### 2. Jalankan Server
```bash
npm start
```
Atau untuk development:
```bash
npm run dev
```

### 3. Buka Website
Buka browser dan akses: http://localhost:3000

## Cara Testing Real-Time

1. **Buka 2 browser berbeda** (atau 2 tab di browser yang sama)
2. **Login sebagai admin** di satu browser:
   - Username: `admin`
   - Password: `admin123`
3. **Buka website sebagai user biasa** di browser lain
4. **Tambah/edit/hapus data** di admin panel
5. **Lihat perubahan langsung** di browser user biasa tanpa perlu refresh!

## Fitur Real-Time

✅ **Struktur Kelas** - Perubahan langsung terlihat di semua user  
✅ **Anggota Kelas** - Tambah/hapus anggota langsung sync  
✅ **Jadwal Piket** - Update jadwal real-time  
✅ **Jadwal Pelajaran** - Perubahan langsung terlihat  
✅ **Pengumuman** - Pengumuman baru langsung muncul  

## Teknologi yang Digunakan

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js dengan Express
- **Real-Time**: Socket.IO
- **Storage**: In-memory storage (bisa diganti dengan database)

## Port Default

Server berjalan di port 3000. Untuk mengubah port:

```bash
PORT=8080 npm start
```

## Troubleshooting

### Jika Socket.IO tidak terhubung:
- Pastikan server sudah berjalan
- Cek console browser untuk error
- Pastikan tidak ada firewall yang blocking

### Jika data tidak sync:
- Refresh kedua browser
- Cek koneksi internet
- Pastikan server masih berjalan

## Catatan

- Data tersimpan di memory server, akan hilang jika server restart
- Untuk production, gunakan database seperti MongoDB atau PostgreSQL
- Website tetap berfungsi dengan localStorage jika server tidak tersedia
