function carregarRota(rota) {
    const app = document.getElementById("app");
    app.innerHTML = templates[rota];

    // Se estiver na página de contato, ativa a validação
    if (rota === "contato") {
        const form = document.getElementById("contatoForm");

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            if (validarFormulario()) {
                alert("Formulário enviado com sucesso!");
            }
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll("a[data-route]");

    // Listener de navegação SPA
    links.forEach(link => {
        link.addEventListener("click", (event) => {
            event.preventDefault();

            const rota = event.target.getAttribute("data-route");
            carregarRota(rota);
        });
    });

    // Carregar rota padrão
    carregarRota("home");
});
