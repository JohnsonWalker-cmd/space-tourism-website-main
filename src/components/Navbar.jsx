import Logo from '../assets/shared/logo.svg'
import Menu from '../assets/shared/icon-hamburger.svg'
import { useState } from 'react'

export default function Navbar(){
    const [ menu , setMenu ] = useState('false');

    return (
        <nav className='flex justify-between items-center px-4 py-6'>
            <div>
                <img
                    src={Logo}
                    alt='Tourism logo'
                />
            </div>
            <div
                onClick={() => setMenu(!menu)}
            >
                <img
                    src={Menu}
                    alt='Harmburger menu'
                />
            </div>
        </nav>
      
    )
      
}