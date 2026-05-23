<<<<<<< HEAD
import { saveProjects } from "../data/projectData";
=======
>>>>>>> main
export function displayTasks(project) {
  let tasks = document.querySelector(".tasks");
  tasks.innerHTML = "";

  project.tasks.forEach((task) => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task-item";
<<<<<<< HEAD

    if (task.completed) {
      taskDiv.style.textDecoration = "line-through";
    }
    taskDiv.innerText = `${task.title}
    ${task.dueDate}

    `;
    //changing colours on basis of priotity
    if(task.priority==="high"){
      taskDiv.style.backgroundColor="#FFD6D6";
    }else if (task.priority==="medium"){
      taskDiv.style.backgroundColor="#FFF3CC";
    }else {
      taskDiv.style.backgroundColor="#D6FFD6";
    }


    //completion toggle button
    const completeButton = document.createElement("button");
    completeButton.className = "complete-btn";

    if (task.completed) completeButton.innerText = "Mark as Incomplete";
    else completeButton.innerText = "Mark as Completed";

    completeButton.addEventListener("click", () => {
      task.completed = !task.completed;
       saveProjects();
      displayTasks(project);
     
    });
    taskDiv.appendChild(completeButton);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => {
      const taskIndex = project.tasks.findIndex((t) => t === task);
      if (taskIndex > -1) {
        project.tasks.splice(taskIndex, 1);
         saveProjects();
        displayTasks(project); // refresh UI
      }
    });
    taskDiv.appendChild(deleteBtn);
    tasks.appendChild(taskDiv);
  });


}
=======
    taskDiv.innerText = `${task.title}
    ${task.description}
    ${task.dueDate}
    ${task.priority}

    `;
    tasks.appendChild(taskDiv);
  });
}
>>>>>>> main
