import './App.css'
import Hero from './pages/Hero'
import Homepage from './pages/Homepage'
import {BrowserRouter as Router, Routes, Route}  from 'react-router-dom'

function App() {
 
 return (
    <>
    <Router>
      <Routes>
      <Route path='/' element={<Hero/>}/>
      <Route path='/homepage' element={<Homepage/>}/>
      </Routes>
      </Router>
    </>
  )
}

export default App
