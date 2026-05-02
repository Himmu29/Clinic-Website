"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { CalendarCheck, User, Phone, Mail, FileText, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const DOCTORS = ["Dr. Anjali Sharma", "Dr. Rahul Mehta", "No Preference"];
const SERVICES = [
  "General Consultation",
  "Preventive Health Checkup",
  "Chronic Disease Management",
  "Vaccination",
  "Minor Procedure",
  "Other"
];

const TIME_SLOTS = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 01:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM",
];

export default function BookAppointmentPage() {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    doctor: "",
    service: "",
    date: "",
    time: "",
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = "Full name is required";
    if (!formState.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formState.email.trim()) newErrors.email = "Email address is required";
    else if (!/^\S+@\S+\.\S+$/.test(formState.email)) newErrors.email = "Invalid email format";
    if (!formState.doctor) newErrors.doctor = "Please select a doctor";
    if (!formState.service) newErrors.service = "Please select a service";
    if (!formState.date) newErrors.date = "Please select a preferred date";
    if (!formState.time) newErrors.time = "Please select a preferred time slot";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    // Clear error for this field if user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validate()) {
      setStatus("submitting");
      
      // Simulate API call
      setTimeout(() => {
        setStatus("success");
        setFormState({
          name: "",
          phone: "",
          email: "",
          doctor: "",
          service: "",
          date: "",
          time: "",
          message: ""
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 1500);
    } else {
      // Scroll to top of form if errors exist
      const firstErrorElement = document.querySelector('.text-red-500');
      if (firstErrorElement) {
        firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <main className="pb-20 bg-slate-50 min-h-screen">
      <PageHeader 
        title="Book an Appointment" 
        description="Schedule your visit with our expert doctors. Fill out the form below and we will confirm your appointment shortly."
      />

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {status === "success" ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-10 md:p-16 rounded-3xl shadow-xl shadow-sky-100 border border-slate-100 text-center"
            >
              <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Appointment Request Sent!</h2>
              <p className="text-lg text-slate-600 mb-8 max-w-lg mx-auto">
                Thank you for choosing CarePlus Clinic. We have received your request and our team will contact you shortly to confirm your appointment.
              </p>
              <button 
                onClick={() => setStatus("idle")}
                className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-3 rounded-full font-bold transition-colors"
              >
                Book Another Appointment
              </button>
            </motion.div>
          ) : (
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Personal Information */}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2 pb-2 border-b border-slate-100">
                    <User className="w-5 h-5 text-sky-600" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-sky-500'} focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-sky-500'} focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                        placeholder="+1 (555) 000-0000"
                      />
                      {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-sky-500'} focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                        placeholder="johndoe@example.com"
                      />
                      {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                    </div>
                  </div>
                </div>

                {/* Appointment Details */}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2 pb-2 border-b border-slate-100">
                    <CalendarCheck className="w-5 h-5 text-sky-600" />
                    Appointment Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="doctor" className="block text-sm font-medium text-slate-700 mb-2">Select Doctor *</label>
                      <select 
                        id="doctor" 
                        name="doctor"
                        value={formState.doctor}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.doctor ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-sky-500'} focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-white appearance-none`}
                      >
                        <option value="">-- Choose a Doctor --</option>
                        {DOCTORS.map(doc => (
                          <option key={doc} value={doc}>{doc}</option>
                        ))}
                      </select>
                      {errors.doctor && <p className="mt-1 text-sm text-red-500">{errors.doctor}</p>}
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">Select Service *</label>
                      <select 
                        id="service" 
                        name="service"
                        value={formState.service}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.service ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-sky-500'} focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-white appearance-none`}
                      >
                        <option value="">-- Choose a Service --</option>
                        {SERVICES.map(srv => (
                          <option key={srv} value={srv}>{srv}</option>
                        ))}
                      </select>
                      {errors.service && <p className="mt-1 text-sm text-red-500">{errors.service}</p>}
                    </div>

                    <div>
                      <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-2">Preferred Date *</label>
                      <input 
                        type="date" 
                        id="date" 
                        name="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={formState.date}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.date ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-sky-500'} focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                      />
                      {errors.date && <p className="mt-1 text-sm text-red-500">{errors.date}</p>}
                    </div>

                    <div>
                      <label htmlFor="time" className="block text-sm font-medium text-slate-700 mb-2">Preferred Time *</label>
                      <select 
                        id="time" 
                        name="time"
                        value={formState.time}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.time ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-sky-500'} focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-white appearance-none`}
                      >
                        <option value="">-- Choose a Time Slot --</option>
                        {TIME_SLOTS.map(slot => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                      {errors.time && <p className="mt-1 text-sm text-red-500">{errors.time}</p>}
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2 pb-2 border-b border-slate-100">
                    <FileText className="w-5 h-5 text-sky-600" />
                    Additional Information
                  </h3>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message (Optional)</label>
                    <textarea 
                      id="message" 
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all resize-none"
                      placeholder="Please briefly describe any specific symptoms or concerns..."
                    ></textarea>
                  </div>
                </div>
                
                <div className="pt-4">
                  <button 
                    type="submit" 
                    disabled={status === "submitting"}
                    className="w-full md:w-auto px-10 py-4 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-bold text-lg shadow-md hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {status === "submitting" ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </span>
                    ) : "Confirm Appointment"}
                  </button>
                </div>

              </form>
            </div>
          )}

        </div>
      </section>
    </main>
  );
}
