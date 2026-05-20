# OpenJob RESTful API V1 — Panduan Setup & Testing

## Prasyarat

| Software | Versi Minimum |
|----------|---------------|
| Node.js | v22 LTS |
| PostgreSQL | 14+ |
| npm | 10+ |
| Postman *(opsional)* | 9+ |

---

## 1. Setup Project (One-Time)

### 1.1 Install Dependencies

```bash
npm install
```

### 1.2 Konfigurasi Environment

Copy template lalu ubah kredensial PostgreSQL sesuai milik kamu:

```bash
cp .env.example .env
```

Edit `.env` — **yang perlu diubah hanya kredensial database:**

```env
PGUSER=postgres
PGPASSWORD=password_kamu_di_sini
```

### 1.3 Setup Otomatis (Database + Migrations)

Cukup jalankan satu perintah ini — database akan dibuat otomatis dan migrasi dijalankan:

```bash
npm run setup
```

Output yang diharapkan:
```
 Database "openjob" created
 Running migrations...
 Migrations complete

 Ready! Run: npm run start:dev
```

---

## 2. Menjalankan Server

### Development (auto-reload)

```bash
npm run start:dev
```

### Production

```bash
npm run start
```

Verifikasi server berjalan:

```bash
curl http://localhost:3000
# Response: {"status":"success","message":"OpenJob API Running"}
```

---

## 3. Testing dengan Newman (CLI)

### 3.1 Bersihkan Database (Opsional — untuk fresh run)

```bash
node -e "
require('dotenv').config();
const { Pool } = require('pg');
const pool = new Pool();
async function clean() {
  await pool.query('DELETE FROM bookmarks');
  await pool.query('DELETE FROM applications');
  await pool.query('DELETE FROM jobs');
  await pool.query('DELETE FROM companies');
  await pool.query('DELETE FROM categories');
  await pool.query('DELETE FROM authentications');
  await pool.query('DELETE FROM users');
  await pool.end();

}
clean();
"
```

### 3.2 Jalankan Test

Pastikan server sudah berjalan di terminal lain, lalu:

```bash
npx newman run "src/collection/[271] OpenJob API Test V1.postman_collection.json" -e "src/collection/OpenJob API.postman_environment.json"
```

### 3.3 Hasil yang Diharapkan

```
┌─────────────────────────┬──────────────────┬──────────────────┐
│ │ executed │ failed │
├─────────────────────────┼──────────────────┼──────────────────┤
│ iterations │ 1 │ 0 │
│ requests │ 113 │ 0 │
│ test-scripts │ 224 │ 0 │
│ prerequest-scripts │ 135 │ 0 │
│ assertions │ 297 │ 0 │
└─────────────────────────┴──────────────────┴──────────────────┘
```

### 3.4 Opsi Tambahan Newman

```bash
# Dengan reporter HTML
npx newman run "src/collection/[271] OpenJob API Test V1.postman_collection.json" \
  -e "src/collection/OpenJob API.postman_environment.json" \
  --reporters cli,json \
  --reporter-json-export results.json

# Dengan delay antar request (jika server lambat)
npx newman run "src/collection/[271] OpenJob API Test V1.postman_collection.json" \
  -e "src/collection/OpenJob API.postman_environment.json" \
  --delay-request 100

# Timeout lebih lama
npx newman run "src/collection/[271] OpenJob API Test V1.postman_collection.json" \
  -e "src/collection/OpenJob API.postman_environment.json" \
  --timeout-request 15000
```

---

## 4. Testing dengan Postman Desktop

### 4.1 Import Collection & Environment

1. Buka **Postman Desktop**
2. Klik tombol **Import** (pojok kiri atas)
3. Drag & drop atau browse 2 file dari `src/collection/`:
   - `[271] OpenJob API Test V1.postman_collection.json`
   - `OpenJob API.postman_environment.json`
4. Klik **Import**

### 4.2 Pilih Environment

1. Di pojok kanan atas, klik dropdown environment
2. Pilih **"OpenJob API"**

### 4.3 Run Collection (Automated)

1. Klik kanan pada collection **"[271] OpenJob API Test V1"**
2. Pilih **"Run collection"**
3. Pastikan:
   - Environment: **OpenJob API**
   - Iterations: **1**
   - Delay: **0 ms** (atau 100ms jika perlu)
4. Klik **"Run [271] OpenJob API Test V1"**
5. Tunggu hingga selesai — semua test harus hijau

### 4.4 Run Manual (Per Request)

1. Expand collection di sidebar kiri
2. Pilih request yang ingin ditest
3. Pastikan environment **"OpenJob API"** aktif
4. Klik **Send**
5. Lihat tab **"Tests"** di response panel untuk hasil assertion

> **Penting:** Jangan ubah urutan collection. Beberapa request bergantung pada data yang dibuat oleh request sebelumnya (setup scripts menyimpan ID ke environment variables).

---

## 5. Troubleshooting

| Masalah | Solusi |
|---------|--------|
| `ECONNREFUSED` | Pastikan server berjalan di port 3000 |
| `relation does not exist` | Jalankan `npx node-pg-migrate up` |
| `duplicate key` / data konflik | Bersihkan database (lihat langkah 3.1) |
| `401 Unauthorized` pada protected route | Pastikan menjalankan dari awal collection (login dulu) |
| Port 3000 sudah dipakai | Kill proses: `npx kill-port 3000` atau ganti PORT di .env |

---

## 6. Struktur Test Collection

| Folder | Tipe | Jumlah Test |
|--------|------|-------------|
| [Mandatory] Users | Wajib | Register, Get by ID |
| [Mandatory] Companies | Wajib | CRUD + Auth check |
| [Mandatory] Categories | Wajib | CRUD + Auth check |
| [Mandatory] Jobs | Wajib | CRUD + Search + Filter |
| [Mandatory] Applications | Wajib | CRUD + Auth check |
| [Mandatory] Bookmarks | Wajib | CRUD + Auth check |
| [Mandatory] Authentications | Wajib | Login, Refresh, Logout |
| [Opsional] Profile | Opsional | Profile, Applications, Bookmarks |

---

## Quick Start (Copy-Paste)

```bash
# Terminal 1 — Server
npm run start:dev

# Terminal 2 — Test
npx newman run "src/collection/[271] OpenJob API Test V1.postman_collection.json" -e "src/collection/OpenJob API.postman_environment.json"
```
