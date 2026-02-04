
import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import NavBar from './layout/NavBar'
import Home from './page/Home'
import About from './page/About'
import Contact from './page/Contact'
import Skills from './page/Skills'
import Projects from './page/Projects'
import Login from './page/Login'

function App() {
  const [age, setAge] = useState("20");


  return (

    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home name="Home Page" Age={age} setAge={setAge} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App
