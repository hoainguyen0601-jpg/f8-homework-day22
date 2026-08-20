const addBtn = document.querySelector(".add-btn");
const addTaskModal = document.querySelector("#addTaskModal");
const modalClose = document.querySelector(".modal-close");
const cancelModal = document.querySelector(".btn-secondary");

const taskTitle = document.querySelector("#taskTitle");



// open modal 
addBtn.addEventListener("click",function(){
    addTaskModal.className = "modal-overlay show";
    taskTitle.focus();

});

// close modal
function closeModal(){
    addTaskModal.className = "modal-overlay";
}
modalClose.addEventListener("click", closeModal);
cancelModal.addEventListener("click",closeModal);