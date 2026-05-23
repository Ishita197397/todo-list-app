import { newToDO } from "../data/toDo";
import { projects } from "../data/projectData";
const addTask = document.querySelector(".add-task");
export const dialog2 = document.createElement("dialog");
dialog2.className = "dialog2";
dialog2.innerHTML = `
<form>
    <h1>Add New Task </h1>
    <div>
        <label for="title">Title</label>
        <input type="text" placeholder="Enter Title" id="title" name="title">
    </div>

    <div>
        <label for="description">Description</label>
        <input type="text" placeholder="Enter Description" id="description" name="description">
    </div>

    <div>
        <label for="deadline">Deadline</label>
        <input type="datetime-local" placeholder="Deadline" id="deadline" name="deadline">
    </div>

    <div>
        <label for="priority">Priority-Level</label>
        <select name="priority" id="priority">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
        </select>
    </div>
     <div>
         <button type="submit" class="Submit">Create</button>
        <button type="button" class="close">Close</button>
        </div>

</form>

`;

