function logar() {
    const login = document.getElementById('login').value.trim()
    const senha = document.getElementById('senha').value.trim()

    if (login === "" || senha === "") {
        alert("Preencha todos os campos")
        return
    }

    if (login === "admin" && senha === "admin123") {
        alert("Login efetuado com sucesso!")
        window.location.href = "home.html"
    } else {
        alert("Usuário ou senha inválidos")
    }
}