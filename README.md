# RG Ecoprint Backend (NestJS)

Backend service untuk aplikasi **RG Ecoprint**, dibangun menggunakan kerangka kerja **NestJS** dengan arsitektur MVC (Model-View-Controller), validasi DTO, dan penanganan *error* untuk mendukung manajemen katalog produk secara *real-time*.

## 🚀 Fitur Utama
- **RESTful API CRUD Permanen:** Mengelola data produk (Create, Read, Update, Delete) yang tersimpan langsung ke basis data PostgreSQL melalui **Prisma Client**.
- **Query Statistik Lanjutan:** Menyediakan endpoint statistik (`GET /products/stats/count`) untuk menghitung total produk tersimpan secara *real-time*.
- **PrismaService Provider:** Integrasi siklus hidup koneksi basis data (`OnModuleInit` & `OnModuleDestroy`) melalui `PrismaModule` global.
- **DTO Validation & Error Handling:** Menggunakan `class-validator`, `class-transformer`, dan pengecualian standar NestJS (`NotFoundException`) untuk validasi input dan respons API yang konsisten.
- **CORS Enabled:** Diaktifkan untuk mendukung integrasi penuh dengan frontend berbasis React / Vite (`rg-ecoprint-frontend`).

## 🛠️ Teknologi yang Digunakan
- **Node.js** & **TypeScript**
- **NestJS Framework**
- **PostgreSQL** (via Laragon / server lokal)
- **Prisma ORM** (`prisma` & `@prisma/client`)
- **Class Validator & Class Transformer**

---

## ⚙️ Cara Menjalankan Proyek

1. **Clone repository ini:**
   ```bash
   git clone [https://github.com/najwaa-a/rg-ecoprint-backend.git](https://github.com/najwaa-a/rg-ecoprint-backend.git)
   cd rg-ecoprint-backend

2. **Installdependencies:**
   ```bash
   npm install

3. **Jalankan server dalam mode *development*:**
   ```bash
   npm run start:dev

4. Server akan berjalan secara lokal di port `http://localhost:3000`.

---

## 🧪 Dokumentasi Endpoint API

Base URL: `http://localhost:3000/products`

| Method | Endpoint | Deskripsi |
| --- | --- | --- |
| **GET** | `/products` | Menampilkan seluruh daftar produk. |
| **GET** | `/products/:id` | Mencari produk spesifik berdasarkan ID. |
| **POST** | `/products` | Menambahkan produk baru (dengan validasi DTO). |
| **PATCH** | `/products/:id` | Memperbarui data produk berdasarkan ID. |
| **DELETE** | `/products/:id` | Menghapus produk dari sistem berdasarkan ID. |

---

## 👩‍💻 Identitas

* **Najwa Areefa Ghaisani** (103122400028)
```
