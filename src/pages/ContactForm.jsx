import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';
import { useToast } from '@/components/ui/use-toast';
import { Mail, Phone, MapPin, Send, Instagram, Linkedin, Loader2 } from 'lucide-react';

const ContactForm = ({ id }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      toast({
        title: "Check your input",
        description: "Please fix the errors in the form.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. We will respond within 24 hours.",
        className: "bg-green-50 border-green-200 text-green-800"
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 2000);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: null }));
    }
  };

  return (
    <section id={id} className="py-24 px-4 bg-slate-50 relative">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Start a conversation about heritage, research, or custom commissions"
          gradient={true}
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 mt-12">
          {/* Info Sidebar */}
          <div className="lg:col-span-2 bg-gradient-to-b from-slate-900 to-purple-900 text-white p-10 md:p-12 flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <p className="text-purple-100 mb-10 leading-relaxed text-sm">
                We welcome inquiries from collectors, interior designers, researchers, and students. 
                Visit our studio to see the research in action.
              </p>
              
              <div className="space-y-8">
                <a href="mailto:nauman@royalbluepotters.com" className="flex items-start gap-4 group">
                  <div className="p-3 bg-white/10 rounded-lg group-hover:bg-purple-500 transition-colors">
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-purple-200 mb-1 uppercase tracking-wider">Email</span>
                    <span className="text-white font-medium">nauman@royalbluepotters.com</span>
                  </div>
                </a>
                
                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-white/10 rounded-lg group-hover:bg-purple-500 transition-colors">
                    <Phone className="text-white" size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-purple-200 mb-1 uppercase tracking-wider">Phone</span>
                    <span className="text-white font-medium">+92 (300) 123-4567</span>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-white/10 rounded-lg group-hover:bg-purple-500 transition-colors">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-purple-200 mb-1 uppercase tracking-wider">Studio</span>
                    <span className="text-white font-medium">12 Heritage Lane, Multan, Pakistan</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-12">
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white hover:text-purple-900 transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white hover:text-purple-900 transition-all">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            {/* Decorative circles */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>
            <div className="absolute top-10 right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 p-10 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'} text-slate-900 placeholder-slate-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-50 outline-none transition-all`}
                    placeholder="Your Name"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'} text-slate-900 placeholder-slate-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-50 outline-none transition-all`}
                    placeholder="you@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-bold text-slate-700 mb-2">Subject (Optional)</label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-slate-900 placeholder-slate-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-50 outline-none transition-all"
                  placeholder="Collaboration, Order, etc."
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                <textarea
                  id="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'} text-slate-900 placeholder-slate-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-50 outline-none transition-all resize-none`}
                  placeholder="How can we help you?"
                ></textarea>
                {errors.message && <p className="text-red-500 text-xs mt-1 ml-1">{errors.message}</p>}
              </div>

              <div className="pt-4">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full md:w-auto flex items-center justify-center gap-2 min-w-[150px]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={18} />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;