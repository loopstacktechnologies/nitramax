# Nitramax Water Technology Website

A fast, static multi-page website for a Gujarat water and wastewater equipment manufacturer.

## Stack

- HTML5, CSS and vanilla JavaScript
- JSON product data in `products.json`
- PHP mail handler in `contact.php`
- Static hosting or cPanel

## Run locally

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/`.

## Site content

The public Nitramax Water Technology details are already applied:

- Company: Nitramax Water Technology
- Established: 2017
- Address: 158, Mahalaxmi Estate, Opp Anand Hotel, Nr. Sarkhej Sanad Cross Road, Sarkhej, Ahmedabad - 382210
- Phone: +91 88496 98317 and +91 90676 09978
- Email: info@nitramax.in

Before launch, replace the generated placeholder brochure and product illustrations, verify the two public phone numbers, and confirm the Google Map location.

## Contact form

`contact.php` uses PHP `mail()`. Replace `info@nitramax.in`, then configure PHP mail or SMTP in cPanel. For Vercel or plain static hosting, point the forms to a hosted form provider or deploy a serverless mail endpoint; the PHP file is intended for cPanel.

The form includes HTML validation and a hidden honeypot field.

## Deploy to cPanel

1. Replace all placeholders.
2. Upload workspace files to `public_html`.
3. Confirm PHP mail is enabled.
4. Use HTTPS and set canonical domain placeholders.
5. Upload the approved brochure and final product images.

## Deploy to Vercel

1. Push the workspace to a Git repository.
2. Import it in Vercel.
3. Keep static HTML and JSON files at the project root.
4. Replace the PHP contact form with a serverless or hosted form service.
5. Set production domain URLs in metadata and sitemap files.

## Performance

- Keep final hero and product images in WebP format where practical.
- Use real width and height attributes.
- Lazy-load below-the-fold images.
- Keep new JavaScript small and deferred.
