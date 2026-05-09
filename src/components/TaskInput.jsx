import {useState} from "react";

function TaskInput({addTask})
{
    const [task,setTask]=useState("");
    const [category,setCategory]=useState("Study");
    const [priority,setPriority]=useState("Medium");


    const handleAdd=()=>{
        if(task.trim()==="") return;
        addTask(task,category,priority);
        setTask("");
    };





return (
    <div className="flex flex-col gap-4 mt-6">
        
        <input className="p-3 rounded-lg border border-gray-300"
            type="text"
            placeholder="Enter your task"
            value={task}
            onChange={(e)=> setTask(e.target.value)}
         />
        <div className="flex gap-4">
         <select  className="p-2 rounded-lg border " onChange={(e)=> setCategory(e.target.value)}>
            <option value="Study">Study</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
        </select>

        <select className="p-2 rounded-lg border " onChange={(e)=>setPriority(e.target.value)}>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
        </select>


        <button className="bg-blue=600  px-5 py-2 rounded-lg border hover:bg-blue-800 transition" onClick={handleAdd}>Add Task</button>

    </div>

    
    </div>




);
}

export default TaskInput;