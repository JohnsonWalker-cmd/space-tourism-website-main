import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="min-h-screen bg-[url('/assets/home/background-home-mobile.jpg')] bg-cover bg-center bg-no-repeat pb-16 md:bg-[url('/assets/home/background-home-tablet.jpg')] lg:bg-[url('/assets/home/background-home-desktop.jpg')]">
      <Navbar />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-20 px-6 py-12 text-center md:py-24 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pb-32 lg:text-left">
        <section className="flex max-w-xl flex-col items-center gap-6 lg:items-start">
          <p className="font-Barlow-Condensed text-preset-6 tracking-widest text-blue-300">
            SO, YOU WANT TO TRAVEL TO
          </p>
          <h1 className="font-Belle-fair text-7xl text-white sm:text-8xl md:text-[120px]">
            SPACE
          </h1>
          <p className="px-2 font-Barlow-Condensed text-preset-9 leading-relaxed text-blue-300 lg:px-0">
            Let’s face it; if you want to go to space, you might as well genuinely go to outer space and not hover kind of on the edge of it. Well sit back, and relax because we’ll give you a truly out of this world experience!
          </p>
        </section>
        <Link
          to="/destination"
          className="flex h-36 w-36 shrink-0 items-center justify-center rounded-full bg-white font-Belle-fair text-preset-4 text-blue-900 transition-shadow hover:ring-8 hover:ring-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:h-48 md:w-48"
        >
          Explore
        </Link>
      </div>
    </main>
  )
}
