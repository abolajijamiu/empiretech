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

- **Contact details:** `hello@empiretech.com`, `+1 (555) 012-3456` and the address line (in every page footer, `contact.html` and the FAQ card)
- **Form recipient:** `$to` and `$fromEmail` in `contact.php` and `subs.php`
- **Social links:** the `href="#"` links in the footer and on the team cards
- **Content:** team members, client logos, testimonials, case studies, stats and prices are examples. Replace them with your real ones.
- **Images:** swap the SVGs in `assets/img/` for real screenshots and photos (keep the file names or update the `src`).

## Forms

The quote and newsletter forms post to `contact.php` / `subs.php` through AJAX, so the site needs a host with PHP and `mail()` enabled (most cPanel hosts). On static-only hosts such as GitHub Pages or Netlify, point the forms at a form service like Formspree instead.

## Local preview

```bash
php -S localhost:8000
```
