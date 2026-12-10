import { useState } from 'react'
import Navbar from '../components/Navbar'
import data from '../starter-code/data.json'

export default function Technology() {
  const technology = data.technology
  const [space, setSpace] = useState(technology[0])

  return (
    <main className="min-h-screen bg-[url('/assets/technology/background-technology-mobile.jpg')] bg-cover bg-center bg-no-repeat pb-16 md:bg-[url('/assets/technology/background-technology-tablet.jpg')] lg:bg-[url('/assets/technology/background-technology-desktop.jpg')]">
      <Navbar />
      <div className="mx-auto max-w-7xl lg:pl-12">
        <h1 className="px-6 font-Barlow-Condensed text-preset-8 tracking-widest text-white lg:px-0">
          <span className="mr-4 font-bold text-white/50">03</span>
          SPACE LAUNCH 101
        </h1>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_1.2fr_auto] lg:gap-12">
          <picture className="order-1 lg:order-3">
            <source media="(min-width: 1024px)" srcSet={space.images.portrait} />
            <img
              src={space.images.landscape}
              alt={space.name}
              className="w-full object-cover lg:h-[527px] lg:w-[515px]"
            />
          </picture>

          <div className="order-2 flex justify-center gap-4 lg:flex-col">
            <ul className="flex gap-4 lg:flex-col">
              {technology.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-label={`View ${item.name}`}
                    aria-pressed={space.name === item.name}
                    onClick={() => setSpace(item)}
                    className={`h-12 w-12 rounded-full border border-white/40 font-Belle-fair text-preset-5 transition-colors hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${space.name === item.name ? 'bg-white text-blue-900' : 'text-white'}`}
                  >
                    {item.id}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <section className="order-3 px-6 text-center lg:order-2 lg:px-0 lg:text-left">
            <p className="font-Barlow-Condensed text-preset-8 tracking-widest text-blue-300">THE TERMINOLOGY...</p>
            <h2 className="mt-3 font-Belle-fair text-3xl uppercase text-white md:text-5xl">{space.name}</h2>
            <p className="mt-6 font-Barlow-Condensed text-preset-9 leading-relaxed text-blue-300">{space.description}</p>
          </section>
        </div>
      </div>
    </main>
  )
}
