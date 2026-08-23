
import { Link, useParams } from "react-router-dom"
import { useContext } from "react"
import { TodoContext } from "../context/TodoContext"
const Details =()=>{
    const {id} =useParams ()
    const {todos}= useContext (TodoContext)
    const todo= todos.find ((todo)=>todo.id===Number(id))
    return (
        <div>
            <h1>Details</h1>
            <p>id:{todo.id}</p>
            <p>title:{todo.title}</p>
            <p>description:{todo.description}</p>
            <Link to="/">برگشت به خانه</Link>
        </div>
         )
}
export default Details