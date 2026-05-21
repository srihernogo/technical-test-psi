# Technical Test App

Aplikasi E-Commerce dengan API checkout, authentication JWT, dan UI React + Ant Design.

## Struktur

```
app/
├── backend/           # Spring Boot API
│   ├── docker-compose.yml  # PostgreSQL container
│   ├── pom.xml
│   └── src/
├── frontend/          # Next.js + React + TypeScript + Ant Design
│   ├── package.json
│   └── pages/
└── README.md
```

## Fitur

1. **Checkout API** - Hitung diskon voucher dan points
2. **Auth API** - Login/Logout, JWT di HttpOnly Cookie, Refresh Token
3. **Random User List** - Fetch dari randomuser.me, dengan search & filter
4. **Array Manipulation** - Gabungkan 3 array secara dinamis
5. **Database** - PostgreSQL dengan schema user & company

## Jalankan Aplikasi

### 1. Start PostgreSQL (di folder backend)

```powershell
cd backend
docker compose up
```

PostgreSQL akan start di `localhost:5432` dan otomatis import `schema.sql`.

### 2. Jalankan Backend (di folder backend, terminal baru)

```powershell
cd backend
mvn spring-boot:run
```

Backend akan start di `http://localhost:8080`.

### 3. Jalankan Frontend (di folder frontend, terminal baru)

```powershell
cd frontend
npm install
npm run build
npm run dev
```

Frontend start browser `http://localhost:3000`.

## API Endpoints

| Method | Endpoint          | Deskripsi |
|--------|-------------------|-----------|
| POST   | `/checkout`       | Hitung checkout dengan voucher |
| POST   | `/auth/login`     | Login & set JWT cookie |
| POST   | `/auth/logout`    | Logout & hapus cookie |
| GET    | `/auth/me`        | Ambil data user dari token |
| POST   | `/auth/refresh`   | Refresh access token |

## Tech Stack

- **Backend**: Java 17, Spring Boot 3.2, PostgreSQL 16
- **Frontend**: Next.js 14, React 18, TypeScript, Ant Design 5
- **Database**: PostgreSQL 16 (Docker)

## Testing dengan Postman

### Prasyarat
- Backend sudah running di `http://localhost:8080`
- PostgreSQL sudah running dengan schema terimport

### 1. POST /checkout - Hitung Checkout dengan Voucher

**Request:**
```
POST http://localhost:8080/checkout
Content-Type: application/json

{
  "item_id": "item-001",
  "item_price": 5000000,
  "use_voucher": true,
  "voucher_code": "DISKON50"
}
```

**Response (200 OK):**
```json
{
  "original_price": 5000000,
  "discount_amount": 2500000,
  "final_price": 2500000,
  "points_earned": 50000,
  "voucher_applied": true
}
```

**Contoh tanpa voucher:**
```
{
  "item_id": "item-002",
  "item_price": 1000000,
  "use_voucher": false,
  "voucher_code": ""
}
```

**Response:**
```json
{
  "original_price": 1000000,
  "discount_amount": 0,
  "final_price": 1000000,
  "points_earned": 0,
  "voucher_applied": false
}
```

---

### 2. POST /auth/login - Login & Set JWT Cookie

**Request:**
```
POST http://localhost:8080/auth/login
Content-Type: application/json

{
  "username": "john_doe"
}
```

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "username": "john_doe"
}
```

**Headers Response:**
```
Set-Cookie: app-token=eyJhbGciOiJIUzI1NiJ9...; Path=/; HttpOnly; Max-Age=900
```

**Catatan:** Cookie akan otomatis disimpan oleh Postman jika opsi "Auto follow redirects" aktif.

---

### 3. GET /auth/me - Ambil Data User dari Token

**Request:**
```
GET http://localhost:8080/auth/me
```

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "username": "john_doe"
}
```

**Jika token tidak ada/invalid (401 Unauthorized):**
```
```

**Catatan:** Cookie `app-token` harus ada dari login sebelumnya.

---

### 4. POST /auth/refresh - Refresh Access Token

**Request:**
```
POST http://localhost:8080/auth/refresh
```

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "username": "john_doe"
}
```

**Catatan:** Cookie akan diperbarui dengan token baru.

---

### 5. POST /auth/logout - Logout & Hapus Cookie

**Request:**
```
POST http://localhost:8080/auth/logout
```

**Response (204 No Content):**
```
(no body)
```

**Catatan:** Cookie `app-token` akan dihapus (Max-Age=0).

---

## Cara Test Langsung di Browser

### 1. Jalankan Aplikasi

- Backend:
  ```powershell
  cd backend
  docker compose up
  ```
- Backend (terminal baru):
  ```powershell
  cd backend
  mvn spring-boot:run
  ```
- Frontend (terminal baru):
  ```powershell
  cd frontend
  npm install
  npm run dev
  ```
- Buka `http://localhost:3000`

### 2. Test UI

#### Checkout API
- Isi `Item ID` (misal `item-001`)
- Isi `Harga Barang` (misal `5000000`)
- Aktifkan `Gunakan Voucher`
- Isi `Voucher Code` dengan `DISKON50`
- Klik `Hitung Checkout`

Hasil akan muncul di bawah form.

#### Auth API
- Masukkan username, misal `john_doe`
- Klik `Login`
- Klik `Cek Me` untuk ambil data user
- Klik `Refresh Token` untuk perbarui JWT
- Klik `Logout` untuk menghapus session

#### Random User List
- Cari dengan nama/email/alamat/telepon
- Klik `+ New Data` untuk memuat ulang data

### 3. Test API dengan contoh langsung

#### POST /checkout

```bash
curl -X POST http://localhost:8080/checkout \
  -H "Content-Type: application/json" \
  -d '{
    "item_id": "item-001",
    "item_price": 5000000,
    "use_voucher": true,
    "voucher_code": "DISKON50"
  }'
```

#### POST /auth/login

```bash
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john_doe"}' \
  -c cookies.txt
```

#### GET /auth/me

```bash
curl http://localhost:8080/auth/me \
  -b cookies.txt
```

#### POST /auth/refresh

```bash
curl -X POST http://localhost:8080/auth/refresh \
  -b cookies.txt -c cookies.txt
```

#### POST /auth/logout

```bash
curl -X POST http://localhost:8080/auth/logout \
  -b cookies.txt
```

## Import Postman Collection

File Postman siap di folder `app`:
- `Technical Test App.postman_collection.json`

Import file ini di Postman untuk menjalankan request contoh secara otomatis.


## Catatan

- Backend menggunakan environment variables (default: localhost)
- Frontend expect backend di `http://localhost:8080`
- CORS sudah dikonfigurasi untuk frontend di `http://localhost:3000`
- Database schema berisi dummy data user & company untuk testing SQL JOIN
