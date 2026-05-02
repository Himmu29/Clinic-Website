"use client";

import { ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export function AboutPreview() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-teal-600 font-semibold tracking-wide uppercase text-sm mb-4">
              <ShieldCheck className="w-5 h-5" />
              About CarePlus Clinic
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              A decade of trusted, patient-first healthcare.
            </h2>
            <div className="space-y-4 text-lg text-slate-600 mb-8">
              <p>
                For over 10 years, CarePlus Clinic has been at the forefront of providing comprehensive, compassionate, and personalized medical care to our community.
              </p>
              <p>
                Run by experienced professionals, our facility is equipped with modern medical technology to ensure you receive the highest standard of treatment. We believe in a patient-first approach—taking the time to listen, understand, and provide tailored health solutions for you and your family.
              </p>
            </div>
            <button className="inline-flex items-center gap-2 text-sky-600 font-bold hover:text-sky-700 transition-colors group">
              Learn More About Us
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-8">
                <div className="bg-slate-100 rounded-2xl h-48 w-full"></div>
                <div className="bg-sky-50 rounded-2xl h-64 w-full relative overflow-hidden">
                   <div className="absolute inset-0 bg-sky-600/10 mix-blend-multiply"></div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-teal-50 rounded-2xl h-64 w-full relative overflow-hidden">
                   <div className="absolute inset-0 bg-teal-600/10 mix-blend-multiply"></div>
                </div>
                <div className="bg-slate-100 rounded-2xl h-48 w-full"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
