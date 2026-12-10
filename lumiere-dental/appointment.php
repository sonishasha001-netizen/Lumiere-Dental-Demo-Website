<?php
declare(strict_types=1);

$currentPage = 'appointment';
$pageTitle = 'Book Appointment — Lumière Dental';
$pageDescription = 'Submit an appointment request at Lumière Dental. Our reception team will follow up to confirm availability.';

require_once __DIR__ . '/includes/config.php';
require_once __DIR__ . '/includes/database.php';
require_once __DIR__ . '/includes/functions.php';

$allowedTreatments = array_column(TREATMENTS_DATA, 'name');
$allowedTimes = [
    '08:30 AM', '09:30 AM', '10:30 AM', '11:30 AM',
    '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM',
];

$preselectedTreatment = clean_input($_GET['treatment'] ?? '', 80);
if (!in_array($preselectedTreatment, $allowedTreatments, true)) {
    $preselectedTreatment = '';
}

$errors = [];
$successMessage = '';
$formData = [
    'patient_name' => '',
    'phone' => '',
    'email' => '',
    'treatment' => $preselectedTreatment,
    'preferred_date' => '',
    'preferred_time' => '',
    'message' => '',
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!verify_csrf_token($_POST['csrf_token'] ?? null)) {
        $errors[] = 'Security verification failed. Please reload the page and try again.';
    }

    $spamError = check_form_spam_protection($_POST, 'appointment');
    if ($spamError !== null) {
        $errors[] = $spamError;
    }

    $formData['patient_name'] = clean_input($_POST['patient_name'] ?? '', 120);
    $formData['phone'] = clean_input($_POST['phone'] ?? '', 32);
    $formData['email'] = clean_input($_POST['email'] ?? '', 160);
    $formData['treatment'] = clean_input($_POST['treatment'] ?? '', 80);
    $formData['preferred_date'] = clean_input($_POST['preferred_date'] ?? '', 10);
    $formData['preferred_time'] = clean_input($_POST['preferred_time'] ?? '', 24);
    $formData['message'] = clean_input($_POST['message'] ?? '', 2000);

    if (mb_strlen($formData['patient_name']) < 2) {
        $errors[] = 'Please enter the patient’s full name.';
    }
    if (!is_valid_phone($formData['phone'])) {
        $errors[] = 'Please enter a valid phone number.';
    }
    if ($formData['email'] !== '' && !is_valid_email($formData['email'])) {
        $errors[] = 'Please enter a valid email address or leave it blank.';
    }
    if (!in_array($formData['treatment'], $allowedTreatments, true)) {
        $errors[] = 'Please select a valid treatment from the list.';
    }
    if (!is_valid_future_date($formData['preferred_date'])) {
        $errors[] = 'Please select today or a future preferred appointment date.';
    }
    if (!in_array($formData['preferred_time'], $allowedTimes, true)) {
        $errors[] = 'Please select a preferred time slot.';
    }

    if (empty($errors)) {
        try {
            $pdo = get_db_connection();
            $stmt = $pdo->prepare(
                'INSERT INTO appointments (patient_name, phone, email, treatment, preferred_date, preferred_time, message, ip_address)
                 VALUES (:patient_name, :phone, :email, :treatment, :preferred_date, :preferred_time, :message, :ip_address)'
            );
            $inserted = $stmt->execute([
                ':patient_name' => $formData['patient_name'],
                ':phone' => $formData['phone'],
                ':email' => $formData['email'] !== '' ? $formData['email'] : null,
                ':treatment' => $formData['treatment'],
                ':preferred_date' => $formData['preferred_date'],
                ':preferred_time' => $formData['preferred_time'],
                ':message' => $formData['message'] !== '' ? $formData['message'] : null,
                ':ip_address' => get_client_ip(),
            ]);

            if ($inserted && (int)$pdo->lastInsertId() > 0) {
                record_form_submission('appointment');
                $successMessage = 'Your appointment request has been recorded. Our reception team will review availability and contact you to confirm your slot.';
                $formData = [
                    'patient_name' => '',
                    'phone' => '',
                    'email' => '',
                    'treatment' => '',
                    'preferred_date' => '',
                    'preferred_time' => '',
                    'message' => '',
                ];
            } else {
                $errors[] = 'We could not record your appointment request. Please try again.';
            }
        } catch (Throwable $ex) {
            error_log('Appointment form DB error: ' . $ex->getMessage());
            $errors[] = 'We could not connect to the database to record your appointment request. Please call ' . CLINIC_PHONE . ' or verify database settings.';
        }
    }
}

require_once __DIR__ . '/includes/header.php';
?>

<section class="page-header">
  <div class="container">
    <p class="page-eyebrow">Appointment Request</p>
    <h1 class="page-title">Request a visit with our clinicians.</h1>
    <p class="page-lead">Choose your preferred treatment, date, and time window. Submitting this form sends an appointment request—not an automatic confirmation.</p>
  </div>
