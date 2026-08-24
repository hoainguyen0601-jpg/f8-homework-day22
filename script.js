const addBtn = document.querySelector(".add-btn");
const addTaskModal = document.querySelector("#addTaskModal");
const modalClose = document.querySelector(".modal-close");
const cancelBtn = document.querySelector(".btn-secondary");
const taskTitle = document.querySelector("#taskTitle");

const taskGrid = document.querySelector(".task-grid");
const formElement = document.querySelector(".todo-app-form");
const taskDescription = document.querySelector("#taskDescription");
const taskCategory = document.querySelector("#taskCategory");
const taskPriority = document.querySelector("#taskPriority");
const startTime = document.querySelector("#startTime");
const endTime = document.querySelector("#endTime");
const taskDate = document.querySelector("#taskDate");
const taskColor = document.querySelector("#taskColor")

let todoTasks = [];

// open modal
addBtn.addEventListener("click", function(){
    addTaskModal.className = "modal-overlay show";
    setTimeout(()=>{
        taskTitle.focus();
    },10)
})
// close modal
function closeModal(){
    addTaskModal.className = "modal-overlay";
}
modalClose.addEventListener("click",closeModal);
cancelBtn.addEventListener("click", closeModal);

// Submit form
formElement.addEventListener("submit", function(event){
    event.preventDefault();
    const newTask ={
        title : taskTitle.value,
        description : taskDescription.value,
        category : taskCategory.value,
        priority : taskPriority.value,
        startTime : startTime.value,
        endTime: endTime.value,
        dueDate: taskDate.value,
        cardColor: taskColor.value,
        isCompleted: false,
    };
    todoTasks.unshift(newTask);
    renderTasks();
    formElement.reset();
    closeModal();
});

// Render tasks
function renderTasks() {
    taskGrid.innerHTML = "";

    todoTasks.forEach(function(task){
        const taskCard = document.createElement("div");
        taskCard.className = `task-card ${task.cardColor}`;

        if (task.isCompleted) {
            taskCard.classList.add("completed");
        }
        taskCard.innerHTML = `
         <div class="task-header">
                    <h3 class="task-title">${task.title}</h3>
                    <button class="task-menu">
                        <i class="fa-solid fa-ellipsis fa-icon"></i>
                        <div class="dropdown-menu">
                            <div class="dropdown-item">
                                <i class="fa-solid fa-pen-to-square fa-icon"></i>
                                Edit
                            </div>
                            <div class="dropdown-item complete">
                                <i class="fa-solid fa-check fa-icon"></i>
                                ${task.isCompleted ? "Mark as Active" : "Mark as Complete"}
                            </div>
                            <div class="dropdown-item delete">
                                <i class="fa-solid fa-trash fa-icon"></i>
                                Delete
                            </div>
                        </div>
                    </button>
                </div>
                <p class="task-description">${task.description}</p>
                <div class="task-time">${task.startTime} - ${task.endTime}</div>`;
                taskGrid.appendChild(taskCard);
    })
}
renderTasks();