import { GlassCard } from './glass-card';

const goals = [
  { label: "Frontend", goal: "Mastering Next.js & WebGL for immersive UIs" },
  { label: "Backend", goal: "Scaling microservices with Go and Kubernetes" },
  { label: "CI/CD", goal: "Automating 100% of deployment pipelines" }
];

export const Goals = () => (
  <section className="max-w-5xl mx-auto mb-20" id="goals">
    <h2 className="text-3xl font-semibold mb-8 text-center text-white">My Goals</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {goals.map((item, i) => (
        <GlassCard key={i} className="p-6 text-center border-t-4 border-t-pink-500">
          <h3 className="text-pink-300 font-black uppercase tracking-widest text-sm mb-2">{item.label}</h3>
          <p className="text-white font-medium">{item.goal}</p>
        </GlassCard>
      ))}
    </div>
  </section>
);
