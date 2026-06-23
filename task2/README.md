# LUXE — Premium Fashion & Lifestyle

LUXE is a luxury, responsive e-commerce landing page and storefront designed for premium accessories, timepieces, footwear, and apparel. Built with semantic HTML5, Bootstrap 5, and modern Vanilla JavaScript, the page showcases a curated, high-end shopping experience with interactive elements and premium dark/light themes.

---

## ✦ Key Features

- **Double-Mode Theme Toggle**: High-contrast, custom-tailored dark and light mode themes (persists in `localStorage`).
- **Interactive Shopping Cart**: Add items directly from the grid or through the Quick View modal. Subtotals and item counts automatically recalculate.
- **Deduplicated Cart Entries**: Grid card names and Quick View databases are fully synchronized to prevent duplicate line items.
- **Product Collection Filter**: Smooth transition filter tabs dynamically toggle product categories without page reloads.
- **Search Overlay & Suggestions**: Fully immersive full-screen search drawer with auto-suggest tags.
- **Persistent States**: Closing the announcement bar uses session storage persistence (`sessionStorage`) to keep the header clean during active browsing sessions.
- **Dynamic Countdown Timer**: An elegant midnight sale countdown timer utilizing HSL gold accents.
- **Testimonials & Review Slider**: Custom testimonial carousel with auto-play, pause-on-hover, dot controls, and mobile touch-swipe support.
- **Newsletter Subscription validation**: Safe client-side input validation and error feedback with mock asynchronous submission loader.
- **Premium Aesthetics**: Curated color palettes, fluid typography, subtle animations (via Intersection Observer API), and custom ripple and hover states.

---

## 📁 Directory Structure

```text
task2/
├── index.html               # Main page layout & semantic structure
├── README.md                # Project documentation & configuration guide
└── assets/
    ├── css/
    │   └── style.css        # Premium styling, variables, dark/light themes
    ├── js/
    │   └── main.js          # Cart logic, overlay triggers, validations
    └── images/
        ├── hero_banner.png  # Header background image
        ├── product1.png     # Leather Tote Bag asset
        ├── product2.png     # Minimalist Sneakers asset
        ├── product3.png     # Prestige Timepiece asset
        └── product4.png     # Silk Emerald Scarf asset
```

---

## 🚀 How to Run Locally

Since the project uses absolute/relative assets and dynamic script queries, it is recommended to run the storefront on a local development server.

### Option 1: Python (Recommended)
If you have Python installed, execute the following command in the project root directory:
```bash
python -m http.server 8080
```
Then, navigate to: [http://localhost:8080](http://localhost:8080)

### Option 2: Node.js (npx)
If you have Node.js installed, start a server using:
```bash
npx http-server -p 8080
```
Then, navigate to: [http://localhost:8080](http://localhost:8080)

---

## 📍 Store Information

- **Company Location**: LUXE India Store
- **Store Address**: Sector 32, Chandigarh, India
- **Concierge Helpline**: +91 7681987265
- **Support Email**: hello@luxestore.com
