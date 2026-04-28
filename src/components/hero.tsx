import { motion } from 'framer-motion';
import { GlassCard } from './glass-card';

export const Hero = () => (
  <section className="max-w-5xl mx-auto mb-20 pt-10" id="hero">
    <GlassCard className="p-8 flex flex-col md:flex-row items-center gap-8 text-white">
      <motion.img
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        src="https://preview.redd.it/what-if-jon-snow-never-took-the-black-v0-iw3inkgg9wac1.jpeg?width=640&crop=smart&auto=webp&s=a229ed81cd43c40d9e56f5309c8daad47028fe37"
        alt="Profile"
        className="w-40 h-40 rounded-full border-4 border-white/30 object-cover shadow-2xl"
      />
      <div className="text-center md:text-left">
        <h1 className="text-4xl font-bold mb-4">Hi, I'm Yeshi 👋</h1>
        <p className="text-lg text-indigo-100 leading-relaxed">
          I'm not a coding genius (yet). But I'm the guy who stays up until 2 AM debugging because I refuse to let a bug win. Every project teaches me something new, and I'm absolutely loving the process.
          Currently leveling up my skills and looking for opportunities to build things that matter.
        </p>
      </div>
    </GlassCard>
  </section>
);
