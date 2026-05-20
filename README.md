# Fauna in the Zoo - Multi Page Tailwind Version

Website statis mentah berdasarkan mockup "Fauna In The Zoo".

## Struktur Folder

```text
fauna-in-the-zoo-multipage-tailwind/
├── index.html
├── dashboard.html
├── habitats.html
├── schedule.html
├── manage.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── data.js
    │   ├── components.js
    │   ├── page.js
    │   └── login.js
    └── img/
```

## Cara Menjalankan

1. Extract ZIP.
2. Buka `index.html`.
3. Login bebas memakai username dan password apa saja.
4. Setelah login, akan pindah ke `dashboard.html`.

## Catatan

- Setiap menu sudah dipisah menjadi page sendiri:
  - `dashboard.html`
  - `habitats.html`
  - `schedule.html`
  - `manage.html`
- Login page sudah memakai background animasi.
- Data sementara memakai `localStorage`, jadi perubahan status dan tambah animal tetap tersimpan di browser.
- Tailwind masih memakai CDN, cocok untuk prototype/tugas.
