<?php
require "../../vendor/autoload.php";

session_start();
session_destroy();
header("Location: login.html");
exit();
?>