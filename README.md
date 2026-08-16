# Borhan Side Website

A static HTML/CSS/JavaScript website ready for GitHub Pages.

## Main Files

- `index.html` — website structure
- `styles.css` — black, light gray and gray-wood design
- `products.js` — product database
- `script.js` — category filters, search, sorting, mobile menu and contact form
- `assets/logo.png` — Borhan Side logo
- `assets/gray-wood-texture.jpg` — gray wood background texture
- `assets/products/` — product images

## Add a Product Manually

Open `products.js` and add a new object inside `window.BORHAN_PRODUCTS`.

Example:

```js
{
  id: 13,
  name: "New Shoe",
  category: "athletic-shoes",
  price: 40,
  image: "assets/products/new-shoe.jpg",
  description: "Short product description.",
  badge: "New"
}
```

Then put `new-shoe.jpg` inside `assets/products/`.

## Categories

Use exactly one of these category names:

- `sportswear`
- `athletic-shoes`
- `casual-shoes`
- `formal-shoes`
- `shorts`
- `socks`

## GitHub Pages

1. Create a GitHub repository.
2. Upload all files and folders from this project.
3. Open repository Settings.
4. Open Pages.
5. Choose the main branch and root folder.
6. Save and wait for GitHub to publish the site.

## Contact Details

Before publishing, edit the WhatsApp number, email address and Instagram username inside `index.html`.
