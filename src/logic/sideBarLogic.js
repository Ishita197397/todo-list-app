import { projects } from "../data/projectData";
import { isDueToday, isUpcoming } from "./date"; 
import { displayTasks } from "../components/taskDisplay";

const todayBtn = document.querySelector('.today-item');
todayBtn.addEventListener("click", () => {
  let todayTasks = [];
  projects.forEach(project => {
    const filtered = project.tasks.filter(task => isDueToday(task.dueDate));
    
    filtered.forEach(task => {
      todayTasks.push(task);
    });
  });

  const todayProject = {
    name: "Today",
    tasks: todayTasks
  };

  displayTasks(todayProject);
});

const upcomingBtn = document.querySelector(".upcoming-btn");
upcomingBtn.addEventListener("click", () => {
  let upcomingTasks = [];

  projects.forEach(project => {
    const filtered = project.tasks.filter(task => isUpcoming(task.dueDate));
    
    filtered.forEach(task => {
      upcomingTasks.push(task);
    });
  });

  const upcomingProject = {
    name: "Upcoming",
    tasks: upcomingTasks
  };

  displayTasks(upcomingProject);
});

const doneBtn = document.querySelector(".done-item");
doneBtn.addEventListener("click", () => {
  let doneTasks = [];

  projects.forEach(project => {
    const filtered = project.tasks.filter(task => task.completed === true);
    
    filtered.forEach(task => {
      doneTasks.push(task);
    });
  });

  const doneProject = {
    name: "Done",
    tasks: doneTasks
  };

  displayTasks(doneProject);
});