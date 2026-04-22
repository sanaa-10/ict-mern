import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import LOGIN from './components/LOGIN'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import { Routes} from 'react-router-dom'
import { Route } from 'react-router-dom'
import StateBasics from './components/StateBasics'
import NAME from './components/NAME.jsx'
import API from './components/API.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>wlcome</h1>
    <Navbar/>
    <Routes>
      <Route path='/' element={<LOGIN/>}/>
      <Route path='/s' element={<Signup/>}/>
      <Route path='/state' element={<StateBasics/>}/>
      <Route path='/name' element={<NAME/>}/>
      <Route path='/api' element={<API/>}/>

     </Routes>
    </>
  )
}

export default App
