const projects = JSON.parse(localStorage.getItem("storedProjects"))||[];

function saveProjects(){
  localStorage.setItem("storedProjects",JSON.stringify(projects));
}
const addProject = (projectName) => {
  const project={
    name:projectName,
    tasks:[]
  }
  projects.push(project);
  saveProjects();
};

export { projects, addProject ,saveProjects};
