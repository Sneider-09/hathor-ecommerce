<?php
require_once __DIR__ . '/../vendor/autoload.php';

$dotenv = Dotenv\Dotenv::createImmutable(dirname(__DIR__));
$dotenv->load();

class Conexion
{
    public $pdo = null;

    private $atributos = [
        PDO::ATTR_CASE => PDO::CASE_LOWER,
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_ORACLE_NULLS => PDO::NULL_EMPTY_STRING,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_OBJ,
    ];

    function __construct()
    {
        $host = $_ENV['HATHOR_DB_HOST'];
        $db = $_ENV['HATHOR_DB_NAME'];
        $port = $_ENV['HATHOR_DB_PORT'];
        $charset = $_ENV['HATHOR_DB_CHARSET'];
        $user = $_ENV['HATHOR_DB_USER'];
        $password = $_ENV['HATHOR_DB_PASSWORD'];

        $dsn = "mysql:host={$host};dbname={$db};port={$port};charset={$charset}";
        $this->pdo = new PDO($dsn, $user, $password, $this->atributos);
    }
}
?>