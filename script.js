const taskForm = document.getElementById("task-form");
const addTaskButton = document.getElementById("add-task-btn");
const closeTaskButton = document.getElementById("close-task-btn");
const titleInput = document.getElementById("title-input");
const dateInput = document.getElementById("date-input");
const descriptionInput = document.getElementById("description-input");
const addOrUpdateButton = document.getElementById("add-or-update-form");
const displayTasks = document.querySelector(".display-tasks");
const confirmCloseDialog = document.getElementById("confirm-close-btn-dialog");
const cancelBtn = document.querySelector(".cancel-btn");
const discardBtn = document.querySelector(".discard-btn");

const taskData = JSON.parse(localStorage.getItem("data")) || [] ;

let currentTask = {};



//validate title inputs

const removeSpecialChars = (text) => {
    return text.trim().replace(/[^a-zA-Z0-9\-\s]/g, "");
}

//Now let's add a function to add or update tasks

const addOrUpdate = () => {
    if(!titleInput.value.trim()){
        alert("Please add a title to create a Task!")
        return;
    }

    //let's track each item
    const dataArrIndex = taskData.findIndex((item) => item.id === currentTask.id)
    const taskObj = {
        id : `${removeSpecialChars(titleInput.value).toLowerCase().split(" ").join("-")}-${Date.now()}`,
        title : titleInput.value,
        date : dateInput.value,
        description : descriptionInput.value,
        completed : false
    }

    if (dataArrIndex === -1){
        taskData.unshift(taskObj);
    }else {
        taskData[dataArrIndex] = taskObj;
    };

    console.log(taskObj.id);

    localStorage.setItem("data", JSON.stringify(taskData));
    updateTaskContainer();
    updateCompletedCount();
    remainingTasksCount();
    reset();
}

const updateTaskContainer = () => {
    displayTasks.innerHTML = "";

    taskData.forEach(({id, title, date, description, completed}) =>
        displayTasks.innerHTML += `
    <div class="tasks ${completed ? "completed" : ""}" id="${id}">
    <label class="checkbox-label">
    <input type="checkbox" 
     class="checkbox"
     data-id = "${id}"
    ${completed ? "checked" : ""}
    />
    Completed</label>
    <p><strong>Title:</strong>${title}</p>
    <p><strong>Date:</strong>${date}</p>
    <p><strong>Description</strong>${description}</p>  
    <button type="button" class="task-btn edi" onclick="editTask(this)">Edit</button>
    <button type="button" class="task-btn del" onclick="deleteTask(this)">Delete</button>
    </div>
    `
    )

    
};



// Completed counts
const updateCompletedCount = () =>{
    const completed = taskData.filter((task) => task.completed).length;

    document.getElementById("completed-count").textContent = completed;
};

//Remaining Tasks
const remainingTasksCount = () => {
    const remaining = taskData.filter((task) => !task.completed).length;

    document.getElementById("remaining-count").textContent = remaining;
}

//Listen for completed checkboxes

displayTasks.addEventListener("change", (e) => {

    if (!e.target.classList.contains("checkbox")) return;
    
    const taskId = e.target.dataset.id;

    const taskDiv = e.target.closest(".tasks");

    //update data model
    const task = taskData.find((item) => item.id === taskId);

    task.completed = e.target.checked;

    //toggle-Ui for completed tasks
    taskDiv.classList.toggle("completed", e.target.checked);

    localStorage.setItem("data", JSON.stringify(taskData));

    updateCompletedCount();
    remainingTasksCount(); 



});

//let's delete a task

const deleteTask = (buttonEl) => {
    //find index of task in the task data array
    const dataArrIndex = taskData.findIndex((item) => item.id === buttonEl.parentElement.id);
// remove the task from the Dom
    buttonEl.parentElement.remove();
//Remove from the array
    taskData.splice(dataArrIndex,1);
    localStorage.setItem("data", JSON.stringify(taskData));
    updateCompletedCount();
    remainingTasksCount();
}

//edit a task

const editTask = (buttonEl) => {
    const dataArrIndex = taskData.findIndex((item) => item.id === buttonEl.parentElement.id);

    currentTask = taskData[dataArrIndex];

    titleInput.value = currentTask.title
    dateInput.value = currentTask.date
    descriptionInput.value = currentTask.description

    addOrUpdateButton.innerText = "Update Task";

    taskForm.classList.toggle("hidden");
}

//reset the form fields

const reset = () => {
    addOrUpdateButton.innerText = "Add Task";
    titleInput.value = "";
    dateInput.value = "";
    descriptionInput.value = "";
    taskForm.classList.toggle("hidden");
    currentTask = {};
}

if (taskData.length) {
  updateTaskContainer();
  updateCompletedCount();
  remainingTasksCount();
}


//configure close form button with modal prompt (dialog)

closeTaskButton.addEventListener("click", ()=> {
    //check if there are values in the input fields or trying to edit an existing task
    const formContainsValues = titleInput.value || dateInput.value || descriptionInput.value;
    const formValuesUpdated = titleInput.value !== currentTask.title || dateInput.value !== currentTask.date || descriptionInput.value !== currentTask.description;

    if (formContainsValues && formValuesUpdated){
        confirmCloseDialog.showModal();
    } else {
        reset();
    }
    });

cancelBtn.addEventListener("click", () => confirmCloseDialog.close());

discardBtn.addEventListener("click", () =>
{
    confirmCloseDialog.close();
    reset();
}
)


// lets open a task form when we click add Task button

addTaskButton.addEventListener("click", ()=>{
    taskForm.classList.toggle("hidden");
});

//Submit a new task or an update
taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addOrUpdate();
    
});







;