# Thalaivar Oil

A responsive coconut oil storefront designed and developed by [Murali Sugumar](https://muralisugumar.com/) · [@muralisugumar](https://github.com/muralisugumar).

[Live preview](https://muralisugumar.github.io/thalaivar-oil/) · [Product preview](https://muralisugumar.github.io/thalaivar-oil/product.html?pack=1) · [Official store](https://www.thalaivaroil.com/)

## Shopping experience

Visitors can compare prices per 100 ml, explore the production process and usage guide, select a pack and save quantities in a local bag. The mobile layout includes a right-side navigation drawer and a bottom sheet for the bag. Motion respects reduced-motion preferences.

This is a static storefront preview. Checkout and payment take place on the official store. The local bag does not transfer to Wix. Shoppers must select quantities again there. This project does not store payment information or process orders.

## Run locally

Use a static HTTP server from the repository root. No build step or package installation is required.

```sh
python3 -m http.server 8194 --bind 127.0.0.1
```

Open http://127.0.0.1:8194/ with JavaScript enabled.

## Maintain the site

- `index.html` and `product.html` load the shared storefront.
- `shop.js` contains the catalogue, store links, copy, social links, announcements, navigation and local bag logic.
- `style.css` contains layout, typography, animation and responsive rules. Mobile navigation starts at 740 px and below.
- `assets/` contains the supplied AVIF photographs and logo. The 200 ml and 1 litre catalogue images use the official store CDN with local fallbacks.

| Pack query | Size | Listed price | Regular price |
| --- | --- | ---: | ---: |
| ?pack=0 | 200 ml | ₹149 | ₹229 |
| ?pack=1 | 500 ml | ₹299 | ₹349 |
| ?pack=2 | 500 ml | ₹299 | ₹359 |
| ?pack=3 | 1 litre | ₹529 | ₹649 |

Both 500 ml entries correspond to distinct official store URLs. Keep the order of the pack data, volume calculations, image mapping and purchase links aligned. Review the displayed savings and price-specific calls to action after pricing changes. Prices, shipping terms and availability are not synchronised with the store. Confirm these details with the business before commercial use.

## Deployment and checks

GitHub Pages serves the root of the main branch. Keep internal links relative to the project directory. Push changes to main and check the Pages deployment before sharing the preview.

Check each pack link, quantity adjustments, subtotal, removal, mobile drawer, keyboard dismissal and announcement pause. Verify the official store destinations without placing an order.

## Credits

UI/UX design and front-end development by **Murali Sugumar**. Thalaivar Oil branding and product photography belong to their respective owners.
