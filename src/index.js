import './style.css';
import { dialog1 } from './components/projectDialog';
import { showNewProjectDialog } from './logic/appLogic';
import { showNewTaskDialog } from './logic/appLogic';
import { dialog2 } from './components/newTaskDialog';
<<<<<<< HEAD
import { displayProjects } from './components/projectDisplay';
document.body.appendChild(dialog1);
document.body.appendChild(dialog2);


displayProjects();

const addProjectButton = document.querySelector('.add-button');
addProjectButton.addEventListener('click', () => {
  showNewProjectDialog();
=======
const addProjectButton = document.querySelector('.add-button');
addProjectButton.addEventListener('click', () => {
  showNewProjectDialog();
  dialog1.showModal();
>>>>>>> main
});

const addTaskButton=document.querySelector('.add-task');
addTaskButton.addEventListener('click',()=>{
  showNewTaskDialog();
<<<<<<< HEAD
=======
  dialog2.showModal();
>>>>>>> main

});

