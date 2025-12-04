import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'

import Destination from './pages/Destination'
import Crew from './pages/Crew'
import Technology from './pages/Technology'
import Home from './pages/Home'

export default function App(){
    return (
        <div className="bg-[url(/public/assets/home/background-home-mobile.jpg)] bg-cover bg-no-repeat min-h-screen">
            <Navbar/>
            <Routes>
                <Route path='/' element={<Home />}/>
                <Route path='/destination' element={<Destination />}/>
                <Route path='/crew' element={<Crew />}/>
                <Route path='/technology' element={<Technology />}/>
            </Routes>
        </div>
    )
}