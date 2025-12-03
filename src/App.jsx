import Navbar from './components/Navbar'
import Home from './components/Home'

export default function App(){
    return (
        <div className="bg-[url(/src/assets/home/background-home-mobile.jpg)] bg-cover bg-no-repeat min-h-screen">
            <Navbar/>
            <Home/>
        </div>
    )
}