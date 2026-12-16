const formLogin = document.querySelector("#area-login")
const lembrarSenha = document.querySelector("#lembrar")

const keyBanco = "bancoUsuarios"
const BD_USUARIOS = carregar(keyBanco)
const keySessao = "lembraUsuario"

const emailUsuario = document.querySelector("#email-usuario")
const senhaUsuario = document.querySelector("#senha")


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

    const validaUserEmail = BD_USUARIOS.some( (u) => (u.email === emailUsuario.value.trim().toLowerCase() || u.usuario === emailUsuario.value.trim().toLowerCase()) && u.senha === senhaUsuario.value.trim()  ) 
    
    console.log(validaUserEmail)
    if (!validaUserEmail) {
        avisoTela("Senha, email ou usuário incorretos!", "red")
        return
    }

    if (lembrarSenha.checked){
        salvar(keySessao,{
            usuario: emailUsuario.value.trim().toLowerCase(),
            senha: senhaUsuario.value.trim()
            }
        )
    }else{
        localStorage.removeItem(keySessao)
    }

    formLogin.reset()

    redirecionar(avisoLogin, "Login realizado! Redirecionando",  "dashboard.html")

})