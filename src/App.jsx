
import { Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing'
import Sidebar from './components/Sidebar'
import './App.css'
import Footer from './pages/Footer'

function App() {

  return (
    <>
      <Routes>
        <Route path='/home' element={<Landing />} />
        <Route path='/sidebar' element={<Sidebar />} />
        <Route path='/footer' element={<Footer />} />        
      </Routes>

    </>
  )
}

export default App
