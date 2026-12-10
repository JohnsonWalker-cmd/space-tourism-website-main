import { useState } from 'react'
import Navbar from '../components/Navbar'
import data from '../starter-code/data.json'

export default function Destination() {
  const destinations = data.destinations
  const [planet, setPlanet] = useState(destinations[0])

  return (
    <main className="min-h-screen bg-[url('/assets/destination/background-destination-mobile.jpg')] bg-cover bg-center bg-no-repeat pb-12 md:bg-[url('/assets/destination/background-destination-tablet.jpg')] lg:bg-[url('/assets/destination/background-destination-desktop.jpg')]">
      <Navbar />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 lg:px-12">
        <h1 className="self-center font-Barlow-Condensed text-preset-8 tracking-widest text-white md:self-start">
          <span className="mr-4 font-bold text-white/50">01</span>
          PICK YOUR DESTINATION
        </h1>

        <div className="grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <img
            src={planet.images.png}
            alt={`The planet ${planet.name}`}
            className="mx-auto h-40 w-40 object-contain md:h-72 md:w-72 lg:h-[445px] lg:w-[445px]"
          />

          <section className="flex flex-col items-center lg:items-start">
            <div role="group" aria-label="Choose a destination">
              <ul className="flex flex-wrap justify-center gap-6 lg:justify-start">
                {destinations.map((item) => (
                  <li key={item.name}>
                    <button
                      type="button"
                      aria-pressed={planet.name === item.name}
                      onClick={() => setPlanet(item)}
                      className={`border-b-2 pb-2 font-Barlow-Condensed text-preset-8 uppercase tracking-widest text-blue-300 transition-colors hover:border-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${planet.name === item.name ? 'border-white text-white' : 'border-transparent'}`}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="mt-6 font-Belle-fair text-6xl uppercase text-white md:text-8xl">
              {planet.name}
            </h2>
            <p className="mt-4 max-w-lg text-center font-Barlow-Condensed text-preset-9 leading-relaxed text-blue-300 lg:text-left">
              {planet.description}
            </p>

            <div className="mt-8 grid w-full gap-6 border-t border-white/20 pt-6 text-center sm:grid-cols-2 lg:text-left">
              <div>
                <p className="font-Barlow-Condensed text-preset-7 tracking-widest text-blue-300">AVG. DISTANCE</p>
                <p className="mt-2 font-Belle-fair text-preset-6 uppercase text-white">{planet.distance}</p>
              </div>
              <div>
                <p className="font-Barlow-Condensed text-preset-7 tracking-widest text-blue-300">EST. TRAVEL TIME</p>
                <p className="mt-2 font-Belle-fair text-preset-6 uppercase text-white">{planet.travel}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
