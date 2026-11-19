const goals = document.querySelectorAll(".goal-item");
const goalCount = document.getElementById("goalCount");

goals.forEach((goal) => {
  goal.addEventListener("click", () => {
    goal.classList.toggle("completed");

    const icon = goal.querySelector("span");

    if (goal.classList.contains("completed")) {
      icon.textContent = "✔";
    } else {
      icon.textContent = "○";
    }

    const completedGoals = document.querySelectorAll(
      ".goal-item.completed",
    ).length;

    goalCount.textContent = `${completedGoals}/${goals.length}`;

    const progress =
      goals.length === 0
        ? 0
        : Math.round((completedGoals / goals.length) * 100);

    const goalProgress = document.getElementById("goalProgress");

    if (goalProgress) {
      goalProgress.textContent = `${progress}%`;
    }
  });
});
//  STUDY PLANNER TASKS 

const savedTasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

const plannerTasks = document.getElementById("plannerTasks");

if (plannerTasks) {
  if (savedTasks.length === 0) {
    plannerTasks.innerHTML = `
            <p>No study tasks added yet.</p>
        `;
  } else {
    plannerTasks.innerHTML = "";

    savedTasks.forEach((item) => {
      const task = document.createElement("div");

      task.classList.add("planner-task");

      task.innerHTML = `
                <strong>${item.subject}</strong>
                <span>${item.task}</span>
                <small>⏰ ${item.time} ${item.completed ? " • ✅ Completed" : " • ⏳ Pending"}</small> `;

      plannerTasks.appendChild(task);
    });
  }
}
//  SUBJECT COUNT 

const subjectCount = document.getElementById("subjectCount");

if (subjectCount) {
  const subjects = [
    "Mathematics",
    "Computer Science",
    "Python",
    "Web Development",
    "DBMS",
    "Other Subjects",
  ];

  subjectCount.textContent = subjects.length;
}

//  QUIZ COUNT 

const quizCount = document.getElementById("quizCount");

if (quizCount) {
  const completedQuizzes = 12;

  quizCount.textContent = completedQuizzes;
}

//  STUDY TIME 

const studyTimeCount = document.getElementById("studyTimeCount");

if (studyTimeCount) {
  const studyHours = 18;

  studyTimeCount.textContent = `${studyHours}h`;
}

//  GOAL PROGRESS 

const goalProgress = document.getElementById("goalProgress");

if (goalProgress) {
  const totalGoals = document.querySelectorAll(".goal-item").length;
  const completedGoals = document.querySelectorAll(
    ".goal-item.completed",
  ).length;

  const progress =
    totalGoals === 0 ? 0 : Math.round((completedGoals / totalGoals) * 100);

  goalProgress.textContent = `${progress}%`;
}
