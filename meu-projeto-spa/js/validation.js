function validarFormulario() {
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const mensagem = document.getElementById("mensagem");

    const erroNome = document.getElementById("erroNome");
    const erroEmail = document.getElementById("erroEmail");
    const erroMensagem = document.getElementById("erroMensagem");

    let valido = true;

    // Nome
    if (nome.value.trim() === "") {
        erroNome.textContent = "O nome é obrigatório.";
        valido = false;
    } else {
        erroNome.textContent = "";
    }

    // Email
    if (!email.value.includes("@") || !email.value.includes(".")) {
        erroEmail.textContent = "Digite um e-mail válido.";
        valido = false;
    } else {
        erroEmail.textContent = "";
    }

    // Mensagem
    if (mensagem.value.trim().length < 5) {
        erroMensagem.textContent = "Mensagem muito curta.";
        valido = false;
    } else {
        erroMensagem.textContent = "";
    }

    return valido;
}
