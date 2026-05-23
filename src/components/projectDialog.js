// import { addProject } from "../data/projectData";
// import { displayProjects } from "./projectDisplay";
export const dialog1 = document.createElement("dialog");
dialog1.className = "dialog1";
dialog1.innerHTML = `
 <form>
        <h1>Hey! What's your new Project 🫣?</h1>
        <input type="text" placeholder="e.g. School , Personal Care..." id="projectName">
        <div>
         <button type="submit" class="Submit">Create</button>
        <button type="button" class="close">Close</button>
        </div>
    </form>
`;
