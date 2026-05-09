import {PieChart, Pie, Cell, Tooltip, Legend} from "recharts";

function ProgressChart({completedTasks,pendingTasks})
{

    const data =[
     
     
       { name:"Completed",value:completedTasks},
       { name:"Pending", value:pendingTasks }
    

        
    ];

    const COLORS =["#4CAF50", "#FF5252"];

    return(
    
        <div>
           
            <h3>Task Analytics</h3>
        

            <PieChart width={300} height={300}>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label
                    >

                    {data.map((entry,index)=>(
                        <Cell key={index} fill={COLORS[index]}/>

                    ))}
                    </Pie>

                    <Tooltip/>
                    <Legend />
                
            </PieChart>


        
        </div>


    );


    
}

export default ProgressChart;