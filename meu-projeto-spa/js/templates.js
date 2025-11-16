const templates = {
    home: `
        <h1>Bem-vindo à Home</h1>
        <p>Esta é a página inicial da sua SPA.</p>
    `,

    sobre: `
        <h1>Sobre</h1>
        <p>Este projeto demonstra uma Single Page Application simples usando JavaScript.</p>
    `,

    contato: `
        <h1>Contato</h1>
        <form id="contatoForm">
            <label>Nome:</label><br>
            <input type="text" id="nome"><br>
            <span id="erroNome" class="error"></span><br>

            <label>Email:</label><br>
            <input type="email" id="email"><br>
            <span id="erroEmail" class="error"></span><br>

            <label>Mensagem:</label><br>
            <textarea id="mensagem"></textarea><br>
            <span id="erroMensagem" class="error"></span><br>

            <button type="submit">Enviar</button>
        </form>
    `
};
