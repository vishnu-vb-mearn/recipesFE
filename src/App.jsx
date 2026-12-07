import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import Add from './pages/Add'
import Favourites from './pages/Favourites'

function App() {
  

  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/add' element={<Add />} />
        <Route path='/fav' element={<Favourites />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