</section>

<section class="section-block">
  <div class="container">
    <div class="split-form-layout">
      <aside class="info-panel">
        <div class="info-panel-image">
          <img src="assets/images/hero/hero-dentist.jpg" alt="Lumière Dental clinical consultation">
        </div>
        <div class="info-row">
          <span class="info-icon" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </span>
          <div>
            <h3>Before You Submit</h3>
            <p>This form submits an appointment request into our clinic system. A coordinator will call or message you to confirm exact doctor availability.</p>
          </div>
        </div>
        <div class="info-row">
          <span class="info-icon" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </span>
          <div>
            <h3>Direct Reception Desk</h3>
            <p><a href="tel:<?= e(CLINIC_PHONE_TEL) ?>"><?= e(CLINIC_PHONE) ?></a></p>
            <p><a href="mailto:<?= e(CLINIC_EMAIL) ?>"><?= e(CLINIC_EMAIL) ?></a></p>
          </div>
        </div>
        <div class="info-row">
          <span class="info-icon" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </span>
          <div>
            <h3>Clinic Hours</h3>
            <?php foreach (WORKING_HOURS as $slot): ?>
              <p><?= e($slot['day']) ?>: <?= e($slot['hours']) ?></p>
            <?php endforeach; ?>
          </div>
        </div>
      </aside>

      <div class="form-panel">
        <h2>Appointment Request Form</h2>
        <p class="form-disclaimer">Fields marked without &ldquo;(optional)&rdquo; are required. Past dates cannot be requested.</p>

        <?php if ($successMessage !== ''): ?>
          <div class="alert-banner alert-success" role="status">
            <strong>Request Submitted:</strong> <?= e($successMessage) ?>
          </div>
        <?php endif; ?>

        <?php if (!empty($errors)): ?>
          <div class="alert-banner alert-error" role="alert">
            <strong>Unable to submit request:</strong>
            <ul>
              <?php foreach ($errors as $err): ?>
                <li><?= e($err) ?></li>
              <?php endforeach; ?>
            </ul>
          </div>
        <?php endif; ?>

        <form method="post" action="appointment.php" novalidate>
          <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
          <input type="hidden" name="_form_ts" value="<?= time() ?>">
          <div class="honeypot-field" aria-hidden="true">
            <label for="website_url_appt">Website</label>
            <input type="text" id="website_url_appt" name="website_url" tabindex="-1" autocomplete="off">
          </div>

          <div class="form-grid">
            <div class="form-field">
              <label for="patient_name">Patient Name</label>
              <input type="text" id="patient_name" name="patient_name" class="form-control" required value="<?= e($formData['patient_name']) ?>" placeholder="Full name">
            </div>

            <div class="form-field">
              <label for="appt_phone">Phone Number</label>
              <input type="tel" id="appt_phone" name="phone" class="form-control" required value="<?= e($formData['phone']) ?>" placeholder="+91 98765 43210">
            </div>

            <div class="form-field">
              <label for="appt_email">Email Address <span class="optional-tag">(optional)</span></label>
              <input type="email" id="appt_email" name="email" class="form-control" value="<?= e($formData['email']) ?>" placeholder="you@example.com">
            </div>

            <div class="form-field">
              <label for="treatment">Select Treatment</label>
              <select id="treatment" name="treatment" class="form-control" required>
                <option value="">Choose a treatment</option>
                <?php foreach ($allowedTreatments as $tName): ?>
                  <option value="<?= e($tName) ?>"<?= $formData['treatment'] === $tName ? ' selected' : '' ?>><?= e($tName) ?></option>
                <?php endforeach; ?>
              </select>
            </div>

            <div class="form-field">
              <label for="preferred_date">Preferred Date</label>
              <input type="date" id="preferred_date" name="preferred_date" class="form-control" required value="<?= e($formData['preferred_date']) ?>">
            </div>

            <div class="form-field">
              <label for="preferred_time">Preferred Time</label>
              <select id="preferred_time" name="preferred_time" class="form-control" required>
                <option value="">Select a time slot</option>
                <?php foreach ($allowedTimes as $timeOpt): ?>
                  <option value="<?= e($timeOpt) ?>"<?= $formData['preferred_time'] === $timeOpt ? ' selected' : '' ?>><?= e($timeOpt) ?></option>
                <?php endforeach; ?>
              </select>
            </div>

            <div class="form-field full-span">
              <label for="appt_message">Additional Message <span class="optional-tag">(optional)</span></label>
              <textarea id="appt_message" name="message" class="form-control" placeholder="Any notes, tooth sensitivity, or scheduling preferences..."><?= e($formData['message']) ?></textarea>
            </div>

            <div class="form-field full-span">
              <button type="submit" class="btn-mint">Book Appointment</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
