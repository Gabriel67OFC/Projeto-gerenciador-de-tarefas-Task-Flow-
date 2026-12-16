function carregar(key) {
    return JSON.parse(localStorage.getItem(key)) || []
}

function salvar(key, dados) {
    localStorage.setItem(key, JSON.stringify(dados))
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

const tarefas = document.querySelectorAll(".tarefa-item")
const listaVazia = document.getElementById("lista-vazia")

const NOMES_STATUS = {
    pendente: "Pendente",
    andamento: "Em andamento",
    concluida: "Concluída"
}

let filtroAtual = "todas"
let termoBusca = ""

function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
}

function doisDigitos(n) {
    return String(n).padStart(2, "0")
}

function atualizarContadores() {
    const contar = status =>
        document.querySelectorAll(`.tarefa-item[data-status="${status}"]`).length

    document.getElementById("total-tarefas").textContent = doisDigitos(tarefas.length)
    document.getElementById("total-pendentes").textContent = doisDigitos(contar("pendente"))
    document.getElementById("total-andamento").textContent = doisDigitos(contar("andamento"))
    document.getElementById("total-concluidas").textContent = doisDigitos(contar("concluida"))
}

function atualizarLista() {
    let visiveis = 0

    tarefas.forEach(tarefa => {
        const status = tarefa.dataset.status
        const titulo = normalizar(tarefa.querySelector(".tarefa-titulo").textContent)

        const passaFiltro = filtroAtual === "todas" || status === filtroAtual
        const passaBusca = titulo.includes(normalizar(termoBusca.trim()))

        const mostrar = passaFiltro && passaBusca
        tarefa.hidden = !mostrar

        if (mostrar) visiveis++
    })

    listaVazia.hidden = visiveis > 0
}

function definirStatus(tarefa, novoStatus) {
    const badge = tarefa.querySelector(".badge")
    const data = tarefa.querySelector(".tarefa-data")

    tarefa.dataset.status = novoStatus
    tarefa.classList.toggle("concluida", novoStatus === "concluida")

    badge.className = `badge badge-${novoStatus}`
    badge.textContent = NOMES_STATUS[novoStatus]

    if (novoStatus === "concluida") {
        data.dataset.original = data.textContent
        data.textContent = "Concluída"
    } else if (data.dataset.original) {
        data.textContent = data.dataset.original
    }
}