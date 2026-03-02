const todoList = JSON.parse(localStorage.getItem('cart')) || [];
const addButton = document.querySelector(".js-add-button");
function addTodo() {
  let html = "";
  todoList.forEach((todoObject, index) => {
    const { dueDate, name } = todoObject;
    html += `  <div class="box">
                    <p class="action-name">${name}</p>
                    <p class="date-selector">${dueDate} <input class="did-action" type="checkbox"></p>
                    <p class="delete-button js-delete-button " onclick="" data-index="${index}">Delete</p>
                </div>`;
  });
  document.querySelector(".actions-list").innerHTML = html;
}
addButton.addEventListener("click", () => {
  const inputElement = document.querySelector(".action-input");
  const name = inputElement.value;
  const dateElement = document.querySelector(".date-input");
  const dueDate = dateElement.value;
  todoList.push({
    name,
    dueDate,
  });
  addTodo();
   localStorage.setItem('cart',JSON.stringify(todoList))
});
addTodo();  

document.querySelector(".actions-list").addEventListener("click", (e) => {
  if (e.target.classList.contains("js-delete-button")) {
    const index = Number(e.target.dataset.index);
    todoList.splice(index, 1);
    addTodo();
    localStorage.setItem('cart',JSON.stringify(todoList))
  }
});
document.querySelector(".actions-list").addEventListener("click", (e) => {
  if (e.target.classList.contains("did-action")) {
    const actionName = e.target.closest(".box");
    if (e.target.checked) {
      actionName.style.textDecoration = "line-through";
      actionName.style.color = "gray";
      
    } else {
      actionName.style.textDecoration = "none";
      actionName.style.color = "black";
    }
  }
});
