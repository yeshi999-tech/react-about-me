import { AboutCards } from "./components/about-cards"
import { Connect } from "./components/connect"
import { Goals } from "./components/goals"
import { Hero } from "./components/hero"
import { motion } from 'framer-motion';
import { Home, User, Target, MessageCircle } from 'lucide-react';

function App() {
  return (
    <>
      {/* Floating Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50"
      >
        <div className="bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-lg px-4 py-2">
          <ul className="flex gap-2 md:gap-4">
            {[
              { id: 'hero', label: 'Home', icon: <Home size={18} /> },
              { id: 'about', label: 'About', icon: <User size={18} /> },
              { id: 'goals', label: 'Goals', icon: <Target size={18} /> },
              { id: 'connect', label: 'Connect', icon: <MessageCircle size={18} /> }
            ].map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    const element = document.getElementById(item.id);
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-full text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300 text-sm md:text-base"
                >
                  {item.icon}
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </motion.nav>

      <div className="min-h-screen bg-gradient-to-b from-blue-950 via-purple-950 to-gray-900 p-6 md:p-12 font-sans overflow-x-hidden">
        <section id="hero">
          <Hero />
        </section>

        <section id="about">
          <AboutCards />
        </section>

        <section id="goals">
          <Goals />
        </section>

        <section id="connect">
          <Connect />
        </section>

        <footer className="text-center mt-10 pt-8 border-t border-white/10">
          <p className="text-white/50 text-sm hover:text-white/70 transition-colors">
            Designed &amp; Built with <span className="text-red-400 inline-block animate-pulse">♡</span> by Yeshi Dorji · 2026
          </p>
        </footer>
      </div>
    </>
  );
}

export default App
