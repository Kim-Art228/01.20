const mainTitle = document.querySelector("#main-title");
const themeBtn = document.querySelector("#theme-toggle");
const taskCount = document.querySelector("#task-count");
const addBtn = document.querySelector("#add-btn");
const input = document.querySelector("#user-input");
const list = document.querySelector("#list");

mainTitle.textContent = "Welcome to the Art's Page";
mainTitle.style.color = "green";
mainTitle.style.fontSize = "50px";


// theme
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});



// add task
function addTask() {
    const text = input.value.trim();
    if (text === "") return;

    const task = document.createElement("li");
    const date = new Date().toLocaleString();

    task.innerHTML = `
        <span class="task-text">${text}</span>
        <small> (${date})</small>
    `;

    task.style.cursor = "pointer";
    list.appendChild(task);
    input.value = "";
    updateCount();
}

addBtn.addEventListener("click", addTask);

// enter
input.addEventListener("keydown", (event) => {
    if (event.key == "Enter") {
        addTask();
    }
});


// complete
list.addEventListener("click", (event) => {
    const task = event.target.closest("li");
    if (!task) return;

    task.classList.toggle("completed");
});


// edit
list.addEventListener("dblclick", (event) => {
    const task = event.target.closest("li");
    if (!task) return;

    const tasktext = task.querySelector(".task-text");
    const newText = prompt("Edit task:", tasktext.textContent);

    if (newText && newText.trim()) {
        tasktext.textContent = newText.trim();
    }
});


// count
function updateCount() {
    taskCount.textContent = `Tasks: ${list.children.length}`;
}
updateCount();


// delete
list.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    const task = event.target.closest("li");
    if (!task) return;

    task.remove();
    updateCount();
});
