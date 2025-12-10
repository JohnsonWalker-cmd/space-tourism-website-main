import { useState } from "react";
import Navbar from "../components/Navbar"
import data from '../starter-code/data.json'

export default function Technology(){
    const technology = data.technology;

    const [ space, setSpace] = useState(technology[0]);
    return (
        <div className="bg-[url(/assets/technology/background-technology-mobile.jpg)] bg-cover bg-no-repeat min-h-screen pb-20">
            <Navbar/>
            <div className="mb-10">
                <div className="flex justify-center items-center">
                    <p className="font-Barlow-Condensed text-preset-8 text-white"> <span className="font-Barlow-Condensed text-blue-300 mr-4">03</span> SPACE LAUNCH 101</p>
                </div>
            </div>
            <section className="mb-8">
                <img
                    src={space.images.landscape}
                    className="object-cover max-w-full "
                />
            </section>
            <div className="flex justify-center items-center gap-6">
                { technology.map((item,id) => (
                    <li 
                        className={`p-6  h-10 w-10 rounded-full cursor-pointer flex items-center justify-center ${space.name === item.name ? 'bg-white text-black' : 'bg-none border border-blue-300 text-blue-300'}`}
                        onClick={()=> setSpace(item)}
                    >
                        {item.id}
                    </li>
                        
                ))}
            </div>
            <div className="flex flex-col items-center justify-center mt-8">
                <h1 className="text-preset-9 font-Belle-fair text-blue-300">THE TERMINOLOGY...</h1>
                <p className="text-[24px] font-Belle-fair text-white uppercase">{space.name}</p>
            </div>
            <section className="mt-8 flex items-center justify-center">
                <p className="text-preset-9 text-blue-300 font-Barlow-Condensed text-center">{space.description}</p>
            </section>
        </div>
    )
}