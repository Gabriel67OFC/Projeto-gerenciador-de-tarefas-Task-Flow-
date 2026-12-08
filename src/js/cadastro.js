const formCadastro = document.querySelector("#area-cadastro")

const keyBanco = "bancoUsuarios"
const BD_USUARIOS = JSON.parse(localStorage.getItem(keyBanco)) || []

formCadastro.addEventListener("submit", (e) =>{
    e.preventDefault()
    const nome = document.querySelector("#nome").value.trim()
    const usuario = document.querySelector("#usuario").value.trim()
    const email = document.querySelector("#email").value.trim()
    const senha = document.querySelector("#senha").value.trim()
    const confirmaSenha = document.querySelector("#confirma-senha").value.trim()  
    
    avisoCadastro = document.querySelector("#aviso-senha")

    if (nome == "" || email == "" || usuario == "" || senha == "" || confirmaSenha == "" ){
        avisoCadastro.textContent = "preencha todos os campos!"
        avisoCadastro.style.color = "red"
        return
    }

    const usuarioHipotetico = BD_USUARIOS.some ((u) => u.usuario.toLowerCase() === usuario.toLowerCase())
    const emailHipotetico = BD_USUARIOS.some ((u) => u.email.toLowerCase() === email.toLowerCase()) 

    if (usuarioHipotetico){
        avisoCadastro.textContent = "Usuário já cadastrado!!!"
        avisoCadastro.style.color = "red"
        return
    }

    if (emailHipotetico){
        avisoCadastro.textContent = "Email já cadastrado!!!"
        avisoCadastro.style.color = "red"
        return
    }

    const novoUsuario = {
        nome: nome.toLowerCase(),
        usuario: usuario.toLowerCase(),
        email: email.toLowerCase(),
        senha: senha.toLowerCase(),
    }


    BD_USUARIOS.push(novoUsuario)

    localStorage.setItem(keyBanco, JSON.stringify(BD_USUARIOS))

    formCadastro.reset()
    avisoCadastro.textContent = "Cadastro realizado com sucesso!!! Redirecionando"
    avisoCadastro.style.color = "green"

    let contador = 0

    let redirecionarTemp = setInterval (() => {
        if (contador == 3) {
            clearInterval(redirecionarTemp)
            window.location.href = "login.html" 
            avisoCadastro.textContent = ""
            return
        }
        avisoCadastro.textContent += "."
        contador ++    
    }, 777)
    
})