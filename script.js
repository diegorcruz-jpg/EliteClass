// ========================================
// ELITECLASS - SISTEMA DE ATIVIDADES
// ========================================

// Lista de turmas
const turmas = [
    "1° ANC-01",
    "1° ANC-02",
    "1° IPI-01",
    "1° IPI-02",
    "1° RDC-01",
    "2° MCN-01",
    "2° ANC-01",
    "2° ANC-02",
    "2° IPI-01",
    "2° IPI-02",
    "2° MSI-01",
    "3° ESP-01",
    "3° ANC-01",
    "3° IPI-01",
    "3° IPI-02",
    "3° MSI-01"
];

// Cores dos cards
const cores = [
    "#ff8968",
    "#4285f4",
    "#34a853",
    "#8e72c7",
    "#e5a04b",
    "#00a6a6"
];

// ========================================
// ARMAZENAMENTO
// ========================================

function getData() {
    let data = localStorage.getItem("ceemtiData");

    if (!data) {
        data = {};

        turmas.forEach(t => {
            data[t] = {
                tasks: [],
                notices: []
            };
        });

        saveData(data);
        return data;
    }

    data = JSON.parse(data);

    // Garantir que todas as turmas existam
    turmas.forEach(t => {
        if (!data[t]) {
            data[t] = {
                tasks: [],
                notices: []
            };
        }
    });

    saveData(data);

    return data;
}

function saveData(data) {
    localStorage.setItem(
        "ceemtiData",
        JSON.stringify(data)
    );
}

// ========================================
// USUÁRIO
// ========================================

function setUser(user) {
    localStorage.setItem(
        "ceemtiUser",
        JSON.stringify(user)
    );
}

function getUser() {
    return JSON.parse(
        localStorage.getItem("ceemtiUser")
    );
}

function clearUser() {
    localStorage.removeItem("ceemtiUser");
}

// ========================================
// LOGIN
// ========================================

function initLogin() {

    const form = document.getElementById("loginForm");

    if (!form) return;

    form.addEventListener("submit", function(e) {

        e.preventDefault();

        const username = document
            .getElementById("username")
            .value.trim();

        const password = document
            .getElementById("password")
            .value;

        const isProfessor = document
            .getElementById("isProfessor")
            .checked;

        if (!username) {
            alert("Digite o nome de usuário.");
            return;
        }

        if (isProfessor) {

            // Senha de demonstração do professor
            if (password !== "***") {
                alert("Senha de professor incorreta.");
                return;
            }

            setUser({
                username: username,
                role: "professor"
            });

        } else {

            setUser({
                username: username,
                role: "aluno"
            });
        }

        window.location.href = "dashboard.html";
    });
}

// ========================================
// DASHBOARD
// ========================================

function initDashboard() {

    const user = getUser();

    if (!user) {
        window.location.href = "index.html";
        return;
    }

    const mainContent = document.getElementById("mainContent");

    const dashboardTitle = document.getElementById("dashboardTitle");

    const logoutBtn = document.getElementById("logoutBtn");

    logoutBtn.onclick = function() {

        clearUser();

        window.location.href = "index.html";
    };

    let data = getData();

    // ====================================
    // PROFESSOR
    // ====================================

    if (user.role === "professor") {

        dashboardTitle.textContent =
            `Bem-vindo(a), Professor(a) ${user.username}`;

        mainContent.innerHTML = "";

        const titulo = document.createElement("h2");
        titulo.textContent = "Publicar atividades e avisos";

        const turmaLabel = document.createElement("label");
        turmaLabel.textContent = "Selecione a turma:";
        turmaLabel.style.display = "block";
        turmaLabel.style.marginBottom = "8px";

        const turmaSelect = document.createElement("select");

        turmas.forEach(t => {

            const option = document.createElement("option");

            option.value = t;
            option.textContent = t;

            turmaSelect.appendChild(option);
        });

        turmaSelect.style.marginBottom = "25px";

        // Formulário de atividade
        const tarefaDiv = document.createElement("div");
        tarefaDiv.className = "form-group";

        const tarefaLabel = document.createElement("label");
        tarefaLabel.textContent = "Nova Atividade:";

        const tarefaInput = document.createElement("textarea");
        tarefaInput.rows = 4;
        tarefaInput.placeholder =
            "Digite a atividade para a turma selecionada";

        const postTaskBtn = document.createElement("button");
        postTaskBtn.textContent = "Publicar Atividade";
        postTaskBtn.className = "post-btn";

        tarefaDiv.append(
            tarefaLabel,
            tarefaInput,
            postTaskBtn
        );

        // Formulário de aviso
        const avisoDiv = document.createElement("div");
        avisoDiv.className = "form-group";

        const avisoLabel = document.createElement("label");
        avisoLabel.textContent = "Novo Aviso:";

        const avisoInput = document.createElement("textarea");
        avisoInput.rows = 4;
        avisoInput.placeholder =
            "Digite o aviso para a turma selecionada";

        const postNoticeBtn = document.createElement("button");
        postNoticeBtn.textContent = "Publicar Aviso";
        postNoticeBtn.className = "post-btn";

        avisoDiv.append(
            avisoLabel,
            avisoInput,
            postNoticeBtn
        );

        mainContent.append(
            titulo,
            turmaLabel,
            turmaSelect,
            tarefaDiv,
            avisoDiv
        );

        // Publicar atividade
        postTaskBtn.onclick = function() {

            const turma = turmaSelect.value;
            const text = tarefaInput.value.trim();

            if (!text) {
                alert("Digite a atividade antes de publicar.");
                return;
            }

            data[turma].tasks.push({
                id: Date.now(),
                text: text,
                completed: false
            });

            saveData(data);

            tarefaInput.value = "";

            alert(`Atividade publicada para ${turma}!`);
        };

        // Publicar aviso
        postNoticeBtn.onclick = function() {

            const turma = turmaSelect.value;
            const text = avisoInput.value.trim();

            if (!text) {
                alert("Digite o aviso antes de publicar.");
                return;
            }

            data[turma].notices.push(text);

            saveData(data);

            avisoInput.value = "";

            alert(`Aviso publicado para ${turma}!`);
        };

    }

    // ====================================
    // ALUNO
    // ====================================

    else {

        dashboardTitle.textContent = "Turmas";

        mainContent.innerHTML = "";

        const turmaListDiv = document.createElement("div");

        turmaListDiv.className = "turma-list";

        turmas.forEach((turma, index) => {

            // Criar card
            const card = document.createElement("article");

            card.className = "turma-card";

            // Cabeçalho
            const header = document.createElement("div");

            header.className = "turma-header";

            header.style.backgroundColor =
                cores[index % cores.length];

            // Nome da turma
            const titulo = document.createElement("h2");

            titulo.textContent = `${turma}-EMI-2026`;

            // Nome da escola
            const escola = document.createElement("p");

            escola.textContent = "CEEMTI BAIXO GUANDU";

            header.append(titulo, escola);

            // Logotipo
            const logo = document.createElement("div");

            logo.className = "turma-logo";

            logo.innerHTML = `
                <span>EC</span>
                <small>CEEMTI BG</small>
            `;

            // Descrição
            const descricao = document.createElement("div");

            descricao.className = "turma-descricao";

            const texto = document.createElement("p");

            texto.textContent =
                "Acesse as atividades e avisos disponibilizados pelos professores para sua turma.";

            descricao.appendChild(texto);

            // Rodapé
            const footer = document.createElement("div");

            footer.className = "turma-footer";

            footer.innerHTML = `
                <span title="Atividades">▣</span>
                <span title="Arquivos">▱</span>
                <span title="Mais opções">⋮</span>
            `;

            // Montagem
            card.append(
                header,
                logo,
                descricao,
                footer
            );

            // Abrir turma
            card.addEventListener("click", function() {

                mostrarAtividadesTurma(
                    turma,
                    data,
                    mainContent
                );

            });

            turmaListDiv.appendChild(card);

        });

        mainContent.appendChild(turmaListDiv);
    }
}

