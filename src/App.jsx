import { Route,Routes } from "react-router-dom"
import Layout from "./Layout/Layout"
import Home from "./Page/Home"
import About from "./Page/About"
import Contact from "./Page/Contact"


export default function App() {
  return (
<Routes>
  <Route path="/" element={<Layout/>}>
  <Route index element={<Home/>}/>
  <Route path="about-us" element={<About/>}/>
  <Route path="contact-us" element={<Contact/>}/>
  
  
  </Route>
  



</Routes>

  
  )
}
