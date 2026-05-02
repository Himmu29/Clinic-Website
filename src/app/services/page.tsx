import { PageHeader } from "@/components/PageHeader";
import { Stethoscope, Activity, ClipboardPlus, Syringe, HeartPulse, Check } from "lucide-react";

const detailedServices = [
  {
    id: "general-consultation",
    icon: Stethoscope,
    title: "General Consultation",
    description: "Comprehensive medical assessments for acute and chronic conditions. Our general physicians provide accurate diagnoses and effective treatment plans tailored to your needs.",
    benefits: ["Thorough medical history review", "Physical examinations", "Personalized treatment plans", "Referrals to specialists if needed"],
    whenToConsult: "When you experience unexplained symptoms, fever, persistent pain, or need a general health evaluation."
  },
  {
    id: "preventive-checkups",
    icon: ClipboardPlus,
    title: "Preventive Health Checkups",
    description: "Proactive health management through regular screenings and assessments to detect potential health issues before they become serious problems.",
    benefits: ["Early detection of diseases", "Customized screening packages", "Lifestyle and dietary counseling", "Peace of mind regarding your health status"],
    whenToConsult: "Annually for healthy individuals, or as recommended based on your age and family medical history."
  },
  {
    id: "chronic-disease",
    icon: HeartPulse,
    title: "Chronic Disease Management",
    description: "Ongoing medical care, monitoring, and support for long-term health conditions such as diabetes, hypertension, and asthma.",
    benefits: ["Regular monitoring of vital health markers", "Medication management and adjustments", "Dietary and lifestyle modification support", "Prevention of disease complications"],
    whenToConsult: "If you have been diagnosed with a chronic condition requiring long-term medical supervision."
  },
  {
    id: "vaccination",
    icon: Syringe,
    title: "Vaccination Services",
    description: "Essential immunizations for children and adults to protect against preventable infectious diseases.",
    benefits: ["Protection against serious illnesses", "Safe and sterile administration", "Maintenance of immunization records", "Travel vaccination advice"],
    whenToConsult: "For routine childhood immunizations, seasonal flu shots, or prior to international travel."
  },
  {
    id: "minor-procedures",
    icon: Activity,
    title: "Minor Procedures",
    description: "Safe and effective minor surgical interventions performed conveniently in our well-equipped clinic environment.",
    benefits: ["Performed by experienced doctors", "Sterile and safe environment", "Quick recovery times", "Cost-effective compared to hospital settings"],
    whenToConsult: "For wound suturing, removal of minor skin lesions, abscess drainage, or ear syringing."
  }
];

export default function ServicesPage() {
  return (
    <main className="pb-20">
      <PageHeader 
        title="Our Medical Services" 
        description="Comprehensive healthcare solutions designed for your well-being. Explore our wide range of professional medical services."
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {detailedServices.map((service, index) => (
            <div key={service.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row group hover:shadow-md transition-shadow">
              <div className="md:w-1/3 bg-sky-50 p-8 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-sky-100">
                <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 text-sky-600 group-hover:scale-110 transition-transform">
                  <service.icon className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{service.title}</h2>
              </div>
              <div className="md:w-2/3 p-8 lg:p-10">
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-teal-500"></span> Key Benefits
                    </h3>
                    <ul className="space-y-3">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-600">
                          <Check className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-900 mb-3 text-sky-800">When to Consult</h3>
                    <p className="text-slate-600">
                      {service.whenToConsult}
                    </p>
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
