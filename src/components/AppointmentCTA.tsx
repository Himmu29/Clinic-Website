"use client";

import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";
import Link from "next/link";

export function AppointmentCTA() {
  return (
    <section className="py-20 bg-sky-600 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Need a consultation? <br />
            <span className="text-sky-200">Book your visit today.</span>
          </h2>
          <p className="text-sky-100 text-lg mb-10 max-w-2xl mx-auto">
            Our team is ready to provide you with the best healthcare services. Schedule an appointment at your convenience.
          </p>
          <Link href="/book" className="inline-flex items-center gap-2 bg-white text-sky-700 hover:bg-slate-50 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
            <CalendarCheck className="w-6 h-6" />
            Book an Appointment
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
