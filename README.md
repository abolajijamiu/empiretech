# EmpireTech: Shopify Agency Website

A multi-page static website for a Shopify design and development agency, built on the Webix HTML template (Bootstrap 5 + jQuery).

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Home: hero, services, process, featured work, stats, reviews, care plans, FAQ, blog, CTA |
| `about.html` | Story, timeline, values, team |
| `services.html` | Six Shopify services in detail, toolkit, process |
| `work.html` | Portfolio grid with industry filters |
| `case-study.html` | Example case study (Northwear) |
| `pricing.html` | Fixed-price build packages and monthly care plans (monthly/annual toggle) |
| `blog.html` / `blog-post.html` | Blog listing and article template |
| `contact.html` | Quote form (`?service=` pre-selects a service) and contact details |
| `privacy.html`, `terms.html`, `404.html` | Legal and error pages |

## Assets

- `assets/css/style.css`, `responsive.css`: original template styles
- `assets/css/empire.css`: EmpireTech branding, mobile menu and the extra page layouts
- `assets/js/empire.js`: mobile menu, portfolio filters, contact-page counter, `?service=` prefill
- `assets/img/*.svg`: placeholder artwork (store mockups, client logos, avatars, blog covers)

## Before going live: replace the placeholders

- Contact details are live: `info@deempiretech.com` and Instagram `@theempiretechnology`. Forms send to that address via `contact.php` / `subs.php`.
- **Content:** team members, client logos, testimonials, case studies, stats and prices are examples. Replace them with your real ones.
- **Images:** swap the SVGs in `assets/img/` for real screenshots and photos (keep the file names or update the `src`).

## Forms

The quote and newsletter forms post to `contact.php` / `subs.php` through AJAX, so the site needs a host with PHP and `mail()` enabled (most cPanel hosts). On static-only hosts such as GitHub Pages or Netlify, point the forms at a form service like Formspree instead.

## Deploying to Hostinger (deempiretech.com)

1. In hPanel, open **Websites → deempiretech.com → File Manager** and go into `public_html`. Delete the default `default.php` / `index.php` if present.
2. Upload `deempiretech-site.zip` and choose **Extract** so that `index.html` sits directly inside `public_html`.
3. Under **Emails**, create the mailbox `info@deempiretech.com` so form emails have somewhere to land.
4. Under **Security → SSL**, make sure SSL is active. `.htaccess` redirects everything to `https://deempiretech.com`.
5. Test the contact form, then submit `https://deempiretech.com/sitemap.xml` in Google Search Console.

To rebuild the zip after changes: `git archive -o deempiretech-site.zip HEAD -- . ':!README.md'`

## Local preview

```bash
php -S localhost:8000
```
