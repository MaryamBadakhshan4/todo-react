
import { Link } from "react-router-dom"
import { useContext } from "react"
import { TodoContext } from "../context/TodoContext"

const Header=()=>{
  const {todos}=useContext(TodoContext)
  return (
    <header>
        <h2>My Todo</h2>
        <Link to="/">Home</Link>
        <Link to="/create">Create</Link>
        <Link to="about">AboutUs</Link>
        <p>تعداد todo : {todos.length}</p>
    </header>
  )
}
export default Header