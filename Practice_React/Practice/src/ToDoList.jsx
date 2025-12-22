import {CirclePlus, Pencil, Trash2} from 'lucide-react';
import { useState } from 'react';

const ToDoList = () => {

    const [list, setList] = useState([]);
    const [task, setTask] = useState("");

    const [toggleEdit, setToggleEdit] = useState(false);

    const handleAddTask = () => {

      if(task.trim() == ""){
        alert('Task is Empty....');
        return;
      }

      setList(t => [...t, task]);
      setTask("");
    }

    const handleEditTask = () => {
      
    }

    const handleTaskInput = (e) => {
      setTask(e.target.value);
    }

    const handleDeleteTask = (i) => {
      setList(l => l.filter((_,index) => index !== i));
    }

  return (
    <div className='flex flex-col gap-2 h-screen bg-[#212121] items-center'>
        
        <h1 className='font-white font-black text-white text-5xl flex p-4 m-4'>To Do List</h1>

        <div className='h-20 flex gap-8 justify-center items-center bg-black rounded-2xl w-150 border text-black'>

            <input type="text" value={task} onChange={handleTaskInput} placeholder="Deploy your Routine" className='w-100 border rounded-md h-10 bg-white p-2 hover:border-blue-700 border-blue-700'/>

            <button onClick={handleAddTask} className="px-5 flex justify-center items-center gap-2 rounded-lg bg-blue-700 text-white p-2">Add <CirclePlus size={20}/></button>

        </div>

        <div className='h-80 w-150 bg-black rounded-2xl border text-black py-4 overflow-auto'>
        

          {list.map( (item, index) => 
            
            <li key={index} className='flex gap-2 rounded-2xl border text-black px-5 py-1 items-center'>
              <p className='w-80 border rounded-md h-fit bg-white p-3'>
                {item}
              </p>

            <button onClick={() => handleEditTask(index)} className="px-5 flex justify-center items-center gap-2 rounded-lg h-12 bg-emerald-500 text-white p-2">Edit <Pencil size={20} /></button>

            <button onClick={() => handleDeleteTask(index)} className="px-5 flex justify-center items-center gap-2 rounded-lg h-12 bg-rose-600 text-white p-2">Delete <Trash2 size={20} /></button>
            </li>
          
           )};

        
        </div>
        

    </div>
  )
}

export default ToDoList
