<?php

header("Content-Type: application/json; charset=UTF-8");

include("conexao.php");

$dados = json_decode(file_get_contents("php://input"), true);

if (!$dados) {
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Nenhum dado recebido"
    ]);
    exit;
}

$carrinho = $dados["carrinho"] ?? [];
$canalPedido = $dados["canalPedido"] ?? "SITE";

if (empty($carrinho)) {
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Carrinho vazio"
    ]);
    exit;
}

$total = 0;

foreach ($carrinho as $item) {
    $total += $item["preco"] * $item["quantidade"];
}

$sqlPedido = "INSERT INTO pedidos 
(canalPedido, status, valor_total) 
VALUES 
('$canalPedido', 'RECEBIDO', '$total')";

$resultadoPedido = mysqli_query($conn, $sqlPedido);

if (!$resultadoPedido) {
    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Erro ao salvar pedido"
    ]);
    exit;
}

$pedido_id = mysqli_insert_id($conn);

foreach ($carrinho as $item) {
    $nome = $item["nome"];
    $quantidade = $item["quantidade"];
    $preco = $item["preco"];

    $sqlItem = "INSERT INTO itens_pedido
    (pedido_id, produto_nome, quantidade, preco)
    VALUES
    ('$pedido_id', '$nome', '$quantidade', '$preco')";

    mysqli_query($conn, $sqlItem);
}

echo json_encode([
    "sucesso" => true,
    "mensagem" => "Pedido realizado com sucesso"
]);

mysqli_close($conn);

?>