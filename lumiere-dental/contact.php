<?php
declare(strict_types=1);

$currentPage = 'contact';
$pageTitle = 'Contact — Lumière Dental';
$pageDescription = 'Reach Lumière Dental at 418 Sterling Avenue, New Delhi, India or send an enquiry online.';

require_once __DIR__ . '/includes/config.php';
require_once __DIR__ . '/includes/database.php';
require_once __DIR__ . '/includes/functions.php';

$errors = [];
$successMessage = '';
$formData = [
    'name' => '',
    'phone' => '',
    'email' => '',
    'subject' => '',
    'message' => '',
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!verify_csrf_token($_POST['csrf_token'] ?? null)) {
        $errors[] = 'Security verification failed. Please reload the page and try again.';
    }

    $spamError = check_form_spam_protection($_POST, 'contact');
    if ($spamError !== null) {
        $errors[] = $spamError;
    }

    $formData['name'] = clean_input($_POST['name'] ?? '', 120);
    $formData['phone'] = clean_input($_POST['phone'] ?? '', 32);
    $formData['email'] = clean_input($_POST['email'] ?? '', 160);
    $formData['subject'] = clean_input($_POST['subject'] ?? '', 180);
    $formData['message'] = clean_input($_POST['message'] ?? '', 2000);

    if (mb_strlen($formData['name']) < 2) {
        $errors[] = 'Please enter your full name.';
    }
    if (!is_valid_phone($formData['phone'])) {
        $errors[] = 'Please enter a valid contact phone number.';
    }
    if (!is_valid_email($formData['email'])) {
        $errors[] = 'Please enter a valid email address.';
    }
    if (mb_strlen($formData['subject']) < 3) {
        $errors[] = 'Please provide a brief subject for your enquiry.';
    }
    if (mb_strlen($formData['message']) < 10) {
        $errors[] = 'Please enter a message of at least 10 characters.';
    }

    if (empty($errors)) {
        try {
            $pdo = get_db_connection();
            $stmt = $pdo->prepare(
                'INSERT INTO contact_enquiries (name, phone, email, subject, message, ip_address)
                 VALUES (:name, :phone, :email, :subject, :message, :ip_address)'
            );
            $inserted = $stmt->execute([
                ':name' => $formData['name'],
                ':phone' => $formData['phone'],
                ':email' => $formData['email'],
                ':subject' => $formData['subject'],
                ':message' => $formData['message'],
                ':ip_address' => get_client_ip(),
            ]);

            if ($inserted && (int)$pdo->lastInsertId() > 0) {
                record_form_submission('contact');
                $successMessage = 'Thank you. Your enquiry has been saved and our demonstration reception log has received your message.';
                $formData = ['name' => '', 'phone' => '', 'email' => '', 'subject' => '', 'message' => ''];
            } else {
                $errors[] = 'Unable to save your enquiry right now. Please try again later.';
            }
        } catch (Throwable $ex) {
            error_log('Contact form DB error: ' . $ex->getMessage());
            $errors[] = 'We could not connect to the clinic database to store your enquiry. Please call ' . CLINIC_PHONE . ' or check database configuration.';
        }
    }
}

require_once __DIR__ . '/includes/header.php';
?>

<section class="page-header">
  <div class="container">
    <p class="page-eyebrow">Contact Clinic</p>
    <h1 class="page-title">Get in touch with our team.</h1>
    <p class="page-lead">Have a question about a procedure, accessibility, or visit scheduling? Send a direct enquiry or reach our desk by phone.</p>
  </div>
</section>

<section class="section-block">
  <div class="container">
    <div class="split-form-layout">
      <aside class="info-panel">
        <div class="info-panel-image">
          <img src="assets/images/gallery/clinic-suite.jpg" alt="Lumière Dental interior suite">
        </div>

        <div class="info-row">
          <span class="info-icon" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          </span>
          <div>
            <h3>Clinic Address</h3>
            <p><?= e(CLINIC_ADDRESS) ?></p>
          </div>
        </div>

        <div class="info-row">
          <span class="info-icon" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </span>
          <div>
            <h3>Phone &amp; Email</h3>
            <p><a href="tel:<?= e(CLINIC_PHONE_TEL) ?>"><?= e(CLINIC_PHONE) ?></a></p>
            <p><a href="mailto:<?= e(CLINIC_EMAIL) ?>"><?= e(CLINIC_EMAIL) ?></a></p>
          </div>
        </div>

        <div class="info-row">
          <span class="info-icon" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </span>
          <div>
            <h3>Working Hours</h3>
            <?php foreach (WORKING_HOURS as $slot): ?>
              <p><?= e($slot['day']) ?>: <?= e($slot['hours']) ?></p>
            <?php endforeach; ?>
          </div>
        </div>

        <div class="demo-map-box">
          <div class="demo-map-label">Fictional Demo Clinic Location</div>
          <div class="demo-map-grid">
            <span class="demo-map-pin" aria-hidden="true"></span>
            <strong style="font-size: 0.9rem;"><?= e(BRAND_NAME) ?></strong>
            <span style="font-size: 0.8rem; color: var(--text-secondary);"><?= e(CLINIC_ADDRESS) ?> (Sample Map Pin)</span>
          </div>
        </div>
      </aside>

      <div class="form-panel">
        <h2>Send an enquiry</h2>
        <p class="form-disclaimer">All enquiries submitted here are stored securely in our MySQL database for follow-up.</p>

        <?php if ($successMessage !== ''): ?>
          <div class="alert-banner alert-success" role="status">
            <strong>Enquiry Received:</strong> <?= e($successMessage) ?>
          </div>
        <?php endif; ?>

        <?php if (!empty($errors)): ?>
          <div class="alert-banner alert-error" role="alert">
            <strong>Please review the following:</strong>
            <ul>
              <?php foreach ($errors as $err): ?>
                <li><?= e($err) ?></li>
              <?php endforeach; ?>
            </ul>
          </div>
        <?php endif; ?>

        <form method="post" action="contact.php" novalidate>
          <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
          <input type="hidden" name="_form_ts" value="<?= time() ?>">
          <div class="honeypot-field" aria-hidden="true">
            <label for="website_url">Website</label>
            <input type="text" id="website_url" name="website_url" tabindex="-1" autocomplete="off">
          </div>

          <div class="form-grid">
            <div class="form-field">
              <label for="contact_name">Name</label>
              <input type="text" id="contact_name" name="name" class="form-control" required value="<?= e($formData['name']) ?>" placeholder="Your full name">
            </div>

            <div class="form-field">
              <label for="contact_phone">Phone</label>
              <input type="tel" id="contact_phone" name="phone" class="form-control" required value="<?= e($formData['phone']) ?>" placeholder="+91 98765 43210">
            </div>

            <div class="form-field">
              <label for="contact_email">Email</label>
              <input type="email" id="contact_email" name="email" class="form-control" required value="<?= e($formData['email']) ?>" placeholder="you@example.com">
            </div>

            <div class="form-field">
              <label for="contact_subject">Subject</label>
              <input type="text" id="contact_subject" name="subject" class="form-control" required value="<?= e($formData['subject']) ?>" placeholder="Treatment question or clinic info">
            </div>

            <div class="form-field full-span">
              <label for="contact_message">Message</label>
              <textarea id="contact_message" name="message" class="form-control" required placeholder="Tell us how our team can help..."><?= e($formData['message']) ?></textarea>
            </div>

            <div class="form-field full-span">
              <button type="submit" class="btn-mint">Send Enquiry</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
