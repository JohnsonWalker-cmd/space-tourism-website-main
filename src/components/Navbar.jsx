import Logo from '/public/assets/shared/logo.svg'
import Menu from '/public/assets/shared/icon-hamburger.svg'
import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar(){
    const [ showNav, setShowNav ] = useState(false);

    return (
        <div className='bg-transparent'>
            <nav className='flex justify-between items-center px-4 py-6 z-20'>
                <div>
                    <img
                        src={Logo}
                        alt='Tourism logo'
                    />
                </div>
                <div
                    onClick={() => setShowNav(!showNav)}
                >
                    <img
                        src={Menu}
                        alt='Harmburger menu'
                    />
                </div>
            </nav>
            {/** mobile nav */}
            {
                showNav && (
                    <div className=' w-64 z-30 fixed right-0 h-screen top-0 flex flex-col gap-6 p-6 bg-blue-900'>
                        <section className='text-left' onClick={()=> setShowNav(!showNav)}>
                            <i className="fa-solid fa-xmark text-blue-300"></i>
                        </section>
                        <nav>
                            <ul className='flex flex-col gap-12'>
                                <li><Link to="/" className='text-white text-preset-8' onClick={()=> setShowNav(!showNav)}><span className='text-blue'>00</span> HOME</Link></li>
                                <li><Link to="/destination" className='text-white text-preset-8' onClick={()=> setShowNav(!showNav)}><span>01</span> DESTINATION</Link></li>
                                <li><Link to="/crew" className='text-white text-preset-8' onClick={()=> setShowNav(!showNav)}><span>02</span> CREW</Link></li>
                                <li><Link to="/technology" className='text-white text-preset-8' onClick={()=> setShowNav(!showNav)}><span>03</span> TECHNOLOGY</Link></li>
                            </ul>
                        </nav>
                    </div>
                )
            }
        </div>


      
    )
      
}