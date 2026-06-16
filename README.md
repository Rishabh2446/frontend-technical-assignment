# Frontend Technical Assessment

## Project Overview

This project is a frontend admin dashboard built using Next.js, Material UI, Zustand, and DummyJSON APIs.

The application includes authentication, protected routes, users management, products management, search, filtering, pagination, and detailed views.

---

## Tech Stack

* Next.js
* Material UI (MUI)
* Zustand
* Axios
* DummyJSON API

---

## Features

### Authentication

* Login using DummyJSON Auth API
* Zustand state management
* Persisted authentication state
* Protected routes

### Users Module

* Users List
* Search Users
* Pagination
* User Details Page
* Responsive MUI Table

### Products Module

* Products List
* Search Products
* Category Filter
* Pagination
* Product Details Page
* Responsive MUI Cards

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

---

## Demo Credentials

Username: emilys

Password: emilyspass

---

## Zustand State Management

Zustand was chosen because:

* Lightweight and simple
* Minimal boilerplate
* Easy async action handling
* Easier to maintain than Redux for small-to-medium applications

---

## Performance Optimizations

* useMemo for derived values
* useCallback for event handlers
* API-side pagination using limit and skip
* Persisted authentication state using localStorage

---

## API Used

https://dummyjson.com

### Endpoints

Authentication:

* POST /auth/login

Users:

* GET /users
* GET /users/search
* GET /users/{id}

Products:

* GET /products
* GET /products/search
* GET /products/{id}

---

## Folder Structure

```txt
src/
 ├── app/
 ├── components/
 ├── services/
 └── store/
```
## LIVE URL 
https://frontend-technical-assignment-sigma.vercel.app/
