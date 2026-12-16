import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import { profile } from './data'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-black text-white">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-gray-900 py-8 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} {profile.name} · Built with React, Vite & Tailwind CSS
      </footer>
    </div>
  )
}
