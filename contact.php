
<?php

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method not allowed.');
}

// Get form data safely
$name    = trim($_POST['Complete_Name'] ?? '');
$email   = trim($_POST['Email_Address'] ?? '');
$phone   = trim($_POST['Phone_No'] ?? '');
$service = trim($_POST['service'] ?? '');
$budget  = trim($_POST['budget'] ?? '');
$userMessage = trim($_POST['message'] ?? '');

// Validate required fields
if ($name === '' || $email === '' || $phone === '') {
    http_response_code(400);
    exit('Please fill in all required fields.');
}

// Validate email address
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    exit('Please enter a valid email address.');
}

// Prevent header injection
if (preg_match('/[\r\n]/', $email)) {
    http_response_code(400);
    exit('Invalid email address.');
}

// Email settings
$to = 'hello@empiretech.com';
$subject = 'Get a Quote Request From EmpireTech';

// Use an email address from your own domain
$fromEmail = 'no-reply@empiretech.com';

// Escape user input before inserting it into HTML
$escape = function ($value) {
    return htmlspecialchars(
        $value,
        ENT_QUOTES | ENT_SUBSTITUTE,
        'UTF-8'
    );
};

// Build HTML email body
$body = '
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
</head>
<body style="font-family: Arial, sans-serif; color: #333;">

    <h2 style="color: #222;">New Get a Quote Request</h2>

    <p>You have received a new quote request from your website.</p>

    <table cellpadding="10" cellspacing="0"
           style="border-collapse: collapse; width: 100%;">

        <tr>
            <td style="border: 1px solid #ddd;"><strong>Name</strong></td>
            <td style="border: 1px solid #ddd;">' . $escape($name) . '</td>
        </tr>

        <tr>
            <td style="border: 1px solid #ddd;"><strong>Email</strong></td>
            <td style="border: 1px solid #ddd;">' . $escape($email) . '</td>
        </tr>

        <tr>
            <td style="border: 1px solid #ddd;"><strong>Phone</strong></td>
            <td style="border: 1px solid #ddd;">' . $escape($phone) . '</td>
        </tr>

        <tr>
            <td style="border: 1px solid #ddd;"><strong>Service</strong></td>
            <td style="border: 1px solid #ddd;">' . $escape($service) . '</td>
        </tr>

        <tr>
            <td style="border: 1px solid #ddd;"><strong>Budget</strong></td>
            <td style="border: 1px solid #ddd;">' . $escape($budget) . '</td>
        </tr>

        <tr>
            <td style="border: 1px solid #ddd;"><strong>Message</strong></td>
            <td style="border: 1px solid #ddd;">' .
                nl2br($escape($userMessage)) .
            '</td>
        </tr>

    </table>

    <p style="color: #777; font-size: 12px;">
        This email was sent from the EmpireTech Get a Quote form.
    </p>

</body>
</html>';

// Email headers
$headers = [
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/html; charset=UTF-8',
    'From'         => 'EmpireTech Website <' . $fromEmail . '>',
    'Reply-To'     => $email,
    'X-Mailer'     => 'PHP/' . phpversion()
];

// Convert headers into the format expected by mail()
$headerString = '';

foreach ($headers as $key => $value) {
    $headerString .= $key . ': ' . $value . "\r\n";
}

// Send email
$mail = mail($to, $subject, $body, $headerString);

// Return result
if ($mail) {
    echo 'success';
} else {
    http_response_code(500);
    echo 'error';
}

?>