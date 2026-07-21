# 💱 Currency Converter Frontend

A modern, responsive currency converter built with **React**, **Vite**, **TypeScript**, and **Bootstrap**. The application integrates with a custom NestJS backend to perform both real-time and historical currency conversions.

## ✨ Features

* 🌍 Convert between supported currencies
* 📅 Historical currency conversion by date
* 🔄 Swap source and target currencies
* 🔍 Searchable currency dropdowns
* 📱 Fully responsive, mobile-first design
* ⚡ Fast and lightweight Vite application
* 🛡️ Graceful API error handling
* 💾 Conversion history stored in Local Storage
* 🗑️ Delete individual history items
* 🧹 Clear entire conversion history
* 🔎 Search conversion history
* 🎨 Modern Bootstrap UI

---

# Tech Stack

* React
* Vite
* TypeScript
* Bootstrap 5
* Bootstrap Icons
* React Router DOM
* Axios
* React Select
* React Hot Toast
* UUID

---

# Project Structure

```text
src
│
├── api
│   ├── axios.ts
│   └── currencyApi.ts
│
├── components
│   ├── common
│   ├── converter
│   └── history
│
├── hooks
├── layouts
├── pages
├── services
├── styles
├── types
├── utils
│
├── App.tsx
└── main.tsx
```

---

# Getting Started

## Prerequisites

* Node.js 18+
* npm

---

## Installation

Clone the repository:

```bash
git clone https://github.com/zaykhere/currency-converter-frontend
```

Navigate to the project:

```bash
cd currency-converter
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the project root.

```env
VITE_API_URL=http://localhost:3001/api
```

If your backend runs on another host or port, update the URL accordingly.

---

# Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

# Backend API

The frontend communicates with the following backend endpoints.

## Get Supported Currencies

```http
GET /api/currency/currencies
```

Returns all supported currencies used to populate the dropdowns.

---

## Convert Currency

```http
GET /api/currency/convert
```

Query Parameters

| Parameter | Description       |
| --------- | ----------------- |
| from      | Source currency   |
| to        | Target currency   |
| amount    | Amount to convert |

Example

```http
GET /api/currency/convert?from=USD&to=EUR&amount=100
```

---

## Historical Conversion

```http
GET /api/currency/historical
```

Query Parameters

| Parameter | Description                  |
| --------- | ---------------------------- |
| from      | Source currency              |
| to        | Target currency              |
| amount    | Amount                       |
| date      | Historical date (YYYY-MM-DD) |

Example

```http
GET /api/currency/historical?from=USD&to=EUR&amount=100&date=2020-01-01
```

---

# Error Handling

The application expects all backend errors to follow the format below.

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Amount must be greater than zero.",
  "timestamp": "2026-07-21T09:09:07.722Z"
}
```

Axios interceptors extract the `message` field and display it to the user in a consistent manner throughout the application.

---

# Conversion History

Every successful conversion is automatically saved in Local Storage.

Features include:

* View previous conversions
* Search by source or target currency
* Delete individual entries
* Clear all history

History is stored under the following key:

```text
currency_conversion_history
```

---

# Available Scripts

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Build production bundle

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

Run linting

```bash
npm run lint
```

---

# Responsive Design

The application is designed with a mobile-first approach and works across:

* Mobile phones
* Tablets
* Laptops
* Desktop browsers