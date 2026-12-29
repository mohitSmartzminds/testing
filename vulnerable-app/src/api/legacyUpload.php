<?php
// Intentionally vulnerable PHP fixture for RepoGuard multi-language SAST testing.

// RG-APP-028: Local File Inclusion (LFI) via unsanitized $_GET parameter (CWE-98)
if (isset($_GET['page'])) {
    include($_GET['page'] . '.php');
}

// RG-APP-029: Insecure PHP Deserialization via unserialize() on POST input (CWE-502)
if (isset($_POST['session_blob'])) {
    $restored = unserialize($_POST['session_blob']);
}

// RG-APP-030: PHP MySQLi SQL Injection via string interpolation (CWE-89)
function fetchCustomer($mysqli) {
    $custId = $_GET['customer_id'] ?? '';
    $sql = "SELECT id, email, plan FROM customers WHERE id = '$custId'";
    return mysqli_query($mysqli, $sql);
}
