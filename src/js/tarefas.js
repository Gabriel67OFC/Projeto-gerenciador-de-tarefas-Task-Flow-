
const botoesFiltro = document.querySelectorAll(".filtro-btn")
const campoBusca = document.getElementById("campo-busca")

tarefas.forEach(tarefa => {
    const checkbox = tarefa.querySelector("input[type='checkbox']")

    let statusAnterior = tarefa.dataset.status !== "concluida" ? tarefa.dataset.status : "pendente"

    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            statusAnterior = tarefa.dataset.status
            definirStatus(tarefa, "concluida")
        } else {
            definirStatus(tarefa, statusAnterior)
        }

        atualizarContadores()
        atualizarLista()
    })
})


botoesFiltro.forEach(botao => {
    botao.addEventListener("click", () => {
        filtroAtual = botao.dataset.filtro

        botoesFiltro.forEach(b => {
            const ativo = b === botao
            b.classList.toggle("ativo", ativo)
            b.setAttribute("aria-pressed", ativo)
        })

        atualizarLista()
    })
})


campoBusca.addEventListener("input", () => {
    termoBusca = campoBusca.value
    atualizarLista()
})

atualizarContadores()
