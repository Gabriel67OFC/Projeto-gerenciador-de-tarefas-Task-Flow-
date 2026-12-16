const keySessao = "lembraUsuario" 
const paginaInicial = "pgn-inicial.html"

const btnSair = document.getElementById("btn-sair")

if (btnSair) {
    if (!document.getElementById("modal-sair")) {
        document.body.insertAdjacentHTML("beforeend", `
            <dialog id="modal-sair" class="modal-sair">
                <div class="modal-conteudo">
                    <h2>Sair da conta?</h2>
                    <p>
                        Você precisará fazer login novamente para acessar
                        suas tarefas e seu calendário.
                    </p>
                    <div class="modal-botoes">
                        <button type="button" id="btn-cancelar" class="btn-cancelar">
                            Cancelar
                        </button>
                        <a href="${paginaInicial}" class="btn-confirmar-sair">
                            Sair da conta
                        </a>
                    </div>
                </div>
            </dialog>
        `)
    }

    const modalSair = document.getElementById("modal-sair")
    const btnCancelar = document.getElementById("btn-cancelar")
    const btnConfirmar = modalSair.querySelector(".btn-confirmar-sair")

    btnSair.addEventListener("click", () => modalSair.showModal())

    btnCancelar.addEventListener("click", () => modalSair.close())

    modalSair.addEventListener("click", evento => {
        if (evento.target === modalSair) modalSair.close()
    })

    btnConfirmar.addEventListener("click", () => {
        localStorage.removeItem(keySessao)
        sessionStorage.removeItem(keySessao)
    })
}
