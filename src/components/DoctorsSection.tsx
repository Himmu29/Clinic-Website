"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const doctors = [
  {
    name: "Dr. Anjali Sharma",
    specialization: "General Physician",
    experience: "12+ Years Experience",
    bio: "Dr. Sharma is a dedicated general physician with over a decade of experience in providing comprehensive primary care and preventive medicine.",
    image: "/images/dr-anjali.png",
  },
  {
    name: "Dr. Rahul Mehta",
    specialization: "Internal Medicine",
    experience: "15+ Years Experience",
    bio: "Dr. Mehta specializes in internal medicine, focusing on the diagnosis, treatment, and compassionate care of adults across the spectrum from health to complex illness.",
    image: "/images/dr-rahul.png",
  },
];

export function DoctorsSection() {
  return (
    <section id="doctors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Meet Our Experts</h2>
          <p className="text-lg text-slate-600">
            Our highly experienced doctors are committed to providing you with the best medical care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {doctors.map((doctor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group bg-slate-50 rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row"
            >
              <div className="relative w-full sm:w-2/5 aspect-square sm:aspect-auto overflow-hidden">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-8 sm:w-3/5 flex flex-col justify-center">
                <div className="inline-block px-3 py-1 bg-sky-100 text-sky-700 text-xs font-bold rounded-full mb-4 w-max">
                  {doctor.experience}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1 group-hover:text-sky-600 transition-colors">
                  {doctor.name}
                </h3>
                <p className="text-teal-600 font-medium mb-4">{doctor.specialization}</p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {doctor.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
