# Lumière Dental — PHP & MySQL Deployment Guide (Hostinger / Shared Hosting)

## Directory Structure
- `index.php`, `about.php`, `treatments.php`, `doctor.php`, `gallery.php`, `contact.php`, `appointment.php`
- `includes/` — `config.php`, `database.php`, `functions.php`, `header.php`, `footer.php`
- `assets/css/` — `style.css`, `responsive.css`
- `assets/js/` — `theme.js`, `comparison.js`, `main.js`
- `assets/images/` — Local high-resolution imagery organized by section
- `database/database.sql` — MySQL schema for `appointments` and `contact_enquiries`

## Setup Steps
1. Create a MySQL database in hPanel / phpMyAdmin and import `database/database.sql`.
2. Open `includes/config.php` and set `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS` (or configure environment variables).
3. Replace demo clinic text/contact details in `includes/config.php` as needed.
4. Upload the contents of `lumiere-dental/` to `public_html/`. Requires PHP 8.0+ with `pdo_mysql`.
