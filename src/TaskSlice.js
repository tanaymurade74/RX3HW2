import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
    name: "tasks",
    initialState: {
        tasks: [
           {
            date: "01/05/2026",
            details: [{
                taskName: "Get groceries",
                status: "Pending"
            },{
                taskName: "Go to gym",
                status: "Completed"
            }, 
        {
            taskName: "Water the plants",
            status: "Completed"
        }
    ]
           }, 
           {
            date: "02/05/2026",
            details: [
                {
                    taskName: "Go to park",
                    status: "Completed"
                },
                {
                    taskName: "Get my room cleaned",
                    status: "Completed"
                }
            ]
           }
        ]
    },
    reducers: {
        toggleStatus: (initialState, action) => {
            const dateGroup = initialState.tasks.find(task =>  task.date === action.payload.date)
            if(dateGroup){
                const specificTask = dateGroup.details.find(item => item.taskName === action.payload.name);

                if(specificTask){
               specificTask.status = specificTask.status === "Completed" ? "Pending" :  "Completed";
                }
            }
         
        }


    }
})
 
export const {toggleStatus} = taskSlice.actions;
export default taskSlice.reducer;