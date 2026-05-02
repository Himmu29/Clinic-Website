import { PageHeader } from "@/components/PageHeader";
import { CheckCircle2, Target, Heart } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="pb-20">
      <PageHeader 
        title="About CarePlus Clinic" 
        description="A decade of dedication to your health and well-being. Learn more about our journey, our values, and what makes us different."
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Our 10-Year Journey</h2>
              <div className="space-y-4 text-lg text-slate-600">
                <p>
                  CarePlus Clinic was founded over 10 years ago with a simple yet profound vision: to provide accessible, high-quality healthcare to our community with a personal touch.
                </p>
                <p>
                  What started as a small neighborhood practice has grown into a comprehensive medical facility. Over the past decade, we have expanded our services, invested in modern medical technology, and brought together a team of exceptional healthcare professionals.
                </p>
                <p>
                  Despite our growth, our core philosophy remains unchanged. We believe that healthcare should be patient-centric. Every individual who walks through our doors is treated with dignity, respect, and the utmost care.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="/images/hero.png" 
                alt="CarePlus Clinic History" 
                fill 
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <Target className="w-12 h-12 text-sky-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
              <p className="text-slate-600">
                To deliver comprehensive, compassionate, and affordable healthcare services that improve the quality of life for our patients and their families.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <Heart className="w-12 h-12 text-teal-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
              <p className="text-slate-600">
                To be the most trusted healthcare provider in the region, known for our clinical excellence, patient-first approach, and community commitment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Experienced Doctors",
                desc: "Our team consists of highly qualified medical professionals with years of clinical experience across various specialties."
              },
              {
                title: "Personalized Care",
                desc: "We don't believe in a one-size-fits-all approach. We take the time to understand your unique health needs and tailor our treatments accordingly."
              },
              {
                title: "Affordable Treatment",
                desc: "Quality healthcare shouldn't be a luxury. We strive to provide transparent, fair, and affordable medical services without compromising on quality."
              }
            ].map((feature, i) => (
              <div key={i} className="flex gap-4 p-6 bg-sky-50/50 rounded-2xl">
                <CheckCircle2 className="w-8 h-8 text-sky-600 shrink-0" />
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
