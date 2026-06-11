import { useState } from "react"

export default function Main(){
    const [tasks , setTasks] = useState([
        {id:1,job:"کتاب خواندن",done:false},
        {id:2,job:"انجام تکالیف",done:true},
        {id:3,job:"خرید کردن",done:true},
    ])
    const tasklist = tasks.filter(item=>!item.done)

    const [newTask , setNewTask] = useState("")
    const addText = (text)=>{
        setNewTask(text.target.value)
        console.log(newTask)
    }
    const addTask = ()=>{
        if(newTask.trim() != ""){
            const newItem = {
                id: Date.now(),
                job: newTask,
                done: false,
            }
            setTasks([...tasks,newItem])
            setNewTask("")
        }
    }
    const deleteTask = (idItem) => {
        setTasks(tasks.filter(item=>item.id!=idItem))
    }

    return(
        <div>
            <input type="text" value={newTask} onChange={addText} placeholder="enter new task"/>
            <button onClick={addTask} id="add"> add </button>
            <div className="section">
                <h3 id="title">کار های باقی مانده</h3>
                {
                    tasklist.length > 0 ?
                    (
                        <ul>
                            {
                                tasklist.map((item) => (
                                    <li key={item.id}>
                                        {item.job}
                                        <button id="delete" onClick={() => deleteTask(item.id)}>delete</button>
                                    </li>
                                ))
                            }
                        </ul>
                    )
                    :(
                        <h5>همه کارها انجام شده</h5>
                    )
                }
            </div>
        </div>
    )
}