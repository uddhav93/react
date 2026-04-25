let initState={
    tasks:[
        {id:101,task:'task1',isChecked:false},
        {id:102,task:'task2',isChecked:false}
    ]
}

function todoReducer(state=initState,action)
{
    switch(action.type)
    {
        case 'add':
            return{
                ...state,tasks:[
                    ...state.tasks,{
                        id:Math.trunc(Math.random()*100),
                        task:action.payload,
                        isChecked:false
                    }
                ]
            };
        case 'delete':
            return{
                ...state,tasks:state.tasks.filter((e)=>e.id!=action.payload)
            };
        case 'toggle':
            return{
                ...state,tasks:state.tasks.map((e)=>(
                    e.id==action.payload?{...e,isChecked:!e.isChecked}:e
                ))
            }
        case 'edit':
            return {
                ...state,tasks:state.tasks.map((e)=>(
                    e.id==action.payload.id?{...e,task:action.payload.task}:e
                ))
            }
        default:
            return state;
    }
}
export default todoReducer;