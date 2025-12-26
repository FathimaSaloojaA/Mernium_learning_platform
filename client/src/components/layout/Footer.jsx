import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-[#0B0B0F] text-[#EDEDED] border-t border-[#1F1F27] py-6 mt-12"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center">
        <p className="text-sm sm:text-base text-[#D9468F] font-medium">
          © {new Date().getFullYear()} MERNIUM
        </p>
        <div className="flex space-x-4 mt-2 sm:mt-0">
          {/* Optional social links */}
          <a
            href="#"
            className="text-[#F97316] hover:text-[#D9468F] transition-colors"
          >
            Instagram
          </a>
          <a
            href="#"
            className="text-[#F97316] hover:text-[#D9468F] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="text-[#F97316] hover:text-[#D9468F] transition-colors"
          >
            Twitter
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
