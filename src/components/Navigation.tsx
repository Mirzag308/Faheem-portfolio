
import { useState, useEffect } from 'react';
import { Menu, X, Download, Github, Linkedin, Facebook, Instagram } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: 'Home', path: '#home' },
    { name: 'About', path: '#about' },
    { name: 'Skills', path: '#skills' },
    { name: 'Projects', path: '#projects' },
    { name: 'Contact', path: '#contact' },
  ];

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    const element = document.querySelector(path);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-effect py-2' : 'py-4'
      }`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => handleNavClick('#home')} className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-r from-portfolio-cyan to-portfolio-cyan-light rounded-lg flex items-center justify-center transform  transition-transform duration-300 group-hover:rotate-45">
              <div className="w-6 h-6 border-2 border-portfolio-dark rounded transform rotate-45"></div>
            </div>
            <div className="hidden sm:block">
              <div className="text-xl font-bold text-white">Muhammad</div>
              <div className="gradient-text text-1.5xl font-bold">Faheem</div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.path)}
                className="relative px-4 py-2 transition-all duration-300 text-white hover:text-portfolio-cyan text-lg font-bold"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Desktop Actions */}
          {/* <div className="hidden lg:flex items-center space-x-4">
            <button className="cyber-button-outline">
              <Download className="w-3 h-3 mr-2" />
              Resume
            </button>
          </div> */}
          <a
            href="/images/Faheemcv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-button-outline flex items-center"
          >
            <Download className="w-3 h-3 mr-2" />
            Resume
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-white hover:text-portfolio-cyan transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 glass-effect p-6 pt-20">
            <div className="space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.path)}
                  className="block w-full text-left px-4 py-3 rounded-lg transition-all duration-300 text-white hover:bg-white/10 hover:text-portfolio-cyan"
                >
                  {item.name}
                </button>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/10">
              <button className="cyber-button w-full mb-4">
                <Download className="w-4 h-4 mr-2" />
                Resume
              </button>
              
              <div className="flex justify-center space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="p-3 rounded-full glass-effect hover:bg-portfolio-cyan hover:text-portfolio-dark transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fixed Social Sidebar */}
      <div className="fixed left-6 top-1/2 transform -translate-y-1/2 z-30 hidden xl:block">
        <div className="flex flex-col space-y-4">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              className="p-3 glass-effect rounded-full hover:bg-portfolio-cyan hover:text-portfolio-dark transition-all duration-300 group"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navigation;
