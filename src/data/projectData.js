<<<<<<< HEAD
const projects = JSON.parse(localStorage.getItem("storedProjects"))||[];

function saveProjects(){
  localStorage.setItem("storedProjects",JSON.stringify(projects));
}
=======
const projects = [];
>>>>>>> main
const addProject = (projectName) => {
  const project={
    name:projectName,
    tasks:[]
  }
  projects.push(project);
<<<<<<< HEAD
  saveProjects();
};

export { projects, addProject ,saveProjects};
=======
};

export { projects, addProject };
>>>>>>> main
