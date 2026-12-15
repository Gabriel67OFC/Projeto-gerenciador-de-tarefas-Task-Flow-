function carregar(key) {
    return JSON.parse(localStorage.getItem(key)) || []
}

function salvar(key, dados) {
    localStorage.setItem(key, JSON.stringify(dados))
}

function getUsuarioLogado(){
    return JSON.parse(localStorage.getItem("UsuarioLogado"))
}

function exigirLogin(){
    if (!getUsuarioLogado()) window.location.href = "login.html"
}

function getTarefas() {
    const u = getUsuarioLogado()
    return carregar("tarefas_" + u.usuario)
}

function salvarTarefas(tarefas) {
    const u = getUsuarioLogado()
    salvar("tarefas_" + u.usuario, tarefas)
}

function redirecionar(elementoAviso, mensagem, destino) {
    elementoAviso.style.color = "green"
    let pontinhos = 0
    const intervalo = setInterval(() => {
        pontinhos++
        elementoAviso.textContent = mensagem  + ".".repeat(pontinhos)
        if (pontinhos === 3){
            clearInterval(intervalo)
            window.location.href = destino
            elementoAviso.textContent = ""
        }
    }, 500 )
}

function avisoTela (elementoAviso, mensagem, cor){
    elementoAviso.textContent = mensagem
    elementoAviso.style.color = cor
}