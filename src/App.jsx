import { Routes , Route } from "react-router-dom";
import Home from "./pages/Home";
import Create from "./pages/Create";
import AboutUs from "./pages/AboutUs";
import Details from "./pages/Details";
import Footer from "./component/Footer";
import Header from "./component/Header";

const App =()=>{
 return (
  <>
  <Header/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/create" element={<Create/>}/>
      <Route path="/about" element={<AboutUs/>}/>
      <Route path="/details/:id" element={<Details/>}/>
    </Routes>
    <Footer/>
    </>
 )
}
export default App