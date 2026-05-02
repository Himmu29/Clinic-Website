"use client";

import { Activity, ClipboardPlus, HeartPulse, Stethoscope, Syringe } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Stethoscope,
    title: "General Consultation",
    description: "Expert medical advice and primary care for various health concerns.",
  },
  {
    icon: Activity,
    title: "Diagnostics",
    description: "State-of-the-art diagnostic facilities for accurate disease detection.",
  },
  {
    icon: HeartPulse,
    title: "Preventive Care",
    description: "Proactive health strategies and screenings to keep you healthy.",
  },
  {
    icon: Syringe,
    title: "Minor Procedures",
    description: "Safe and effective minor surgical procedures performed in-clinic.",
  },
  {
    icon: ClipboardPlus,
    title: "Health Checkups",
    description: "Comprehensive full-body health assessments for all age groups.",
  },
];

export function ServicesPreview() {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
          <p className="text-lg text-slate-600">
            We offer a wide range of medical services to meet the healthcare needs of you and your family.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:border-sky-100 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-6 text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors duration-300">
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
