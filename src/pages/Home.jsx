import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'

export default function Home(){

    
    
    return (
        <div className='bg-[url(/assets/home/background-home-mobile.jpg)] bg-cover bg-no-repeat min-h-screen pb-20'>
            <Navbar/>
            <div className="p-6 flex flex-col items-center gap-20 ">
                <section className="flex flex-col items-center justify-center gap-6">
                    <p className="text-blue-300 text-preset-6 font-Barlow-Condensed tracking-[15%] px-4">SO,YOU WANT TO TRAVEL TO</p>
                    <h1 className="text-white text-[120px] font-Belle-fair">SPACE</h1>
                    <p className="text-blue-300 text-preset-9 font-Barlow-Condensed text-center leading-[180%] px-4">Let’s face it; if you want to go to space, you might as well genuinely go to outer space and not hover kind of on the edge of it. Well sit back, and relax because we’ll give you a truly out of this world experience!</p>
                </section>
                    <Link to="/destination" className="bg-white h-36 w-36 flex items-center justify-center rounded-full hover:ring-10 hover:ring-white/20 transition-all cursor-pointer">
                        <p className="font-Belle-fair text-preset-4">Explore</p>
                    </Link>
            </div>
        </div>
    )
}

