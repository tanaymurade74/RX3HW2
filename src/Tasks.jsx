
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { toggleStatus } from "./TaskSlice";
const Tasks = () => {
    const dispatch = useDispatch();
    
    const tasks = useSelector(state => state.tasks)
    console.log(tasks);
     return <div>
        <h1>Task List</h1>
        {tasks.map((task) => (
            <div>
            <h2>{task.date}</h2>
            {task.details.map(detail => (
                <ul>
                    <li>
                        <p>Task: <strong>{detail.taskName}</strong> 
                        {/* <p>Status: <strong>{detail.status}</strong></p> */}
                        <button onClick = {() => dispatch(toggleStatus({date: task.date, name: detail.taskName}))} >{detail.status}</button>
                        </p>

                    </li>
                </ul>
            ))}
            </div>
          
        ))}
    </div>
}

export default Tasks;