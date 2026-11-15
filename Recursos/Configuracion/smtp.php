<?php

$hathorRoot = dirname(__DIR__, 2);
require_once $hathorRoot . '/vendor/autoload.php';

Dotenv\Dotenv::createImmutable($hathorRoot)->safeLoad();

function hathor_configurar_smtp(\PHPMailer\PHPMailer\PHPMailer $mail): void
{
    $required = [
        'HATHOR_SMTP_HOST',
        'HATHOR_SMTP_USER',
        'HATHOR_SMTP_PASSWORD',
    ];

    foreach ($required as $name) {
        if (!isset($_ENV[$name]) || trim((string) $_ENV[$name]) === '') {
            throw new RuntimeException("Falta configurar la variable {$name} en el archivo .env.");
        }
    }

    $port = filter_var($_ENV['HATHOR_SMTP_PORT'] ?? '465', FILTER_VALIDATE_INT);
    if ($port === false || $port < 1 || $port > 65535) {
        throw new RuntimeException('HATHOR_SMTP_PORT debe ser un puerto válido.');
    }

    $encryption = strtolower(trim((string) ($_ENV['HATHOR_SMTP_ENCRYPTION'] ?? 'ssl')));
    if (!in_array($encryption, ['ssl', 'tls'], true)) {
        throw new RuntimeException('HATHOR_SMTP_ENCRYPTION debe ser ssl o tls.');
    }

    $from = trim((string) ($_ENV['HATHOR_SMTP_FROM'] ?? $_ENV['HATHOR_SMTP_USER']));
    if ($from === '') {
        $from = $_ENV['HATHOR_SMTP_USER'];
    }

    $mail->isSMTP();
    $mail->CharSet = 'UTF-8';
    $mail->Encoding = 'quoted-printable';
    $mail->SMTPAuth = true;
    $mail->SMTPSecure = $encryption;
    $mail->Host = $_ENV['HATHOR_SMTP_HOST'];
    $mail->Port = $port;
    $mail->Username = $_ENV['HATHOR_SMTP_USER'];
    $mail->Password = $_ENV['HATHOR_SMTP_PASSWORD'];
    $mail->setFrom($from, $_ENV['HATHOR_SMTP_FROM_NAME'] ?? 'Hathor');
}
