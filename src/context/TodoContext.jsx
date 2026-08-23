
import { createContext , useState } from "react";
const TodoContext= createContext();
const TodoContextProvider= ({children})=>{
    const [todos , setTodos]=useState([
    {
      id:1,
      title: "درس خواندن",
      description: "مرور ریکت"
    },
    {
      id:2,
      title: "ورزش ",
      description: " رفتن به باشگاه "
    }
 ]);
    return(
      <TodoContext.Provider value={{todos , setTodos}}>{children}</TodoContext.Provider>
    )

}
export {TodoContext}
export default TodoContextProvider