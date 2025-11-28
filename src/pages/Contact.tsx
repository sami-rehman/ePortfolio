import { useState, FormEvent } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation darkMode={true} />

      {/* Hero Section - Dark */}
      <section className="bg-neutral-800 py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight px-4">
            Let's create great learning experiences together.
          </h1>
        </div>
      </section>

      {/* Contact Form Section - White */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <p className="text-neutral-700 text-lg mb-12 leading-relaxed">
            I'm currently searching for a new opportunity. If you believe I am a great fit, please feel free to connect with me via email, by phone, or by filling out the form below.
          </p>

          {/* Contact Info */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-neutral-900 font-bold text-lg mb-2">Email</h3>
              <a 
                href="mailto:samijanjua54@gmail.com" 
                className="text-neutral-700 underline hover:text-neutral-900 transition-colors"
              >
                samijanjua54@gmail.com
              </a>
            </div>
            <div>
              <h3 className="text-neutral-900 font-bold text-lg mb-2">Phone</h3>
              <p className="text-neutral-700">+971 50 123 2852</p>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name Fields */}
            <div>
              <label className="block text-neutral-900 text-sm mb-2">
                Name <span className="text-red-500">*</span>
              </label>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                  />
                  <p className="text-xs text-neutral-600 mt-1">First Name</p>
                </div>
                <div>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                  />
                  <p className="text-xs text-neutral-600 mt-1">Last Name</p>
                </div>
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-neutral-900 text-sm mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
              />
            </div>

            {/* Subject Field */}
            <div>
              <label className="block text-neutral-900 text-sm mb-2">
                Subject <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
              />
            </div>

            {/* Message Field */}
            <div>
              <label className="block text-neutral-900 text-sm mb-2">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 focus:border-blue-600 focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="bg-blue-600 text-white px-10 py-3 rounded-md font-medium hover:bg-blue-700 transition-colors"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
