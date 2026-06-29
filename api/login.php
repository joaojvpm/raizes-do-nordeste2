<?php

header("Content-Type: application/json; charset=UTF-8");

include("conexao.php");

/* RECEBE OS DADOS DO LOGIN */

$dados = json_decode(file_get_contents("php://input"), true);

if (!$dados) {

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Nenhum dado recebido."
    ]);

    exit;
}

/* DADOS INFORMADOS */

$email = trim($dados["email"]);
$senha = trim($dados["senha"]);

/* CONSULTA O USUÁRIO */

$sql = "SELECT *
        FROM usuarios
        WHERE email = '$email'
        AND senha = '$senha'";

$resultado = mysqli_query($conn, $sql);

/* VERIFICA O LOGIN */

if (mysqli_num_rows($resultado) > 0) {

    $usuario = mysqli_fetch_assoc($resultado);

    echo json_encode([
        "sucesso" => true,
        "mensagem" => "Login realizado com sucesso.",
        "usuario" => [
            "id" => $usuario["id"],
            "nome" => $usuario["nome"],
            "email" => $usuario["email"],
            "perfil" => $usuario["perfil"]
        ]
    ]);

} else {

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "E-mail ou senha incorretos."
    ]);

}

mysqli_close($conn);

?>