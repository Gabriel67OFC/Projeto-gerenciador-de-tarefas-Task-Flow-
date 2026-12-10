const formLogin = document.querySelector("#area-login")
const lembrarSenha = document.querySelector("#lembrar")

const keyBanco = "bancoUsuarios"
const BD_USUARIOS = JSON.parse(localStorage.getItem(keyBanco)) || []
const keySessao = "lembraUsuario"

const emailUsuario = document.querySelector("#email-usuario")
const senhaUsuario = document.querySelector("#senha")


window.addEventListener("DOMContentLoaded", () => {
    const usuarioLogado = JSON.parse(localStorage.getItem(keySessao))
    if (usuarioLogado) {
        emailUsuario.value = usuarioLogado.usuario
        senhaUsuario.value = usuarioLogado.senha
        lembrarSenha.checked = true
    }
})

formLogin.addEventListener("submit", (e) => {
    e.preventDefault()
    const avisoLogin = document.querySelector("#aviso-login")
    const validaUserEmail = BD_USUARIOS.some( (u) => (u.email === emailUsuario.value.trim().toLowerCase() || u.usuario === emailUsuario.value.trim().toLowerCase()) && u.senha === senhaUsuario.value.trim()  ) 
    
    console.log(validaUserEmail)
    if (!validaUserEmail) {
        avisoLogin.textContent = "Senha, email ou usuário incorretos!"
        avisoLogin.style.color = "red"
        return
    }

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