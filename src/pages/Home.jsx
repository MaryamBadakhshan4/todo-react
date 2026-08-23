  import { useContext } from "react"
  import { Link } from "react-router-dom";
  import { TodoContext } from "../context/TodoContext"
const Home=()=>{
    const{todos , setTodos }= useContext (TodoContext);
    const DeleteTodo =(id)=>{
      const newTodo= todos.filter((todo)=>todo.id !==id);
      setTodos(newTodo);
    }
    return (
       <div>
        <h1>Home</h1>
        {
            todos.map((todo)=>(
                <div key={todo.id}>
                    <Link to={`/details/${todo.id}`}>
                    <h3>{todo.title}</h3>
                    </Link>
                  <button onClick={()=> DeleteTodo(todo.id)}>Delete</button>
                </div>
            ))
        }
       </div>
    ) 
}
export default Home