import Todolists from './componets/todolist/index.jsx'
// import Button from 'react-bootstrap/Button'
import './App.css'
import { useState ,useEffect} from 'react';


const initodolist=[
]

function App() {
  const [todolist,setTodolist]=useState(initodolist);
  const [searchtask,setsearhtask]=useState('');
  const [count,setCount]=useState(initodolist.length);
  const [task, setTask] = useState("");

  const inputclear =(event)=>{
    setTask(event.target.value)
  }

  const deleteitem=(id)=>{
      let filterdItem=(todolist.filter(((each) => each.id !== id )))
      setTodolist(filterdItem)
  }

  const searchresult = todolist.filter(eachitem =>
  eachitem.task.toLowerCase().includes(searchtask.toLowerCase())
  )

  const onchangesearchIput = (event)=>{
    setsearhtask(event.target.value)
  }
  const addElemetent=()=>{
    let taskname= document.getElementById('ElementInput').value;
    if (taskname===""){
      alert("Enter the task!!")
    }
    else{
    setCount(privcount => privcount+1)
    let newtask={
    id:count,
    task:taskname
   }
    setTodolist(privlist =>[...privlist,newtask]);

    setTask("")
  }
  }

const saveTodo = () => {

  localStorage.setItem(
    "todolist",
    JSON.stringify(todolist)
  );

  alert("Tasks Saved Successfully!");
}
useEffect(() => {

  const storedTodos =
    JSON.parse(localStorage.getItem("todolist"));

  if (storedTodos) {
    setTodolist(storedTodos);
  }

}, []);

  return (
  <>
    <div className='bgcontainer'>
      <div className='Novbar'>
        <h1 className='mainheading'>TODO APP</h1>
      </div>
      <div className="inputcontainer">
        <div className='container'>
          <h1>To Do App</h1>
        
          <div className="input-box w-100">
            <input type='text' id='ElementInput' value={task} onChange={inputclear}></input>
            <button className='btn btn-secondary' onClick={addElemetent}>Add</button>
           
          </div>
          
        </div>
        <div className='bgsearchbox text-left'>
            <input type="search" className='searchbox w-75' placeholder=" Search Your task" onChange={onchangesearchIput} value={searchtask}/>
        </div>
        <div>
        <ul className="taskList w-100" >
            {searchresult.map((eachitem) =>{
             return  <Todolists  items={eachitem} key={eachitem.id} deleteitem={deleteitem}/>
            })}
          </ul>
        </div>
         <button  className="btn btn-success"  onClick={saveTodo} >save</button>
      </div>  
       
    </div>
  </>
  );
}

export default App
