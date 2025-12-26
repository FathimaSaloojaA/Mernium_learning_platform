import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Layers,
  Layout,
  Database,
  Target,
  ShieldCheck,
  Users,
  ArrowRight
} from "lucide-react";

export default function Home() {
  return (
    <section className="bg-[#0B0B0F] text-[#F5F5F7]">

      {/* ================= HERO ================= */}
      <div className="min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="max-w-3xl">

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#D9468F]"
            >
              MERNIUM
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="mt-6 text-lg sm:text-xl text-[#A1A1AA] leading-relaxed"
            >
              MERNIUM trains women to clear real tech interviews through
              <span className="text-[#F5F5F7] font-medium">
                {" "}skill-based, discipline-driven preparation
              </span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-8 space-y-2 text-base sm:text-lg"
            >
              <p>No degrees required.</p>
              <p>No fake promises.</p>
              <p>No shortcuts.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="mt-10"
            >
              <Link
                to="/apply"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-md bg-[#F97316] text-black font-semibold
                           hover:bg-[#EA580C] transition-colors"
              >
                Apply for MERNIUM
                <ArrowRight size={18} />
              </Link>
            </motion.div>

          </div>
        </div>
      </div>

      {/* ================= COURSES ================= */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-semibold mb-12">What We Train</h2>

        <div className="grid md:grid-cols-3 gap-8">
         <CourseCard
  to="/courses/mern-fullstack"
  icon={<Layers size={28} />}
  title="MERN Full-Stack"
  desc="End-to-end engineering. Frontend, backend, databases, and real interview-level projects."
/>

          <CourseCard
  icon={<Layout size={28} />}
  title="Frontend Mastery"
  desc="JavaScript depth, React internals, UI logic, and interview-focused problem solving."
  to="/courses/frontend-mastery"
/>

          <CourseCard
  icon={<Database size={28} />}
  title="Backend Mastery"
  desc="Node.js, APIs, databases, authentication, and production-grade backend thinking."
  to="/courses/backend-mastery"
/>

        </div>
      </div>

      {/* ================= MERNIUM-MADE ================= */}
      <div className="bg-[#111115]">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <h2 className="text-3xl font-semibold mb-6">What is MERNIUM-MADE?</h2>

          <p className="max-w-3xl text-[#A1A1AA] text-lg leading-relaxed">
            MERN is a technology stack.  
            <span className="text-[#F5F5F7] font-medium"> MERNIUM-MADE</span> is a mindset.
            <br /><br />
            We train engineers who think clearly under pressure, explain their code with confidence,
            and solve problems the way interviews actually demand.
          </p>
        </div>
      </div>

      {/* ================= INTERVIEW READINESS ================= */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-semibold mb-12">Interview Readiness</h2>

        <div className="grid md:grid-cols-3 gap-10">
          <Feature
            icon={<Target size={26} />}
            title="Interview-level problems"
            desc="Questions designed to test thinking, not memorization."
          />
          <Feature
            icon={<ShieldCheck size={26} />}
            title="Real evaluation"
            desc="Mock interviews, code explanation, and pressure handling."
          />
          <Feature
            icon={<Users size={26} />}
            title="HR & communication"
            desc="Resume walkthroughs, clarity of speech, and confidence building."
          />
        </div>

        <Link
          to="/interview-readiness"
          className="inline-block mt-10 text-[#F97316] hover:underline"
        >
          Learn about interview preparation →
        </Link>
      </div>

      {/* ================= WHO IT IS FOR ================= */}
      <div className="bg-[#111115]">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <h2 className="text-3xl font-semibold mb-6">Who MERNIUM Is For</h2>

          <ul className="space-y-3 text-[#A1A1AA] text-lg">
            <li>✔ Women serious about becoming engineers</li>
            <li>✔ Ready for daily practice and accountability</li>
            <li>✖ Not for shortcut seekers</li>
            <li>✖ Not for certificate collectors</li>
          </ul>

          <Link
            to="/who-for"
            className="inline-block mt-8 text-[#F97316] hover:underline"
          >
            See if MERNIUM fits you →
          </Link>
        </div>
      </div>

      {/* ================= FINAL CTA ================= */}
      <div className="max-w-7xl mx-auto px-6 py-28 text-center">
        <h2 className="text-3xl font-semibold mb-6">
          Apply when you are ready.
        </h2>

        <Link
          to="/apply"
          className="inline-flex items-center gap-2 px-10 py-4 rounded-md bg-[#F97316] text-black font-semibold
                     hover:bg-[#EA580C] transition-colors"
        >
          Apply to MERNIUM
          <ArrowRight size={18} />
        </Link>
      </div>

    </section>
  );
}

/* ================= COMPONENTS ================= */

function CourseCard({ icon, title, desc, to }) {
  return (
    <Link
      to={to}
      className="block border border-white/10 rounded-xl p-6 bg-[#0B0B0F]
                 hover:border-[#D9468F]/40 hover:-translate-y-1 transition-all"
    >
      <div className="text-[#D9468F] mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-[#A1A1AA] text-sm leading-relaxed">{desc}</p>
    </Link>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div>
      <div className="text-[#D9468F] mb-3">{icon}</div>
      <h4 className="text-lg font-semibold mb-2">{title}</h4>
      <p className="text-[#A1A1AA] text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
