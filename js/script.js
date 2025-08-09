const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const filterStatus = document.getElementById("filter-status");
const deleteAllBtn = document.getElementById("delete-all-btn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function renderTodos(filter = "all") {
    todoList.innerHTML = "";

    const filteredTodos = todos.filter(todo => {
        if (filter === "pending") return !todo.completed;
        if (filter === "completed") return todo.completed;
        return true;
    });

    if (filteredTodos.length === 0) {
        todoList.innerHTML = `<tr><td colspan="4" style="text-align:center;">No task found</td></tr>`;
        return;
    }

    filteredTodos.forEach((todo, index) => {
        const row = document.createElement("tr");
        row.classList.add("fade-in");

        row.innerHTML = `
            <td>${todo.task}</td>
            <td>${todo.date}</td>
            <td class="${todo.completed ? 'status-completed' : 'status-pending'}">
                ${todo.completed ? 'Completed' : 'Pending'}
            </td>
            <td>
                <button class="action-btn complete-btn" onclick="toggleComplete(${todos.indexOf(todo)})">
                    ${todo.completed ? 'Undo' : 'Complete'}
                </button>
                <button class="action-btn delete-btn" onclick="deleteTodo(${todos.indexOf(todo)})">
                    Delete
                </button>
            </td>
        `;

        todoList.appendChild(row);
    });
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function addTodo() {
    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (!task || !date) {
        alert("Please fill out both fields!");
        return;
    }

    todos.push({ task, date, completed: false });
    saveTodos();
    todoInput.value = "";
    dateInput.value = "";
    renderTodos(filterStatus.value);
}

function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos(filterStatus.value);
}

function deleteTodo(index) {
    const rows = todoList.querySelectorAll("tr");
    const row = rows[index];
    if (row) {
        row.classList.add("fade-out");
        setTimeout(() => {
            todos.splice(index, 1);
            saveTodos();
            renderTodos(filterStatus.value);
        }, 400);
    }
}

function deleteAllTodos() {
    if (confirm("Are you sure you want to delete all tasks?")) {
        todos = [];
        saveTodos();
        renderTodos(filterStatus.value);
    }
}

addBtn.addEventListener("click", addTodo);
deleteAllBtn.addEventListener("click", deleteAllTodos);
filterStatus.addEventListener("change", () => renderTodos(filterStatus.value));

renderTodos();