// ========================================
// MOSTRAR ATIVIDADES DA TURMA
// ========================================

function mostrarAtividadesTurma(turma, data, container) {

    container.innerHTML = "";

    // Título
    const titulo = document.createElement("h2");

    titulo.textContent = "Turma: " + turma;

    container.appendChild(titulo);

    // ====================================
    // AVISOS
    // ====================================

    const avisoTitulo = document.createElement("h3");

    avisoTitulo.textContent = "Avisos";

    avisoTitulo.style.marginBottom = "12px";

    container.appendChild(avisoTitulo);

    const notices = data[turma].notices || [];

    if (notices.length > 0) {

        notices.forEach((notice, index) => {

            const div = document.createElement("div");

            div.className = "notice";

            div.textContent =
                `Aviso ${index + 1}: ${notice}`;

            container.appendChild(div);
        });

    } else {

        const mensagem = document.createElement("p");

        mensagem.textContent =
            "Nenhum aviso para esta turma.";

        mensagem.style.marginBottom = "20px";

        container.appendChild(mensagem);
    }

    // ====================================
    // ATIVIDADES
    // ====================================

    const atividadeTitulo = document.createElement("h3");

    atividadeTitulo.textContent = "Atividades";

    atividadeTitulo.style.marginBottom = "12px";

    container.appendChild(atividadeTitulo);

    const tasks = data[turma].tasks || [];

    if (tasks.length === 0) {

        const mensagem = document.createElement("p");

        mensagem.textContent =
            "Nenhuma atividade disponível para esta turma.";

        container.appendChild(mensagem);

    } else {

        const ul = document.createElement("ul");

        ul.className = "task-list";

        tasks.forEach(task => {

            const li = document.createElement("li");

            if (task.completed) {
                li.classList.add("completed");
            }

            const texto = document.createElement("span");

            texto.textContent = task.text;

            const btn = document.createElement("button");

            btn.textContent =
                task.completed ? "Desmarcar" : "Concluir";

            btn.className = "complete-btn";

            btn.onclick = function() {

                task.completed = !task.completed;

                saveData(data);

                mostrarAtividadesTurma(
                    turma,
                    data,
                    container
                );
            };

            li.append(texto, btn);

            ul.appendChild(li);
        });

        container.appendChild(ul);
    }

    // ====================================
    // VOLTAR
    // ====================================

    const voltarBtn = document.createElement("button");

    voltarBtn.textContent = "← Voltar para Turmas";

    voltarBtn.className = "voltar-btn";

    voltarBtn.onclick = function() {

        initDashboard();
    };

    container.appendChild(voltarBtn);
}

// ========================================
// INICIALIZAÇÃO
// ========================================

document.addEventListener("DOMContentLoaded", function() {

    if (document.getElementById("loginForm")) {
        initLogin();
    }

    if (document.getElementById("dashboardTitle")) {
        initDashboard();
    }

});
