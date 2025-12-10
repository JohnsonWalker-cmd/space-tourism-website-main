
import Navbar from '../components/Navbar';
import data from '../starter-code/data.json'
import { useState } from 'react'

export default function Destination(){

    const destinations = data.destinations;

    const [ planet , setPlanet] = useState(destinations[0])
    return (
        <div className='bg-[url(/assets/destination/background-destination-mobile.jpg)] bg-cover bg-no-repeat min-h-screen'>
            <Navbar/>
            <div className='flex flex-col gap-4 items-center pb-12 '>
                
                <h2 className="font-Barlow-Condensed text-preset-8 text-center text-white"><span className="font-Barlow-Condensed mr-4">01</span>PICK YOUR DESTINATION</h2>
                <div>
                    <img
                        src={planet.images.png}
                        alt={planet.name}
                        className='w-[150px] h-[150px] object-cover'
                    />
                </div>
                <div>
                    <ul className='flex text-white gap-6'>
                        {destinations.map((item , id) => (
                            <li
                                key={id}
                                className={`cursor-pointer pb-2 ${ planet.name === item.name ? "border-b-2 border-white text-white" : " "}  text-blue-300 text-preset-8 font-Barlow-Condensed uppercase`}
                                onClick={()=> setPlanet(item)}
                            >
                            {item.name}
                            </li>
                        ))}
                        
                    </ul>
                </div>
                <div className='flex flex-col items-center gap-0 max-w-[410px]'>
                    <h1 className='text-white text-[90px] font-Belle-fair uppercase'>{planet.name}</h1>
                    <p className='text-center font-Barlow-Condensed text-[15px] text-blue-300 px-2'>{planet.description}</p>
                </div>

                <div className='items-center flex flex-col justify-center'>
                    <p className='text-preset-7 font-Barlow-Condensed text-blue-300'>AVG. DISTANCE</p>
                    <p className='text-preset-6 font-Belle-fair text-white'>{planet.distance}</p>
                </div>
                <div className='flex flex-col justify-center items-center'>
                    <p className='text-preset-7 font-Barlow-Condensed text-blue-300'>EST. TRAVEL TIME</p>
                    <p className='text-preset-6 font-Belle-fair text-white'>{planet.travel}</p>
                </div>
            </div>
        </div>
    )
}