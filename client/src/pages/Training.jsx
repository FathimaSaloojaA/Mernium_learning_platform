import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Training() {
  return (
    <section className="min-h-screen bg-[#0B0B0F] text-[#EDEDED]">
      <div className="max-w-6xl mx-auto px-6 py-24">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#D9468F]"
        >
          How Training Works
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "96px" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-[2px] bg-[#F97316] mt-6 mb-16"
        />

        {/* Training Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

          {[
            "Live interactive sessions",
            "Daily practice & evaluation",
            "Weekly exams",
            "Progression-based learning",
            "Interview-level problems",
            "HR & communication training",
          ].map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="flex items-start gap-4 p-5 rounded-lg bg-[#111118] border border-[#1F1F27]"
            >
              <CheckCircle2 className="text-[#F97316] mt-1" size={22} />
              <p className="text-[#D4D4D8] text-base sm:text-lg">
                {item}
              </p>
            </motion.div>
          ))}

        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 max-w-3xl"
        >
          <p className="text-lg sm:text-xl text-[#F5F5F7] leading-relaxed">
            There is no fixed end date.
          </p>
          <p className="mt-2 text-lg sm:text-xl text-[#F97316] font-medium">
            Training continues until interview readiness.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
