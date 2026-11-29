# Playwright Tests

Repository ini berisi pengujian otomatis aplikasi SauceDemo menggunakan Playwright.

## Cara Menjalankan Pengujian di Lokal

### 1. Instal Dependencies

```bash
npm install
```

### 2. Instal Browser Playwright

```bash
npx playwright install
```

### 3. Jalankan Seluruh Pengujian

```bash
npx playwright test
```

### 4. Jalankan Pengujian Berdasarkan Browser

**Chromium:**

```bash
npx playwright test --project=chromium
```

**Firefox:**

```bash
npx playwright test --project=firefox
```

**WebKit:**

```bash
npx playwright test --project=webkit
```

### 5. Melihat HTML Report

```bash
npx playwright show-report
```

## Struktur Folder

```text
pw-saucedemo/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── InventoryPage.js
│   └── LoginPage.js
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── login.spec.js
│   ├── checkout.spec.js
│   ├── problem-user.spec.js
│   └── fixtures.js
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Status Workflow

![Playwright Tests](https://github.com/khairunnisanaylazulvita30/pw-saucedemo-6304240008/actions/workflows/playwright.yml/badge.svg)
