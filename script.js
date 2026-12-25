
const formulario = document.getElementById("formcadastro");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const usuario = {
        nome: document.getElementById("nome").value,
        CPF: document.getElementById("CPF").value,
        data: document.getElementById("data").value,
        sexo: document.getElementById("sexo").value,
        email: document.getElementById("email").value,
        telefone: document.getElementById("telefone").value,
        endereco: document.getElementById("endereço").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("selecione").value,
        CEP: document.getElementById("CEP").value
    };

    let usuarios = JSON.parse(
        localStorage.getItem("usuarios")
    ) || [];

    if (!Array.isArray(usuarios)) {
        usuarios = [];
    }

    usuarios.push(usuario);

    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );

    alert("Cadastro realizado com sucesso!");

    console.table(usuarios);

    formulario.reset();
});












