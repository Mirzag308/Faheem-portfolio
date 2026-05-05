
import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Calendar, Download } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Let's <span className="gradient-text">Connect!</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Ready to transform your <span className="gradient-text">visions</span> into <span className="gradient-text">reality</span>? Schedule a meeting, send a message, or download my resume. Let's create something amazing <span className="gradient-text font-semibold">together</span>!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="cyber-button inline-flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              Book an Appointment
            </button>
            <button className="cyber-button-outline inline-flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              Send an Email
            </button>
            <button className="cyber-button-outline inline-flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Download Resume
            </button>
          </div>
          
          <p className="text-gray-400">
            Prefer another way to connect? Reach out on <span className="gradient-text">LinkedIn</span> or explore my portfolio.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  Send me a <span className="gradient-text">message</span>
                </h2>
                <p className="text-gray-300">
                  Fill out the form below and I'll get back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 glass-effect rounded-lg focus:outline-none focus:ring-2 focus:ring-portfolio-cyan bg-transparent text-white placeholder-gray-400"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 glass-effect rounded-lg focus:outline-none focus:ring-2 focus:ring-portfolio-cyan bg-transparent text-white placeholder-gray-400"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 glass-effect rounded-lg focus:outline-none focus:ring-2 focus:ring-portfolio-cyan bg-transparent text-white placeholder-gray-400"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 glass-effect rounded-lg focus:outline-none focus:ring-2 focus:ring-portfolio-cyan bg-transparent text-white placeholder-gray-400 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button type="submit" className="cyber-button w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  Get in <span className="gradient-text">touch</span>
                </h2>
                <p className="text-gray-300">
                  I'm always open to discussing new opportunities and interesting projects.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    title: 'Email',
                    value: 'hello@muhammadsaad.dev',
                    description: 'Send me an email anytime'
                  },
                  {
                    icon: Phone,
                    title: 'Phone',
                    value: '+92 XXX XXX XXXX',
                    description: 'Call me for urgent matters'
                  },
                  {
                    icon: MapPin,
                    title: 'Location',
                    value: 'Pakistan',
                    description: 'Available for remote work worldwide'
                  }
                ].map((contact, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 glass-effect rounded-lg hover:bg-white/10 transition-all duration-300">
                    <div className="w-12 h-12 glass-effect rounded-full flex items-center justify-center flex-shrink-0">
                      <contact.icon className="w-5 h-5 text-portfolio-cyan" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{contact.title}</h3>
                      <p className="gradient-text font-medium mb-1">{contact.value}</p>
                      <p className="text-sm text-gray-400">{contact.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 glass-effect rounded-xl">
                <h3 className="text-xl font-bold mb-4 gradient-text">Quick Response</h3>
                <p className="text-gray-300 mb-4">
                  I typically respond to emails within 24 hours. For urgent matters, feel free to call me directly.
                </p>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-400 font-medium">Available for new projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-portfolio-darker/50 border-t border-white/10">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">
            Crafted with <span className="text-red-400">❤</span> by Muhammad Faheem Ashraf
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
