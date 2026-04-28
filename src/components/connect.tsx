import { motion } from 'framer-motion';
import { CodeXml, Link, Mail, MessageSquareMore } from 'lucide-react';
import { GlassCard } from './glass-card';

export const Connect = () => (
  <footer className="max-w-2xl mx-auto text-center pb-20" id="connect">
    <GlassCard className="p-10">
      <h2 className="text-3xl font-bold mb-6 text-white">Let's Connect</h2>
      <p className="text-xl font-bold mb-6 text-white">"Communication - The Human Connection - Is The Key To Personal And Career
                    Success." ~ Paul J. Meyer</p>
      <div className="flex justify-center gap-8 text-white">
        {[
          { icon: <CodeXml />, label: "GitHub", link: "https://github.com/yeshi999-tech" },
          { icon: <Link />, label: "LinkedIn", link: "https://linkedin.com" },
          { icon: <MessageSquareMore />, label: "Twitter", link: "https://x.com/@YDorjee31755" },
          { icon: <Mail />, label: "Email", link: "mailto:yeshi0815@gmail.com" }
        ].map((social, i) => (
          <motion.a
            key={i}
            whileHover={{ scale: 1.2, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 text-white/70 hover:text-white"
          >
            {social.icon}
            <span className="text-xs">{social.label}</span>
          </motion.a>
        ))}
      </div>
    </GlassCard>
  </footer>
);