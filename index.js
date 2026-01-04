function logar() {
    const login = document.getElementById('login').value.trim()
    const senha = document.getElementById('senha').value.trim()

    const usuarioSalvo = localStorage.getItem("usuario")
    const senhaSalva = localStorage.getItem("senha")

    if (login === "" || senha === "") {
        alert("Preencha todos os campos")
        return
    }



    if (login === usuarioSalvo && senha === senhaSalva) {
        
        alert("Login efetuado com sucesso!")
        window.location.href = "home.html"
    }  else {
        alert("Usuário ou senha inválidos")
    }
}