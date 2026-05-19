const listContainer = document.querySelector(".list-container");
const resultInput = document.querySelector("#result-input");
const addBtn = document.querySelector("button");

const todoArr = JSON.parse(localStorage.getItem("todos")) || [];

renderTodos();

resultInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

addBtn.addEventListener("click", (e) => {
  e.preventDefault();

  let todo = resultInput.value.trim();

  // if (todo === "") return;

  if (todo === "") {
    resultInput.setAttribute("placeholder", "ohh bhai phle type to krle 😂");
    return;
  }
  resultInput.addEventListener("focus", () => {
    resultInput.placeholder = "Enter your task";
  });

  todoArr.push({
    text: todo,
    completed: false,
  });

  localStorage.setItem("todos", JSON.stringify(todoArr));

  renderTodos();

  resultInput.value = "";
});

function renderTodos() {
  listContainer.innerHTML = "";

  todoArr.forEach((todo, index) => {
    const div = document.createElement("div");
    div.className = "task-div";

    const task = document.createElement("p");
    task.innerText = todo.text;
    if (todo.completed) {
      task.classList.add("completed");
    }

    const doneBtn = document.createElement("button");
    doneBtn.innerText = "Done";

    doneBtn.addEventListener("click", () => {
      todo.completed = !todo.completed;

      localStorage.setItem("todos", JSON.stringify(todoArr));

      renderTodos();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Remove";

    deleteBtn.addEventListener("click", () => {
      todoArr.splice(index, 1);

      localStorage.setItem("todos", JSON.stringify(todoArr));

      renderTodos();
    });

    div.append(task, doneBtn, deleteBtn);

    listContainer.append(div);
  });
}
