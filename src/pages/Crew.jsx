import data from '../starter-code/data.json'
import { useState } from 'react'
import Navbar from '../components/Navbar';

export default function Crew(){
    const crew = data.crew;
    const [ member , setMember] = useState(crew[0]);


    return (
        <div className='bg-[url(/assets/crew/background-crew-mobile.jpg)] bg-cover bg-no-repeat min-h-screen'>
            <Navbar/>
            <div className='pb-10'>
                <section className='flex items-center justify-center gap-6'>
                    <span className='text-preset-8 font-Barlow-Condensed text-white font-bold'>02</span>
                    <h3 className='text-preset-8 font-Barlow-Condensed text-white uppercase tracking-[15%]'>Meet your crew</h3>
                </section>
                <section className='flex flex-col items-center justify-center mt-10 font-Belle-fair min-h-[200px] transition-opacity duration-500'>
                    <h2 className='text-white mb-2 text-preset-9 font-Belle-fair uppercase opacity-0 animate-fadeIn'>{member.role}</h2>
                    <p className='text-white mb-6 text-[24px] uppercase opacity-0 animate-fadeIn' style={{animationDelay: '100ms'}}>{member.name}</p>
                    <p className='font-Barlow-Condensed text-preset-9 text-blue-300 text-center px-6 opacity-0 animate-fadeIn' style={{animationDelay: '200ms'}}>{member.bio}</p>
                </section>
                <section className='flex items-center justify-center mt-10 mb-10'>
                    {
                        crew.map((item,id) => (
                            <i 
                            className={`fa-${member.name === item.name ? 'solid' : 'regular'} fa-circle cursor-pointer ${member.name === item.name ? 'text-white' : 'text-gray-500'} hover:text-gray-300 transition-all duration-300 h-4 w-4`} 
                            key={id} 
                            onClick={()=> setMember(item)}
                            >

                            </i>
                        ))
                    }
                </section>
                <section className='flex flex-col items-center justify-center relative pb-8 h-[380px]'>
                    <img
                        src={member.images.png}
                        className='max-h-[340px] w-auto object-contain relative z-10 animate-fadeIn'
                    />
                    <div className='absolute bottom-0 w-full h-20 bg-blue-900  blur-lg z-20'></div>
                </section>
            </div>
        </div>
    )
}