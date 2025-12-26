import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Code2,
  Brain,
  MonitorSmartphone,
  Sparkles,
} from "lucide-react";

export default function FrontendMastery() {
  return (
    <section className="relative min-h-screen bg-[#0B0B0F] text-[#F5F5F7] overflow-hidden">

      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-pink-500/20 blur-[120px]" />
        <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-orange-500/20 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm bg-white/10 backdrop-blur border border-white/10">
            <Sparkles size={14} /> MERNIUM Signature Program
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
            Frontend Mastery
          </h1>

          <p className="mt-6 max-w-3xl text-lg text-[#A1A1AA] leading-relaxed">
            This is not about learning React syntax.
            This program is about <span className="text-white font-medium">
              mastering frontend engineering thinking
            </span> —
            JavaScript depth, UI logic, performance, and interview-level problem solving.
          </p>
        </motion.div>

        {/* Why This Course */}
        <Section title="Why Frontend Mastery Matters">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Brain size={26} />}
              title="Engineering Mindset"
              desc="Learn how browsers think, how React reconciles, and how UIs scale."
            />
            <FeatureCard
              icon={<Code2 size={26} />}
              title="JavaScript Depth"
              desc="Closures, event loop, async behavior, and edge cases interviewers love."
            />
            <FeatureCard
              icon={<MonitorSmartphone size={26} />}
              title="UI Architecture"
              desc="Component design, reusability, and performance-first UI decisions."
            />
          </div>
        </Section>

        {/* Opportunities */}
        <Section title="Career Opportunities">
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
            {[
              "Frontend Engineer (React / JS)",
              "UI Engineer",
              "Product Engineer",
              "Startup Frontend Specialist",
              "Performance-focused Web Engineer",
              "Senior Frontend Roles (with experience)",
            ].map((role, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur"
              >
                {role}
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Syllabus */}
        <Section title="What You Will Master">
          <div className="grid md:grid-cols-2 gap-8">

            <SyllabusBlock
              title="JavaScript Core"
              items={[
                "Execution context & call stack",
                "Closures & lexical scope",
                "Event loop, promises & async/await",
                "Memory & garbage collection",
                "Tricky interview problems",
              ]}
            />

            <SyllabusBlock
              title="React Internals"
              items={[
                "Reconciliation & rendering",
                "Hooks under the hood",
                "State vs refs vs derived state",
                "Controlled vs uncontrolled components",
                "Performance optimization",
              ]}
            />

            <SyllabusBlock
              title="UI Engineering"
              items={[
                "Component architecture",
                "Reusable & scalable UI systems",
                "Forms, modals, tables & dashboards",
                "Accessibility & UX principles",
              ]}
            />

            <SyllabusBlock
              title="Interview Readiness"
              items={[
                "Live UI problem solving",
                "Explain-your-code sessions",
                "Frontend system questions",
                "Confidence building",
              ]}
            />
          </div>
        </Section>

        {/* Outcome */}
        <Section title="Outcome">
          <p className="max-w-3xl text-[#A1A1AA] leading-relaxed">
            After this program, you won’t just build interfaces —
            you will <span className="text-white font-medium">engineer frontend systems</span>,
            reason about performance, and confidently explain your decisions in interviews.
          </p>
        </Section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-20"
        >
          <Link
            to="/apply"
            className="inline-flex items-center gap-3 px-12 py-4 rounded-lg
                       bg-gradient-to-r from-pink-500 to-orange-500
                       text-black font-semibold shadow-lg shadow-orange-500/30
                       hover:scale-105 transition-transform"
          >
            Apply for Frontend Mastery
          </Link>
        </motion.div>

      </div>
    </section>
  );
}

/* ---------- Components ---------- */

function Section({ title, children }) {
  return (
    <div className="mt-24">
      <h2 className="text-2xl font-semibold mb-10">{title}</h2>
      {children}
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur"
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-xl
                      bg-gradient-to-br from-pink-500 to-orange-500 text-black mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-[#A1A1AA]">{desc}</p>
    </motion.div>
  );
}

function SyllabusBlock({ title, items }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="p-6 rounded-2xl bg-[#111115] border border-white/10"
    >
      <h3 className="font-semibold mb-4">{title}</h3>
      <ul className="space-y-2 text-sm text-[#A1A1AA]">
        {items.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
    </motion.div>
  );
}
