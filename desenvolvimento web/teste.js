function validarLoginESenha(login, senha) {
    const loginCorreto = "Usuario";
    const senhaCorreta = "123456";

    // Verifica se a primeira letra do login está em maiúsculo
    if (login.charAt(0) !== login.charAt(0).toUpperCase()) {
        return "A primeira letra do login deve estar em maiúsculo.";
    }

    // Compara login e senha
    if (login === loginCorreto && senha === senhaCorreta) {
        return "Login e senha válidos!";
    } else {
        return "Login ou senha inválidos.";
    }
}

// Exemplo de uso
const resultado = validarLoginESenha("Usuario", "123456");
console.log(resultado);