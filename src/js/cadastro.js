const formCadastro = document.querySelector("#area-cadastro")
const keyBanco = "bancoUsuarios"
const BD_USUARIOS = carregar(keyBanco)

formCadastro.addEventListener("submit", (e) =>{
    e.preventDefault()

    const nome = document.querySelector("#nome").value.trim()
    const usuario = document.querySelector("#usuario").value.trim()
    const email = document.querySelector("#email").value.trim()
    const senha = document.querySelector("#senha").value.trim()
    const confirmaSenha = document.querySelector("#confirma-senha").value.trim()  
    const avisoCadastro = document.querySelector("#aviso-senha")

    if (nome == "" || email == "" || usuario == "" || senha == "" || confirmaSenha == "" ){
        avisoCadastro.textContent = "preencha todos os campos!"
        avisoCadastro.style.color = "red"
        return
    }

if (senha !== confirmaSenha) {
    avisoTela(avisoCadastro, "As senhas não coincidem!", "red")
    return
}

    const usuarioHipotetico = BD_USUARIOS.some (
        (u) => u.usuario.toLowerCase() === usuario.toLowerCase()
    )

    if (usuarioHipotetico) {
        avisoTela(avisoCadastro, "Usuario já cadastrado!", "red")
        return
    }

    const emailHipotetico = BD_USUARIOS.some (
        (u) => u.email.toLowerCase() === email.toLowerCase()
    ) 

    if (emailHipotetico){
        avisoTela(avisoCadastro, "Email já cadastrado", "red")
        return
    }

    const novoUsuario = {
        nome: nome.toLowerCase(),
        usuario: usuario.toLowerCase(),
        email: email.toLowerCase(),
        senha: senha
    }

    BD_USUARIOS.push(novoUsuario)
    salvar(keyBanco, BD_USUARIOS)

    formCadastro.reset()   
    redirecionar(avisoCadastro, "Cadastro realizado com sucesso! Redirecionando", "login.html")
})