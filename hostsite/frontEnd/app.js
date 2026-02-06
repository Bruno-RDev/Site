const root = document.documentElement;
const btn = document.getElementById("btnTema");
const ano = document.getElementById("ano");
const formulario = document.querySelector('form');

if (ano) ano.textContent = new Date().getFullYear();

// Alternar Tema (Código original mantido)
btn.addEventListener("click", () => {
    const escuro = root.getAttribute("data-tema") === 'escuro';
    escuro ? root.removeAttribute("data-tema") : root.setAttribute("data-tema", "escuro");
});

// ENVIAR DADOS PARA O BACKEND
formulario.addEventListener('submit', async (event) => {
    event.preventDefault(); 

    const dados = {
        nome: formulario.nome.value,
        email: formulario.email.value
    };

    try {
        const resposta = await fetch("http://localhost:8080/api/newsletter", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });

        if (resposta.ok) {
            alert("Sucesso! Nome e Email registrados no banco de dados.");
            formulario.reset();
        } else {
            alert("Erro ao salvar no servidor.");
        }
    } catch (erro) {
        alert("O servidor Java parece estar desligado ou há erro de conexão!");
        console.error(erro);
    }
});