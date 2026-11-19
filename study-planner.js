const subjectInput = document.getElementById("subject");
const taskInput = document.getElementById("task");
const timeInput = document.getElementById("studyTime");

const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];


//  ADD TASK 

addTaskBtn.addEventListener("click", function () {

    const subject = subjectInput.value.trim();
    const task = taskInput.value.trim();
    const time = timeInput.value;


    // Check empty fields
    if (subject === "" || task === "" || time === "") {

        alert("Please fill all the fields!");

        return;
    }


    // Create task object
    const newTask = {
        subject: subject,
        task: task,
        time: time,
        completed: false
    };


    tasks.push(newTask);

    localStorage.setItem("studyTasks",JSON.stringify(tasks));


    // Clear inputs
    subjectInput.value = "";
    taskInput.value = "";
    timeInput.value = "";


    displayTasks();

});


//  DISPLAY TASKS 

function displayTasks() {

    taskList.innerHTML = "";


    if (tasks.length === 0) {

        taskList.innerHTML = `
            <div class="empty-plan">

                <div>📚</div>

                <p>
                    No study tasks added yet.
                </p>

                <span>
                    Add your first task above!
                </span>

            </div>
        `;

        updateTaskCount();

        return;
    }


    tasks.forEach(function (item, index) {

        const taskCard = document.createElement("div");

        taskCard.classList.add("task-card");


        if (item.completed) {
            taskCard.classList.add("completed");
        }


        taskCard.innerHTML = `

            <div class="task-info">

                <div class="task-icon">
                    📚
                </div>

                <div>

                    <h3>
                        ${item.subject}
                    </h3>

                    <p>
                        ${item.task}
                    </p>

                </div>

            </div>


            <div class="task-time">
                ⏰ ${item.time}
            </div>


            <button
                class="complete-btn"
                onclick="completeTask(${index})"
            >
                ${item.completed ? "✓ Completed" : "Mark Complete"}
            </button>

        `;


        taskList.appendChild(taskCard);

    });


    updateTaskCount();

}


// COMPLETE TASK 

function completeTask(index) {

    tasks[index].completed = !tasks[index].completed;

    localStorage.setItem("studyTasks",JSON.stringify(tasks));

    displayTasks();

}


//  TASK COUNT 

function updateTaskCount() {

    const total = tasks.length;

    const completed = tasks.filter(
        function (item) {
            return item.completed;
        }
    ).length;


    taskCount.textContent =
        `${completed}/${total} Completed`;

}

displayTasks();