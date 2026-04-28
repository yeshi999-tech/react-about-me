import { BookOpen, Briefcase, Code, Heart } from 'lucide-react';
import { GlassCard } from './glass-card';

const details = [
  { 
    title: "Education", 
    icon: <BookOpen />, 
    desc: ["Diploma in Information Technology, 2025"]
  },
  { 
    title: "Experience", 
    icon: <Briefcase />, 
    desc: ["Interned at NGN Pvt. Ltd. as a Junior Frontend Developer"]
  },
  { 
    title: "Tech Skills", 
    icon: <Code />, 
    desc: ["React", "TypeScript", "Node.js", "Tailwind CSS"]
  },
  { 
    title: "Hobbies", 
    icon: <Heart />, 
    desc: ["Photography", "Hiking", "Open Source"]
  }
];

export const AboutCards = () => (
  <section className="max-w-5xl mx-auto mb-20" id="about">
    <h2 className="text-3xl font-semibold mb-8 text-center text-white">More About Me</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {details.map((item, i) => (
        <GlassCard key={i} className="p-6 hover:bg-white/20 transition-colors">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/20 rounded-lg text-white shrink-0">{item.icon}</div>
            <div>
              <h3 className="font-bold text-xl text-white mb-2">{item.title}</h3>
              <ul className="text-indigo-200 space-y-1 list-disc list-inside">
                {item.desc.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  </section>
);