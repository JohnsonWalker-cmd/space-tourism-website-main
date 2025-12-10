import data from '../starter-code/data.json'
import { useState } from 'react'
import Navbar from '../components/Navbar';

export default function Crew(){
    const crew = data.crew;
    const [ member , setMember] = useState(crew[0]);


    return (
        <div className='bg-[url(/assets/crew/background-crew-mobile.jpg)] bg-cover bg-no-repeat min-h-screen'>
            <Navbar/>
            <div>
                <section className='flex items-center justify-center gap-6'>
                    <span className='text-preset-8 font-Barlow-Condensed text-white font-bold'>02</span>
                    <h3 className='text-preset-8 font-Barlow-Condensed text-white uppercase tracking-[15%]'>Meet your crew</h3>
                </section>
                <section className='flex flex-col items-center justify-center mt-10 font-Belle-fair'>
                    <h2 className='text-white mb-2 text-preset-9 font-Belle-fair uppercase'>{member.role}</h2>
                    <p className='text-white mb-6 text-[24px] uppercase'>{member.name}</p>
                    <p className='font-Barlow-Condensed text-preset-9 text-blue-300 text-center'>{member.bio}</p>
                </section>
                <section className='flex items-center justify-center mt-20 mb-[60px]'>
                    {
                        crew.map((item,id) => (
                            <i 
                            className={`fa-${member.name === item.name ? 'solid' : 'regular'} fa-circle cursor-pointer ${member.name === item.name ? 'text-white' : 'text-gray-500'} hover:text-gray-300 transition-colors`} 
                            key={id} 
                            onClick={()=> setMember(item)}
                            >

                            </i>
                        ))
                    }
                </section>
                <section className='flex flex-col items-center justify-center'>
                    <img
                        src={member.images.png}
                        className='h-[340px] w-[272px] object-contain max-w-full'
                    />
                </section>
            </div>
        </div>
    )
}