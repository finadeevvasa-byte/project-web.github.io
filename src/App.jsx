import Hero from './components/Hero'
import Animals from './components/Animals'
import Visit from './components/Visit'
import ParkLife from './components/ParkLife'
import Footer from './components/Footer'
import Popup, { usePopup } from './components/Popup'
import { events } from './park'

export default function App() {
  const { open } = usePopup()
  return (
    <>
      <Hero open={open} />
      <main>
        <Animals open={open} />
        <Visit open={open} />
        <ParkLife open={open} />
      </main>
      <Footer />
      <Popup articles={events} />
    </>
  )
}
