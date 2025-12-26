import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Code,
  Server,
  Database,
  BrainCircuit,
  Briefcase,
} from "lucide-react";

export default function MernFullStack() {
  return (
    <section className="relative min-h-screen bg-[#0B0B0F] text-[#F5F5F7] overflow-hidden">

      {/* Background effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-[#D9468F]/20 blur-[180px]" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-[#F97316]/20 blur-[180px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-28">

        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#D9468F]">
            MERN Full-Stack Engineering
          </h1>

          <p className="mt-8 text-lg sm:text-xl text-[#A1A1AA] leading-relaxed">
            This is not a tutorial-based course.
            <br />
            MERNIUM trains you to{" "}
            <span className="text-[#F5F5F7] font-medium">
              think, build, explain, and survive real interviews
            </span>.
          </p>

          <div className="mt-10">
            <Link
              to="/apply"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-md
                         bg-[#F97316] text-black font-semibold
                         hover:bg-[#EA580C] transition-all shadow-lg"
            >
              Apply Now
            </Link>
          </div>
        </motion.div>

        {/* WHAT YOU BECOME */}
        <Section title="What You Become">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Feature icon={<Code />} text="Frontend Engineer (React)" />
            <Feature icon={<Server />} text="Backend Engineer (Node.js)" />
            <Feature icon={<Database />} text="Database Designer (MongoDB)" />
            <Feature icon={<BrainCircuit />} text="System Thinker" />
          </div>
        </Section>

        {/* OPPORTUNITIES */}
        <Section title="Career Opportunities">
          <div className="grid sm:grid-cols-2 gap-6">
            <GlassCard>• MERN Stack Developer</GlassCard>
            <GlassCard>• Frontend Engineer (React)</GlassCard>
            <GlassCard>• Backend Engineer (Node.js)</GlassCard>
            <GlassCard>• Product / Startup Engineer</GlassCard>
          </div>
        </Section>

        {/* SYLLABUS */}
        <Section title="Syllabus Structure">
          <div className="grid md:grid-cols-2 gap-8">

            <SyllabusBlock
              icon={<Code />}
              title="Frontend Engineering"
              items={[
                "JavaScript fundamentals → internals",
                "React architecture & hooks",
                "State & performance optimization",
                "Interview-level UI problems",
              ]}
            />

            <SyllabusBlock
              icon={<Server />}
              title="Backend Engineering"
              items={[
                "Node.js + Express",
                "Authentication & authorization",
                "MongoDB schema design",
                "Production-grade APIs",
              ]}
            />

            <SyllabusBlock
              icon={<Database />}
              title="System Thinking"
              items={[
                "Full-stack data flow",
                "Debugging strategies",
                "Code explanation drills",
                "Architecture discussions",
              ]}
            />

            <SyllabusBlock
              icon={<Briefcase />}
              title="Interview Readiness"
              items={[
                "Mock interviews",
                "Resume walkthroughs",
                "HR + technical rounds",
                "Confidence & articulation",
              ]}
            />

          </div>
        </Section>

        {/* OUTCOME */}
        <Section title="Outcome">
          <div className="max-w-3xl text-[#A1A1AA] leading-relaxed">
            By the end of this program, you won’t say
            <span className="text-[#F5F5F7] font-medium"> “I learned MERN”</span>.
            <br />
            You will say:
            <br />
            <span className="text-[#F5F5F7] font-medium">
              “I can build, debug, explain, and face interviews.”
            </span>
          </div>
        </Section>

        {/* FINAL CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 text-center"
        >
          <Link
            to="/apply"
            className="inline-block px-12 py-5 rounded-md bg-[#D9468F]
                       text-black font-semibold text-lg
                       hover:bg-[#C13C7E] transition-all shadow-xl"
          >
            Start Your MERNIUM Journey
          </Link>
        </motion.div>

      </div>
    </section>
  );
}

/* ---------------- COMPONENTS ---------------- */

function Section({ title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mt-28"
    >
      <h2 className="text-2xl sm:text-3xl font-semibold mb-10">
        {title}
      </h2>
      {children}
    </motion.div>
  );
}

function Feature({ icon, text }) {
  return (
    <div className="flex items-center gap-4 p-5 rounded-xl
                    border border-white/10 bg-white/5 backdrop-blur
                    hover:border-[#D9468F]/40 transition">
      <div className="text-[#D9468F]">{icon}</div>
      <p className="text-sm">{text}</p>
    </div>
  );
}

function GlassCard({ children }) {
  return (
    <div className="p-6 rounded-xl bg-white/5 backdrop-blur
                    border border-white/10 hover:border-[#F97316]/40 transition">
      {children}
    </div>
  );
}

function SyllabusBlock({ icon, title, items }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="p-6 rounded-xl bg-[#111115] border border-white/10
                 hover:border-[#D9468F]/40 transition"
    >
      <div className="flex items-center gap-3 mb-4 text-[#D9468F]">
        {icon}
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>

      <ul className="space-y-2 text-sm text-[#A1A1AA]">
        {items.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
    </motion.div>
  );
}
