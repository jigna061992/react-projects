import { Routes, Route } from 'react-router-dom'
import Navbar from './component/day9/Navbar.jsx'
import Home from './component/day9/pages/Home.jsx'
import About from './component/day9/pages/About.jsx'
import Students from './component/day9/pages/Students.jsx'
import StudentDetails from './component/day9/pages/StudentDetails.jsx'
import './index.css'
import './App.css'
import Profile from './component/day10/revision/Profile.jsx'



function App(){
  return (
    <>
      {/* <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/students/:id" element={<StudentDetails />} />
        <Route path="/about" element={<About />} />
      </Routes> */}
      <Profile />
    </>
   )
}








export default App
