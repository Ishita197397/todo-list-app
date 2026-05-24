import { dialog1 } from "../components/projectDialog";
import { dialog2 } from "../components/newTaskDialog";
import { projects, addProject, saveProjects } from "../data/projectData";
import { newToDO } from "../data/toDo";
import { displayProjects } from "../components/projectDisplay";
import { displayTasks } from "../components/taskDisplay";

let selectedProjectName = "";
let CloseButton1 = dialog1.querySelector(".close");
CloseButton1.addEventListener("click", () => dialog1.close());

let SubmitButton1 = dialog1.querySelector(".Submit");
SubmitButton1.addEventListener("click", (event) => {
  event.preventDefault();

  let formElement = dialog1.querySelector("form").elements;

  if (formElement.projectName.value) {
    addProject(formElement.projectName.value);
    displayProjects();
  }

  formElement.projectName.value = "";
  dialog1.close();
});

export function showNewProjectDialog() {
  dialog1.showModal();
}

let CloseButton2 = dialog2.querySelector(".close");
CloseButton2.addEventListener("click", () => dialog2.close());

let SubmitButton2 = dialog2.querySelector(".Submit");
SubmitButton2.addEventListener("click", (event) => {
  event.preventDefault();

  const project = projects.find((p) => p.name === selectedProjectName);

  if (project) {
    let formElement = dialog2.querySelector("form").elements;
    const title = formElement.title.value;
    const description = formElement.description.value;
    const dueDate = formElement.deadline.value;
    const priority = formElement.priority.value;

    if (title) {
      const task = newToDO(title, description, dueDate, priority);
      project.tasks.push(task);
      saveProjects();
      displayTasks(project);
      formElement.title.value = "";
      formElement.description.value = "";
      formElement.deadline.value = "";
      formElement.priority.value = "low";

      dialog2.close();
    }
  }
});
export function showNewTaskDialog() {
  dialog2.showModal();
}

document.querySelector(".project-list").addEventListener("click", (e) => {
  const item = e.target.closest(".project-item");

  if (item) {
    selectedProjectName = item.firstChild.textContent;
    console.log("Selected:", selectedProjectName);

    const project = projects.find((p) => p.name === selectedProjectName);

    if (project) {
      displayTasks(project);
    }
  }
});
