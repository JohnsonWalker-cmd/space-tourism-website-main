import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import data from '../starter-code/data.json'

function crewImage({ images }) {
  return images.webp || images.png
}

export default function Crew() {
  const crew = data.crew
  const [member, setMember] = useState(crew[0])

  useEffect(() => {
    crew.forEach((item) => {
      const image = new Image()
      image.src = crewImage(item)
    })
  }, [crew])

  return (
    <main className="min-h-screen bg-[url('/assets/crew/background-crew-mobile.jpg')] bg-cover bg-center bg-no-repeat md:bg-[url('/assets/crew/background-crew-tablet.jpg')] lg:bg-[url('/assets/crew/background-crew-desktop.jpg')]">
      <Navbar />
      <div className="mx-auto flex max-w-6xl flex-col px-6 pb-8 lg:px-12">
        <h1 className="font-Barlow-Condensed text-preset-8 tracking-widest text-white">
          <span className="mr-4 font-bold text-white/50">02</span>
          MEET YOUR CREW
        </h1>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <section className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
            <p className="font-Belle-fair text-preset-5 uppercase text-white/50">{member.role}</p>
            <h2 className="mt-2 font-Belle-fair text-3xl uppercase text-white md:text-5xl">{member.name}</h2>
            <p className="mt-6 max-w-lg font-Barlow-Condensed text-preset-9 leading-relaxed text-blue-300">{member.bio}</p>

            <div className="mt-8 flex gap-5" role="group" aria-label="Choose a crew member">
              {crew.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`View ${item.name}`}
                  aria-pressed={member.name === item.name}
                  onClick={() => setMember(item)}
                  className={`h-4 w-4 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${member.name === item.name ? 'bg-white' : 'bg-white/30 hover:bg-white/60'}`}
                />
              ))}
            </div>
          </section>

          <div className="order-1 flex h-72 items-end justify-center border-b border-white/20 md:h-[500px] lg:order-2 lg:h-[600px] lg:border-0">
            <img
              src={crewImage(member)}
              onError={(event) => {
                event.currentTarget.onerror = null
                event.currentTarget.src = member.images.png
              }}
              alt={member.name}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>
      </div>
    </main>
  )
}
