# 📚 BookNest – Online Book Store (Flask + React)

BookNest, Flask tabanlı RESTful backend ve React tabanlı modern frontend kullanılarak geliştirilmiş, 
JWT tabanlı kimlik doğrulama ve rol bazlı yetkilendirme içeren bir online kitap satış platformudur.

---

## 🚀 Özellikler

### 👤 Kullanıcı
- Kullanıcı kayıt & giriş (JWT Authentication)
- Kitapları listeleme ve detay görüntüleme
- Favori kitap ekleme ve listeleme
- Stripe test ortamı ile ödeme simülasyonu

### 🛠 Admin
- Rol bazlı yetkilendirme (`admin`)
- Kitap ekleme, silme ve güncelleme (CRUD)

---

## 🧱 Kullanılan Teknolojiler

### Backend
- Python
- Flask
- Flask-JWT-Extended
- Flask-SQLAlchemy
- PostgreSQL / SQLite
- Stripe API

### Frontend
- React
- React Router
- Axios
- Stripe.js

---

## 📁 Proje Yapısı

BookNest/
├── app/
│ ├── routes/
│ ├── models.py
│ ├── init.py
│ └── ...
├── migrations/
├── run.py
├── config.py
├── requirements.txt
└── booknest-frontend/
├── src/
├── public/
└── package.json

yaml
Kodu kopyala

---

## ⚙️ Kurulum

### Backend

```bash
# 📚 BookNest

Küçük bir online kitap uygulaması: Flask tabanlı backend ve React tabanlı frontend içerir. JWT ile kimlik doğrulama, rol bazlı yetkilendirme, favoriler ve Stripe test ödemeleri desteklenir.

---

## Özellikler
- Kullanıcı kayıt/giriş (JWT)
- Kitap listeleme ve detay
- Favori kitaplar
- Rol bazlı admin işlemleri (kitap CRUD)
- Stripe test ödeme entegrasyonu

---

## Teknolojiler
- Backend: Python, Flask, Flask-JWT-Extended, Flask-SQLAlchemy
- Veri tabanı: SQLite (geliştirme) / PostgreSQL (opsiyonel)
- Frontend: React, Axios, React Router

---

## Hızlı Kurulum (Windows)

1. Python sanal ortam oluşturup bağımlılıkları yükleyin:

```powershell
cd BookNest
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

2. Konfigürasyon
- Gerekli ayarlar `config.py` içinde veya ortam değişkenleriyle sağlanır (ör. `SECRET_KEY`, `DATABASE_URL`, `STRIPE_API_KEY`).

3. Veritabanı ve migrations (projeye bağlı olarak):

```powershell
# Eğer Alembic/Flask-Migrate kullanıldıysa
flask db upgrade
```

4. Uygulamayı çalıştırın:

```powershell
python run.py
```

5. Frontend (ayrı terminalde):

```powershell
cd booknest-frontend
npm install
npm start
```

---

## Admin Kullanıcı Oluşturma (örnek)

Flask shell veya bir script ile kolayca admin oluşturabilirsiniz:

```python
from app import db
from app.models import User
admin = User(username="admin", role="admin")
admin.set_password("admin123")
db.session.add(admin)
db.session.commit()
```

---

## Örnek Test Kartı (Stripe)

- Kart No: 4242 4242 4242 4242
- Son kullanma: herhangi bir geçerli tarih
- CVC: 123

---

## Temel API Örnekleri
- `POST /auth/register` — kullanıcı kayıt
- `POST /auth/login` — giriş (JWT al)
- `GET /books` — kitap listesi
- `POST /books/favorites` — favoriye ekle
- `GET /books/favorites` — favoriler
- `POST /admin/books` — kitap ekle (admin)

---

## Proje Yapısı (özet)
- `app/` — backend kaynak kodu ([app/models.py](app/models.py), [app/routes](app/routes))
- `run.py` — uygulama giriş noktası
- `config.py` — konfigürasyon
- `requirements.txt` — Python bağımlılıkları
- `booknest-frontend/` — React frontend

---
