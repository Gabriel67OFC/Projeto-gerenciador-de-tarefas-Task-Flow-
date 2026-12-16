# TaskFlow

Uma plataforma web para organizar tarefas, prazos e metas da rotina de **estudos**, **trabalho** e **vida pessoal**, tudo em um só lugar.

---

## Integrantes do grupo

| Nome completo | Função no projeto |
| --- | --- |
| João Gabriel Azevedo Lindoso | Desenvolvimento e CSS |
| Luã Henrique Kirchheim | Desenvolvimento e CSS |
| Luiz Marthus César Inocêncio Cavalcante | JavaScript |

---

## Tema escolhido e descrição do site

**Tema:** gerenciador de tarefas e produtividade.

O TaskFlow foi criado para quem tem dificuldade em conciliar estudos, trabalho e compromissos pessoais. Em vez de várias anotações espalhadas, a pessoa cadastra suas tarefas em um único lugar, define **prioridade**, **categoria** e **prazo**, e acompanha o que já foi feito, o que está em andamento e o que está atrasado.

Cada tela tem um papel claro: o **Dashboard** mostra a visão geral e o progresso da semana e do mês, **Minhas tarefas** reúne a lista com filtros e busca, o **Calendário** mostra a agenda e as **Estatísticas** mostram a evolução da produtividade ao longo do tempo. A pessoa também pode definir **metas do mês** para manter o foco.

O projeto é feito só com **HTML, CSS e JavaScript puro**, sem frameworks e sem servidor. Os dados ficam salvos no navegador.

> Aviso: este é um projeto educacional. Os dados (inclusive as senhas) ficam no `localStorage` do navegador, sem criptografia, e por isso **não devem ser usados com informações reais ou sensíveis**.

---

## Formulário escolhido

**Formulário de cadastro** (`cadastro.html`), com os campos nome, usuário, e-mail, senha e confirmação de senha.

Validações implementadas:

---
- todos os campos obrigatórios;
> Aviso: quando algum campo do formulário não é preenchido ("preencha todos os campos!")
---
- senha e confirmação precisam ser iguais;
> Aviso: quando a senha e a confirmação de senha não coincidem
---
- não permite usuário já cadastrado;
> Aviso: quando o nome de usuário já existe no sistema
---
- não permite e-mail já cadastrado;
> Aviso: quando o e-mail já foi utilizado em outra conta
---
- mensagens de erro em vermelho e de sucesso em verde;
> Aviso: quando a operação é bem-sucedida ("Cadastro realizado com sucesso! Redirecionando...") ou mal-sucedida
---
- redirecionamento automático para o login após o cadastro.
> Aviso: a mensagem de sucesso aparece com pontinhos animados antes de enviar o usuário para o login
---

O site também tem o **formulário de login** (`login.html`), com os campos de e-mail ou usuário e senha, a opção **"Lembrar-me"** e o link para **recuperação de senha** (`esqueci-senha.html`).

---

## Funcionalidades implementadas

**Acesso**
- Cadastro de usuários e login por e-mail ou usuário, com os dados salvos no `localStorage` do navegador.
- Opção "Lembrar-me" na tela de login.
- Tela de recuperação de senha, com solicitação do e-mail cadastrado.
- Botão de sair da conta, com janela de confirmação em todas as telas internas.
- Tarefas separadas por usuário, de modo que cada conta enxerga só as suas.

**Configuração inicial**
- Tela de boas-vindas em que o usuário escolhe o que quer organizar: **Estudos**, **Trabalho**, **Vida pessoal** e **Projetos**.

**Telas do sistema**
- **Página inicial:** apresentação do TaskFlow, lista de funcionalidades, seção "Sobre nós" e botões para entrar ou criar conta.
- **Dashboard:** cards de total de tarefas, concluídas, pendentes e atrasadas, progresso semanal com barra por dia da semana, progresso mensal em gráfico circular, **metas do mês**, tarefas em andamento e próximos prazos.
- **Minhas tarefas:** lista de tarefas com contadores por status, **filtros** (todas, pendentes, em andamento e concluídas), **barra de busca** e criação de tarefa em uma janela (modal).
- **Calendário:** agenda do usuário com atalho para criar uma nova tarefa.
- **Estatísticas:** taxa de conclusão, tarefas concluídas, entregues no prazo e sequência ativa, com gráficos de produtividade semanal e distribuição por status, e filtro de período (7 dias, 30 dias ou este ano).
- **Configurações:** perfil da conta, preferências e notificações (aviso antes do vencimento, integração com conta Google e relatório semanal), troca de senha e exclusão de conta.

**Tarefas**
- Cada tarefa tem **título**, **categoria** (Estudos, Trabalho ou Vida pessoal), **prazo**, **prioridade** (baixa, média ou alta) e **status** (pendente, em andamento ou concluída).
- As tarefas ficam salvas por usuário no `localStorage`.

**Interface e experiência**
- Menu lateral igual em todas as telas internas.
- Janelas de confirmação feitas com o elemento `<dialog>` do HTML.
- Fonte **Space Grotesk** (Google Fonts).
- Layout pensado para diferentes tamanhos de tela.

**Próximos passos**
- Quadro **Kanban**, cronômetro **Pomodoro** e modo **claro e escuro**.
- Calendário dinâmico com as tarefas por data e estatísticas calculadas com as tarefas reais.
- Fluxo completo de recuperação de senha e salvamento do perfil.

---

## Tecnologias utilizadas

- **HTML5** (estrutura semântica e `<dialog>`)
- **CSS3** (um arquivo por página)
- **JavaScript (ES6+)** (validações e lógica)
- **Web Storage API (`localStorage`)** (persistência dos dados)
- **Git e GitHub** (versionamento e trabalho em grupo)

---

## Como executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/Gabriel67OFC/Projeto-gerenciador-de-tarefas-Task-Flow-.git
   ```
2. Abra o arquivo `pgn-inicial.html` no navegador (ou use a extensão **Live Server** do VS Code).
3. Crie uma conta em **Criar Conta** e faça login para explorar o sistema.

Não é preciso instalar nada. Basta um navegador moderno com JavaScript habilitado.
