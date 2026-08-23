import { useState } from "react"
import { useContext } from "react"
import { TodoContext } from "../context/TodoContext"
const Create =()=>{
    const [title , setTitle]=useState("")
    const [description , setDiscription]= useState("")
    const {todos , setTodos}=useContext (TodoContext)
    const addTodo=(e)=>{
        e.preventDefault();
         const newTodo={
            id:todos.length + 1 ,
            title : title ,
            description :description
         }
         setTodos ([...todos , newTodo])
         setTitle("")
         setDiscription("")
    }
    return(
        <div>
            <h1>Create</h1>
            <form onSubmit={addTodo}>
            <input type="text" placeholder="عنوان" value={title} onChange={(e)=> setTitle (e.target.value)} />
            <input type="text" placeholder="توضیحات" value={description} onChange={(e)=>setDiscription(e.target.value)}/>
            <button type="submit">افزودن</button>
           </form>
        </div>
       
    ) 
}
export default Create