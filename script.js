const addBtn = document.getElementById("addBtn");
const taskName = document.getElementById("taskName");
const priority = document.getElementById("priority");
const taskList = document.getElementById("taskList");
const completedList = document.getElementById("completedList");

addBtn.addEventListener("click", addTask);

function addTask() {
    if (taskName.value.trim() === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task", priority.value);

    taskDiv.innerHTML = `
        <span><strong>${taskName.value}</strong></span>

        <div class="d-flex gap-2">
            <button class="btn btn-success btn-sm finishBtn">
                <i class="bi bi-check-circle"></i>
            </button>

            <button class="btn btn-danger btn-sm deleteBtn">
                <i class="bi bi-trash3"></i>
            </button>
        </div>
    `;

    // REMOVER TAREFA
    
    // CONCLUIR TAREFA
    taskDiv.querySelector(".finishBtn")
        .addEventListener("click", () => completeTask(taskDiv));
        
     // BOTÃO EXCLUIR//
    taskDiv.querySelector(".deleteBtn").addEventListener("click", () => {
        taskToDelete = taskDiv;   
        deleteModal.show();       
    });

    taskList.appendChild(taskDiv);
    taskName.value = "";
}

function completeTask(task) {
    const completedTask = document.createElement("div");
    completedTask.classList.add("task", task.classList[1]);

    const now = new Date().toLocaleString();

    completedTask.innerHTML = `
        <div>
            <strong>${task.querySelector("strong").textContent}</strong>
            <br>
            <small>Concluída em: ${now}</small>
        </div>
    `;

    completedList.appendChild(completedTask);
    task.remove();
}

// ABRIR MODAL AUTOMATICAMENTE
document.addEventListener("DOMContentLoaded", () => {
    const modal = new bootstrap.Modal(document.getElementById("welcomeModal"));
    modal.show();
});

// SALVAR NOME E EXIBIR MENSAGEM
document.getElementById("saveName").addEventListener("click", () => {
    const name = document.getElementById("userName").value.trim();

    if (name === "") {
        alert("Por favor, digite seu nome!");
        return;
    }

    // Exibe saudação no topo
    const h1 = document.querySelector("h1");
    h1.innerHTML = `Lista de Tarefas (Bem-vindo, ${name}!)`;

    // Fechar modal
    const modal = bootstrap.Modal.getInstance(document.getElementById("welcomeModal"));
    modal.hide();
});







