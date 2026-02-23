import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Mail, Phone, Palette, MessageSquare, Loader2, Send, CheckCircle2 } from 'lucide-react';
import Button from '@/components/Button';
import { useToast } from '@/components/ui/use-toast';

const GetFreeClassesForm = ({ onSuccess }) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Custom date selection logic for weekends
  const [availableDates, setAvailableDates] = useState([]);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skillLevel: '',
    craft: '',
    date: '',
    time: '',
    message: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Generate weekends starting Jan 26, 2025
    const weekendDates = [
      new Date('2025-01-26'), // Sunday
      new Date('2025-02-01'), // Saturday
      new Date('2025-02-02'), // Sunday
      new Date('2025-02-08'), // Saturday
      new Date('2025-02-09'), // Sunday
      new Date('2025-02-15'), // Saturday
      new Date('2025-02-16'), // Sunday
      new Date('2025-02-22'), // Saturday
    ];
    setAvailableDates(weekendDates);
  }, []);

  const timeSlots = ['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'];

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.skillLevel) newErrors.skillLevel = "Please select a skill level";
    if (!formData.craft) newErrors.craft = "Please select a craft";
    if (!formData.date) newErrors.date = "Please select a preferred date";
    if (!formData.time) newErrors.time = "Please select a time slot";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields marked with *",
        variant: "destructive"
      });
      // Scroll to top of form to show errors if needed
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSuccess(true);
      
      toast({
        title: "Booking Request Sent!",
        description: "We have received your request. Check your email for confirmation.",
        className: "bg-green-50 border-green-200 text-green-800"
      });
      
      // Optional: Call onSuccess after a delay to close modal
      // if (onSuccess) setTimeout(onSuccess, 3000);

    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Something went wrong. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleDateSelect = (dateObj) => {
    setFormData(prev => ({ ...prev, date: dateObj.toISOString() }));
    if (errors.date) setErrors(prev => ({ ...prev, date: null }));
  };

  const handleTimeSelect = (slot) => {
    setFormData(prev => ({ ...prev, time: slot }));
    if (errors.time) setErrors(prev => ({ ...prev, time: null }));
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500 h-full">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 shadow-inner ring-4 ring-green-50">
          <CheckCircle2 className="text-green-600 w-12 h-12" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Booking Requested!</h3>
        <p className="text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">
          Thank you, <strong>{formData.name}</strong>. We've sent a confirmation email to <strong>{formData.email}</strong> with your booking details for {new Date(formData.date).toLocaleDateString()} at {formData.time}.
        </p>
        <div className="flex gap-3 w-full max-w-xs">
          <Button onClick={() => onSuccess && onSuccess()} variant="outline" className="flex-1">
            Close
          </Button>
          <Button onClick={() => { setIsSuccess(false); setFormData({...formData, date: '', time: ''}); }} className="flex-1 bg-purple-600 hover:bg-purple-700">
            Book Another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Details */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-purple-600 flex items-center gap-2 mb-4">
          <User size={14} /> Personal Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Full Name <span className="text-red-500">*</span></label>
            <div className="relative group">
              <User className="absolute left-3 top-3 text-slate-400 group-focus-within:text-purple-500 transition-colors" size={18} />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${errors.name ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-white'} focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all`}
                placeholder="Jane Doe"
              />
            </div>
            {errors.name && <p className="text-red-500 text-xs font-medium">{errors.name}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Email Address <span className="text-red-500">*</span></label>
            <div className="relative group">
              <Mail className="absolute left-3 top-3 text-slate-400 group-focus-within:text-purple-500 transition-colors" size={18} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${errors.email ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-white'} focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all`}
                placeholder="jane@example.com"
              />
            </div>
            {errors.email && <p className="text-red-500 text-xs font-medium">{errors.email}</p>}
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">Phone Number <span className="text-red-500">*</span></label>
            <div className="relative group">
              <Phone className="absolute left-3 top-3 text-slate-400 group-focus-within:text-purple-500 transition-colors" size={18} />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${errors.phone ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-white'} focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all`}
                placeholder="+92 300 1234567"
              />
            </div>
            {errors.phone && <p className="text-red-500 text-xs font-medium">{errors.phone}</p>}
          </div>
        </div>
      </div>

      <div className="h-px bg-slate-100" />

      {/* Class Preferences */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-purple-600 flex items-center gap-2 mb-4">
          <Palette size={14} /> Class Preferences
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Skill Level <span className="text-red-500">*</span></label>
            <div className="relative">
              <select
                name="skillLevel"
                value={formData.skillLevel}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 rounded-xl border ${errors.skillLevel ? 'border-red-500' : 'border-slate-200'} bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all appearance-none`}
              >
                <option value="">Select Level</option>
                <option value="Beginner">Beginner</option>
                <option value="Apprentice">Apprentice</option>
                <option value="Skilled Worker">Skilled Worker</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
            {errors.skillLevel && <p className="text-red-500 text-xs font-medium">{errors.skillLevel}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Preferred Craft <span className="text-red-500">*</span></label>
            <div className="relative">
              <select
                name="craft"
                value={formData.craft}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 rounded-xl border ${errors.craft ? 'border-red-500' : 'border-slate-200'} bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all appearance-none`}
              >
                <option value="">Select Craft</option>
                <option value="Blue Pottery">Blue Pottery Making</option>
                <option value="Camel Skin Lamp">Camel Skin Lamp Creation</option>
                <option value="Glaze Techniques">Glaze Techniques</option>
                <option value="Surface Design">Surface Design</option>
                <option value="Eco-conscious Product">Eco-conscious Product Dev</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
            {errors.craft && <p className="text-red-500 text-xs font-medium">{errors.craft}</p>}
          </div>
        </div>
      </div>

      <div className="h-px bg-slate-100" />

      {/* Date & Time */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-purple-600 flex items-center gap-2 mb-4">
          <Calendar size={14} /> Date & Time
        </h3>
        
        <div className="space-y-3">
          <label className="text-sm font-semibold text-slate-700">Preferred Date (Weekends) <span className="text-red-500">*</span></label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {availableDates.slice(0, 8).map((date, idx) => {
              const dateString = date.toISOString();
              const isSelected = formData.date === dateString;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleDateSelect(date)}
                  className={`p-2 rounded-lg border text-sm transition-all text-center relative overflow-hidden ${
                    isSelected
                      ? 'border-purple-600 bg-purple-50 text-purple-700 ring-2 ring-purple-600 ring-offset-1 font-semibold'
                      : 'border-slate-200 hover:border-purple-300 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="block text-xs uppercase opacity-70 tracking-wider">{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                  <span className="block text-base">{date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  {isSelected && <motion.div layoutId="check" className="absolute top-1 right-1 w-2 h-2 bg-purple-600 rounded-full" />}
                </button>
              );
            })}
          </div>
          {errors.date && <p className="text-red-500 text-xs font-medium">{errors.date}</p>}
        </div>

        <div className="space-y-3">
          <label className="text-sm font-semibold text-slate-700">Time Slot <span className="text-red-500">*</span></label>
          <div className="flex flex-wrap gap-2">
            {timeSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => handleTimeSelect(slot)}
                className={`px-4 py-2 rounded-lg border text-sm transition-all font-medium ${
                  formData.time === slot
                    ? 'border-purple-600 bg-purple-600 text-white shadow-md shadow-purple-500/20'
                    : 'border-slate-200 hover:border-purple-300 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
          {errors.time && <p className="text-red-500 text-xs font-medium">{errors.time}</p>}
        </div>
      </div>

      <div className="h-px bg-slate-100" />

      {/* Message */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
          <MessageSquare size={16} /> Additional Notes <span className="text-slate-400 font-normal text-xs">(Optional)</span>
        </label>
        <textarea
          name="message"
          rows="3"
          value={formData.message}
          onChange={handleInputChange}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all resize-none"
          placeholder="Any specific learning goals or questions?"
        ></textarea>
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-500/20 transform transition-all active:scale-[0.98]"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="animate-spin" size={20} />
              Sending Request...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              Confirm Booking Request <Send size={18} />
            </span>
          )}
        </Button>
      </div>
    </form>
  );
};

export default GetFreeClassesForm;