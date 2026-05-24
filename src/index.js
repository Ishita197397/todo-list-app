import './style.css';
import { dialog1 } from './components/projectDialog';
import { dialog2 } from './components/newTaskDialog';
import { showNewProjectDialog, showNewTaskDialog } from './logic/appLogic';
import { displayProjects } from './components/projectDisplay';
import './logic/sideBarLogic'
document.body.appendChild(dialog1);
document.body.appendChild(dialog2);

displayProjects();

const addProjectButton = document.querySelector('.add-button');
addProjectButton.addEventListener('click', () => {
  showNewProjectDialog();
  dialog1.showModal();
});

const addTaskButton = document.querySelector('.add-task');
addTaskButton.addEventListener('click', () => {
  showNewTaskDialog();
  dialog2.showModal();
});