# Productly — Product Catalog

A responsive product catalog built with React, Vite, React Router and the DummyJSON API.

## Features
- Fetches products from DummyJSON API
- Responsive navbar, hero section and product grid
- Loading skeleton while products are being fetched
- Search products by title (including navbar search)
- Filter by category, including **All**
- Minimum and maximum price filters
- Dedicated product details route with image, price, description, category, brand and rating
- Empty, loading and error states
- Reusable components and responsive CSS

## Tech Stack
- React 18
- Vite
- React Router DOM
- CSS
- Lucide React icons
- [DummyJSON Products API](https://dummyjson.com/docs/products)

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Sayeb-senu/product-catalog-react.git
cd product-catalog-react
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

Open the local URL shown in your terminal (usually http://localhost:5173).

### 4. Create a production build
```bash
npm run build
npm run preview
```

## Project Structure
```
product-catalog-react/
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── components/
    │   ├── Filters.jsx
    │   ├── Footer.jsx
    │   ├── Hero.jsx
    │   ├── Navbar.jsx
    │   ├── ProductCard.jsx
    │   └── Skeleton.jsx
    ├── pages/
    │   ├── Home.jsx
    │   └── ProductDetails.jsx
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## API
- All products: `https://dummyjson.com/products?limit=100`
- Product details: `https://dummyjson.com/products/:id`

## Submission
GitHub: https://github.com/Sayeb-senu/product-catalog-react
