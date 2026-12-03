
<?php

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method not allowed.');
}

// Get email safely
$email = trim($_POST['Email_Address'] ?? '');

// Validate required field
if ($email === '') {
    http_response_code(400);
    exit('Please enter your email address.');
}

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    exit('Please enter a valid email address.');
}

// Prevent email header injection
if (preg_match('/[\r\n]/', $email)) {
    http_response_code(400);
    exit('Invalid email address.');
}

// Email settings
$to = 'hello@empiretech.com';
$subject = 'Subscription Request From EmpireTech';

// Use a valid email address from your own domain
$fromEmail = 'no-reply@empiretech.com';

// Prepare email message
$message = '
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
</head>
<body style="font-family: Arial, sans-serif; color: #333;">

    <div style="max-width: 600px; margin: 20px auto;
                padding: 25px; border: 1px solid #eee;">

        <h2 style="color: #222;">New Subscription Request</h2>

        <p>You have received a new subscription request from your website.</p>

        <p>
            <strong>Email Address:</strong><br>
            ' . htmlspecialchars(
                $email,
                ENT_QUOTES | ENT_SUBSTITUTE,
                'UTF-8'
            ) . '
        </p>

        <hr style="border: 0; border-top: 1px solid #eee;">

        <p style="font-size: 12px; color: #777;">
            This email was sent from the EmpireTech subscription form.
        </p>

    </div>

</body>
</html>';

// Set email headers
$headers = [
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/html; charset=UTF-8',
    'From'         => 'EmpireTech Website <' . $fromEmail . '>',
    'Reply-To'     => $email,
    'X-Mailer'     => 'PHP/' . phpversion()
];

// Format headers
$headerString = '';

foreach ($headers as $key => $value) {
    $headerString .= $key . ': ' . $value . "\r\n";
}

// Send email
$mail = mail($to, $subject, $message, $headerString);

// Return response
if ($mail) {
    echo 'success';
} else {
    http_response_code(500);
    echo 'error';
}

?>
