import { motion } from "framer-motion";

export default function Vision() {
  return (
    <section className="min-h-screen bg-[#0B0B0F] text-[#EDEDED]">
      <div className="max-w-5xl mx-auto px-6 py-24">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#D9468F]"
        >
          Why MERNIUM Exists
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "80px" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-[2px] bg-[#F97316] mt-6 mb-12"
        />

        {/* Content */}
        <div className="space-y-10 text-base sm:text-lg leading-relaxed text-[#A1A1AA]">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            MERNIUM was created because capable girls are made to doubt
            themselves in tech — not due to lack of talent, but because
            of systems that value certificates over skills.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#D4D4D8]"
          >
            I entered tech without a degree. I learned through discipline,
            self-learning, and execution. Today, I work in Infopark
            because I can perform — not because of certificates.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#F5F5F7] font-medium"
          >
            MERNIUM is not an idea.  
            <span className="text-[#F97316]"> It is a response.</span>
          </motion.p>

        </div>
      </div>
    </section>
  );
}
