"use client";

import { Award, Users, HeartPulse, Stethoscope } from "lucide-react";
import { motion } from "framer-motion";

const indicators = [
  {
    icon: Award,
    title: "10+ Years",
    description: "Of Excellence",
  },
  {
    icon: Users,
    title: "5000+",
    description: "Happy Patients",
  },
  {
    icon: HeartPulse,
    title: "Personalized",
    description: "Patient Care",
  },
  {
    icon: Stethoscope,
    title: "Modern",
    description: "Equipment",
  },
];

export function TrustIndicators() {
  return (
    <section className="relative z-20 -mt-12 mb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6 md:p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-slate-100">
          {indicators.map((indicator, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center px-4"
            >
              <div className="w-14 h-14 bg-sky-50 rounded-full flex items-center justify-center mb-4 text-sky-600">
                <indicator.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{indicator.title}</h3>
              <p className="text-sm font-medium text-slate-500">{indicator.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
