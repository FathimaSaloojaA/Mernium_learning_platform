import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Database,
  ShieldCheck,
  Server,
  Network,
  Sparkles,
} from "lucide-react";

export default function BackendMastery() {
  return (
    <section className="relative min-h-screen bg-[#0B0B0F] text-[#F5F5F7] overflow-hidden">

      {/* Background Glows */}
      <div className="absolute inset-0">
        <div className="absolute top-[-140px] right-[-120px] w-[420px] h-[420px] bg-indigo-500/20 blur-[140px]" />
        <div className="absolute bottom-[-120px] left-[-120px] w-[420px] h-[420px] bg-emerald-500/20 blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm
                           bg-white/10 backdrop-blur border border-white/10">
            <Sparkles size={14} /> MERNIUM Signature Program
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold
                         bg-gradient-to-r from-indigo-400 to-emerald-400
                         bg-clip-text text-transparent">
            Backend Mastery
          </h1>

          <p className="mt-6 max-w-3xl text-lg text-[#A1A1AA] leading-relaxed">
            Backend Mastery is not about writing APIs that “work”.
            It’s about <span className="text-white font-medium">
              designing systems that scale, secure, and survive production
            </span>.
            You’ll think like a backend engineer, not a tutorial follower.
          </p>
        </motion.div>

        {/* Why Backend */}
        <Section title="Why Backend Mastery Matters">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Server size={26} />}
              title="System Thinking"
              desc="Understand request lifecycle, server behavior, and backend flow end-to-end."
            />
            <FeatureCard
              icon={<Database size={26} />}
              title="Data Engineering"
              desc="Model data correctly, query efficiently, and avoid production bottlenecks."
            />
            <FeatureCard
              icon={<ShieldCheck size={26} />}
              title="Security First"
              desc="Authentication, authorization, validation, and real-world attack prevention."
            />
          </div>
        </Section>

        {/* Career */}
        <Section title="Career Opportunities">
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
            {[
              "Backend Engineer (Node.js)",
              "API Engineer",
              "Full-Stack Engineer (Backend-heavy)",
              "Product Engineer",
              "Startup Backend Specialist",
              "Scalable Systems Engineer",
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
              title="Node.js Internals"
              items={[
                "Event loop & async behavior",
                "Thread pool & non-blocking I/O",
                "Memory management",
                "Error handling patterns",
                "Production debugging",
              ]}
            />

            <SyllabusBlock
              title="API Engineering"
              items={[
                "RESTful API design",
                "Request validation",
                "Pagination & filtering",
                "Versioning strategies",
                "Rate limiting",
              ]}
            />

            <SyllabusBlock
              title="Databases & Data Modeling"
              items={[
                "MongoDB deep dive",
                "Schema design",
                "Indexes & performance",
                "Aggregation pipelines",
                "Transactions & consistency",
              ]}
            />

            <SyllabusBlock
              title="Auth, Security & Production"
              items={[
                "JWT & session-based auth",
                "RBAC & permissions",
                "Security best practices",
                "Environment configs",
                "Deployment-ready backend",
              ]}
            />
          </div>
        </Section>

        {/* Outcome */}
        <Section title="Outcome">
          <p className="max-w-3xl text-[#A1A1AA] leading-relaxed">
            By the end of Backend Mastery, you’ll confidently design APIs,
            model databases, secure systems, and explain backend architecture
            <span className="text-white font-medium"> like a real engineer</span> —
            in interviews and in production.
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
                       bg-gradient-to-r from-indigo-500 to-emerald-500
                       text-black font-semibold shadow-lg shadow-emerald-500/30
                       hover:scale-105 transition-transform"
          >
            Apply for Backend Mastery
          </Link>
        </motion.div>

      </div>
    </section>
  );
}

/* ---------- Reusable Components ---------- */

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
                      bg-gradient-to-br from-indigo-500 to-emerald-500
                      text-black mb-4">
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
