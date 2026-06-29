<?php

header("Content-Type: application/json; charset=UTF-8");

/* SIMULAÇÃO DE PAGAMENTO */

$resposta = [
    "sucesso" => true,
    "status" => "APROVADO",
    "mensagem" => "Pagamento aprovado com sucesso.",
    "codigo_transacao" => "PIX" . rand(100000, 999999),
    "forma_pagamento" => "PIX",
    "data" => date("Y-m-d H:i:s")
];

/* RETORNA O JSON */

echo json_encode($resposta);

?>