# My Nutrition Basket — Responsive Website (Starter)

This is a **simple, responsive static website** inspired by the feel of `milletamma.com`.

✅ Mobile hamburger menu (top-left)  
✅ Pages: Home, About Us, Contact Us  
✅ No build tools, no frameworks — easy to host anywhere (cPanel / Netlify / GitHub Pages)

---

## 1) Run locally

### Option A (easiest)
Just open `index.html` in Chrome.

### Option B (recommended: local server)
From this project folder, run:

```bash
python -m http.server 8000
```

Then open:
- http://localhost:8000

---

## 2) Host on your domain

### If you have cPanel / shared hosting
1. Login to cPanel
2. Open **File Manager**
3. Go to **public_html/**
4. Upload all files/folders from this project (index.html, about.html, contact.html, assets/)
5. Done ✅

### If you want simple hosting
- **Netlify**: drag-and-drop the project folder (or the zip) into Netlify
- **GitHub Pages**: push to GitHub and enable Pages

---

## 3) Customise content

- Change brand text in HTML header (search for `MY NUTRITION BASKET`)
- Replace placeholder images:
  - `assets/product-placeholder.svg` (replace with your real product photos)
- Edit About Us content in `about.html`
- Edit Contact details in `contact.html`

---

## 4) Next upgrades (when ready)
- Real product listing + categories
- Add to cart + checkout
- Admin panel to manage products
- Payments (Razorpay) + order tracking
