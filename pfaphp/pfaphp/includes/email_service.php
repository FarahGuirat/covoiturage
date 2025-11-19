<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . '/../vendor/phpmailer/phpmailer/src/Exception.php';
require_once __DIR__ . '/../vendor/phpmailer/phpmailer/src/PHPMailer.php';
require_once __DIR__ . '/../vendor/phpmailer/phpmailer/src/SMTP.php';

function sendEmail($to, $subject, $messageHtml, $altBody = '') {
    $mail = new PHPMailer(true);

    try {
        // Config serveur SMTP
        $mail->isSMTP();
        $mail->Host = 'sandbox.smtp.mailtrap.io'; // Remplacer par votre serveur SMTP
        $mail->SMTPAuth = true;
        $mail->Username = '324dd5bdb8b849'; // Remplacer par votre adresse
        $mail->Password = '06762e63cf04b4'; // Remplacer par votre mot de passe
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = 587;

        // Paramètres du mail
        $mail->setFrom('your_email@example.com', 'TEasy Ride');
        $mail->addAddress($to);
        $mail->isHTML(true);
        $mail->Subject = $subject;
        $mail->Body = $messageHtml;
        $mail->AltBody = $altBody ?: strip_tags($messageHtml);

        $mail->send();
        return ['status' => 'success', 'message' => 'Email envoyé.'];
    } catch (Exception $e) {
        return ['status' => 'error', 'message' => "Erreur lors de l'envoi de l'email : {$mail->ErrorInfo}"];
    }
}
