<<<<<<< HEAD
import { projects, saveProjects } from "../data/projectData";
export function displayProjects() {
  const projectList = document.querySelector(".project-list");
  projectList.innerHTML = "";
  projects.forEach((p, index) => {
    const item = document.createElement("div");
    item.className = "project-item";
    item.innerText = p.name;

    // delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "🗑️";
    deleteBtn.className = "delete-project-btn";

    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      projects.splice(index, 1);
      saveProjects();
      displayProjects();

      // clear tasks view after delete
      document.querySelector(".tasks").innerHTML = "";
    });

    item.appendChild(deleteBtn);

    projectList.appendChild(item);
  });
=======
import { projects } from "../data/projectData";
export function displayProjects(){
  const projectList = document.querySelector(".project-list");
    projectList.innerHTML = ""; 
  projects.forEach((p) => {
  const item = document.createElement("div");
  item.className = "project-item";
  item.innerText = p.name;
  projectList.appendChild(item);
});

>>>>>>> main
}
