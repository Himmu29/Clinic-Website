import { PageHeader } from "@/components/PageHeader";
import Image from "next/image";
import { GraduationCap, Clock, Award, Phone, CalendarCheck } from "lucide-react";
import Link from "next/link";

const doctorsData = [
  {
    id: "dr-anjali-sharma",
    name: "Dr. Anjali Sharma",
    specialization: "General Physician",
    qualification: "MBBS, MD (General Medicine)",
    experience: "12+ Years Experience",
    bio: "Dr. Anjali Sharma is a highly respected general physician with a deep commitment to patient care. She completed her medical degree with honors and has since dedicated her career to providing comprehensive primary care. Her approach is rooted in evidence-based medicine, combined with a compassionate understanding of her patients' unique circumstances. She has extensive experience in diagnosing and treating a wide array of acute and chronic conditions.",
    image: "/images/dr-anjali.png",
    expertise: ["Preventive Medicine", "Women's Health", "Fever & Infections", "Health Screenings"]
  },
  {
    id: "dr-rahul-mehta",
    name: "Dr. Rahul Mehta",
    specialization: "Internal Medicine Specialist",
    qualification: "MBBS, MD (Internal Medicine), FACP",
    experience: "15+ Years Experience",
    bio: "Dr. Rahul Mehta is an accomplished internal medicine specialist with over 15 years of clinical excellence. He is recognized for his meticulous diagnostic skills and his ability to manage complex, multi-system diseases. Dr. Mehta believes in empowering his patients through education, ensuring they understand their health conditions and treatment options. He has a particular interest in the management of lifestyle diseases such as diabetes and hypertension.",
    image: "/images/dr-rahul.png",
    expertise: ["Diabetes Management", "Hypertension", "Cardiovascular Health", "Geriatric Care"]
  }
];

export default function DoctorsPage() {
  return (
    <main className="pb-20">
      <PageHeader 
        title="Meet Our Doctors" 
        description="Our team of highly qualified and experienced medical professionals is dedicated to providing you with the highest standard of care."
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {doctorsData.map((doctor, index) => (
            <div key={doctor.id} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Doctor Image & Quick Info */}
              <div className={`lg:col-span-5 ${index % 2 !== 0 ? 'lg:order-last' : ''}`}>
                <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-xl mb-6 ring-1 ring-slate-100">
                  <Image 
                    src={doctor.image} 
                    alt={doctor.name} 
                    fill 
                    className="object-cover"
                  />
                </div>
                <div className="flex justify-center">
                  <Link href="/book" className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-xl w-full justify-center">
                    <CalendarCheck className="w-5 h-5" />
                    Book Consultation
                  </Link>
                </div>
              </div>

              {/* Doctor Details */}
              <div className="lg:col-span-7 pt-4">
                <div className="inline-block px-4 py-1.5 bg-sky-100 text-sky-800 font-bold rounded-full text-sm mb-4">
                  {doctor.specialization}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{doctor.name}</h2>
                
                <div className="flex flex-wrap gap-6 mb-8 text-slate-700 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-6 h-6 text-sky-600 shrink-0" />
                    <span className="font-medium">{doctor.qualification}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-sky-600 shrink-0" />
                    <span className="font-medium">{doctor.experience}</span>
                  </div>
                </div>

                <div className="mb-10 text-lg text-slate-600 leading-relaxed space-y-4">
                  <p>{doctor.bio}</p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Award className="w-6 h-6 text-teal-600" />
                    Areas of Expertise
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {doctor.expertise.map((item, i) => (
                      <span key={i} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-slate-700 text-sm font-medium shadow-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
