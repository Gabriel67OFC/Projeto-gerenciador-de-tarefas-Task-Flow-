const formLogin = document.querySelector("#area-login")
const lembrarSenha = document.querySelector("#lembrar")

const keyBanco = "bancoUsuarios"
const BD_USUARIOS = carregar(keyBanco)
const keySessao = "lembraUsuario"

const emailUsuario = document.querySelector("#email-usuario").trim().toLowerCase()
const senhaUsuario = document.querySelector("#senha").trim


window.addEventListener("DOMContentLoaded", () => {
    const usuarioLogado = carregar(keySessao)
    if (usuarioLogado && usuarioLogado.usuario) {
        emailUsuario.value = usuarioLogado.usuario
        senhaUsuario.value = usuarioLogado.senha
        lembrarSenha.checked = true
    }
})

formLogin.addEventListener("submit", (e) => {
    e.preventDefault()

    const avisoLogin = document.querySelector("#aviso-login")


    const usuarioEncontrado = BD_USUARIOS.find( 
        (u) => 
            (u.email === emailUsuario.value.trim().toLowerCase() || u.usuario === emailUsuario.value.trim().toLowerCase()) && u.senha === senhaUsuario.value.trim()  
    ) 
    
    if (!usuarioEncontrado) {
        avisoTela(avisoLogin, "Senha, email ou usuário incorretos!", "red")
        return
    }
salvar("usuarioLogado", {
    nome: usuarioEncontrado
})
    if (lembrarSenha.checked){
        const salvarUsuario = {
            usuario: emailUsuario.value.trim().toLowerCase(),
            senha: senhaUsuario.value.trim()
        }
        localStorage.setItem(keySessao, JSON.stringify(salvarUsuario))
    }else{
        localStorage.removeItem(keySessao)
    }

    formLogin.reset()
    avisoLogin.textContent = "Login realizado! Redirecionando"
    avisoLogin.style.color = "green"
    let contador = 1
    let tempoRed = setInterval(() => {
        if (contador == 3) {
            clearInterval(tempoRed)
            window.location.href = "configuracao1.html"
        }
            avisoLogin.textContent += "."
            contador ++
    }, 500);
})