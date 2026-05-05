import React, { useState } from "react";
import { ArrowRight, Code, Database, Globe, User, Award, Heart, Server, Smartphone, Cloud, ExternalLink, Github, Mail, Phone, MapPin, Send, Calendar, Download } from 'lucide-react';

const Home = () => {
  const [currentImage, setCurrentImage] = useState(0); 
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const skillCategories = [
    {
      title: 'Front-End Development',
      icon: Globe,
      description: 'Creating intuitive, responsive, and visually appealing user interfaces that prioritize usability.',
      skills: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 92 },
        { name: 'JavaScript', level: 90 },
        { name: 'React.js', level: 88 },
        { name: 'Next.js', level: 85 },
        // { name: 'TypeScript', level: 82 },
        { name: 'TailwindCSS', level: 90 },
        { name: 'Bootstrap', level: 85 }
      ],
      features: [
        'Responsive UI design with HTML5, CSS3, TailwindCSS, Bootstrap, and Material UI.',
        'Interactive elements and animations using Framer Motion and GSAP Libraries.',
        'Mobile-first design to ensure cross-device compatibility.',
        'Component-based architecture using React.js, Next.js, and JSX/TSX.',
        'Real-time UI updates with tools like Redux.js for state management.'
      ]
    },
    {
      title: 'Back-End Development',
      icon: Server,
      description: 'Building powerful, secure, and scalable back-end systems for robust web applications.',
      skills: [
        { name: 'Django', level: 87 },
        { name: 'Python ', level: 85 },
        { name: 'MongoDB', level: 83 },
        { name: 'MySQL', level: 80 },
        { name: 'PostgreSQL', level: 78 },
        { name: 'Firebase', level: 82 },
        { name: 'JWT', level: 85 },
        // { name: 'WebSockets', level: 75 }
      ],
      features: [
        'RESTful API development with Django, Express.js, and Nest.js.',
        'Database management using MongoDB, MySQL, PostgreSQL, and Firebase.',
        'Authentication & Authorization with JWT, Passport, and other security protocols.',
        'Server-side rendering for better performance and SEO optimization.',
        'Real-time data synchronization using WebSockets and other technologies.'
      ]
    },
    // {
    //   title: 'Full Stack Development',
    //   icon: Code,
    //   description: 'Building end-to-end web applications with seamless user experience and robust back-end functionality.',
    //   skills: [
    //     { name: 'MERN Stack', level: 88 },
    //     { name: 'Next.js Full Stack', level: 85 },
    //     { name: 'API Integration', level: 90 },
    //     { name: 'State Management', level: 82 },
    //     { name: 'DevOps Basics', level: 75 },
    //     { name: 'Testing', level: 70 },
    //     { name: 'Git/GitHub', level: 92 },
    //     { name: 'Docker', level: 72 }
    //   ],
    //   features: [
    //     'Creating full-stack applications using MERN (MongoDB, Express, React, Node.js).',
    //     'Implementing modern development practices with CI/CD pipelines.',
    //     'Version control and collaboration using Git and GitHub.',
    //     'Performance optimization and testing strategies.',
    //     'Cloud deployment and DevOps fundamentals.'
    //   ]
    // }
  ];

  const projects = [
    {
      title: 'ShopEase',
      subtitle: 'Final Year Project',
      category: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform enabling users to browse products, add them to cart, place secure orders, track shipments, and manage payments — designed for a smooth online shopping experience.',
      features: [
        'Developed product catalog with categories, search, and filters',
        'Built secure order management system with address & shipping details',
        'Integrated multiple payment options including Stripe and Cash on Delivery',
        'Created user dashboards for order history and profile management',
        'Implemented admin panel for product, order, and user management'
      ],
      tech: ['Languages (Python, TypeScript)', 'Frameworks (Django, React)', 'Libraries (DRF, SimpleJWT, Zustand, Axios, Pillow)', 'Databases (	SQLite, PostgreSQL)', 'Tools (Vite, Gunicorn, Whitenoise, Git)', 'Services (Render, Vercel, Supabase)', 'Payment (Stripe)'],      images: ["project1.png", "project12.jpeg", "project13.png", "project14.png", "project15.png", "project16.png", "project17.png"],
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      title: 'Responsive Header',
      category: 'Frontend UI Project',
      description: 'A modern and fully responsive header component built with React. It includes navigation links, logo placement, and mobile-friendly design with dropdown/toggle support.',
      features: [
        'Fully responsive header with mobile menu support',
        'Navigation bar with logo and links',
        'Clean and modern UI layout with smooth styling',
        'Great starting point for integrating into larger React projects'
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'React'],
      image: 'project4.png', // replace with your actual image filename
      liveUrl: '#',          // your live hosted URL (if any)
      githubUrl: '#'         // your GitHub repo link
    },
    {
      title: 'To-do List Web App',
      category: 'Fullstack Project',
      description: 'A task management web application with a React.js frontend and Django backend. Users can create, update, and organize their tasks with authentication and real-time updates.',
      features: [
        'User authentication (login & register) with Django backend',
        'Add, edit, delete, and mark tasks as completed',
        'Responsive and interactive React.js frontend',
        'Real-time task updates using Django REST Framework',
        'Persistent storage with PostgreSQL/SQLite database',
        'Clean UI with modern styling for productivity-focused experience'
      ],
      tech: ['React.js','Python', 'Django', 'Django REST Framework', 'PostgreSQL/SQLite', 'Tailwind CSS'],
      image: 'project5.png', // replace with your actual image filename
      liveUrl: '#',          // your live hosted URL (if any)
      githubUrl: '#'         // your GitHub repo link
    },
    {
      title: 'Remove Vowels Web App',
      category: 'Text Utility Tool',
      description: 'A simple and efficient web application that removes all vowels from any input text, built using Django and Python. Designed to demonstrate string manipulation, form handling, and clean UI with server-side logic.',
      features: [
        'Instant removal of vowels from user input',
        'Clean and responsive UI using HTML & CSS',
        'Django form handling with validation',
        'Deployed and accessible on the web'
      ],
      tech: ['Django', 'Python', 'HTML', 'CSS', 'Bootstrap'],
      image: 'project2.png', // replace with your actual image filename
      liveUrl: '#', // replace with your actual live URL if hosted
      githubUrl: '#', // replace with your GitHub repo link
    },

    {
      title: 'Auth UI (Login & Register)',
      category: 'Frontend UI Project',
      description: 'A clean and modern frontend-only login and registration interface, showcasing responsive design, form validation, and user experience best practices using HTML, CSS, and JavaScript.',
      features: [
        'Fully responsive login and signup forms',
        'Client-side input validation with user-friendly feedback',
        'Modern UI layout with clean styling',
        'Great starting point for integrating backend authentication'
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
      image: 'project3.png', // replace with your actual image filename
      liveUrl: '#',          // your live hosted URL (if any)
      githubUrl: '#'         // your GitHub repo link
    },

  ];

  const techIcons = [
    // 'React.js', 'Node.js', 'MongoDB', 'Express.js', 'Next.js', 'TypeScript',
    'AI','Django', 'Python', 'Express.js', 'Next.js','React',
    'JavaScript', 'HTML5', 'CSS3', 'TailwindCSS', 'Bootstrap', 'Git'
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Floating shapes */}
        <div className="floating-shape top-20 left-10 w-20 h-20 bg-gradient-to-r from-portfolio-cyan to-portfolio-cyan-light rounded-full blur-xl"></div>
        <div className="floating-shape top-40 right-20 w-32 h-32 bg-gradient-to-r from-portfolio-cyan-light to-blue-500 rounded-full blur-xl" style={{animationDelay: '2s'}}></div>
        <div className="floating-shape bottom-20 left-20 w-24 h-24 bg-gradient-to-r from-blue-500 to-portfolio-cyan rounded-full blur-xl" style={{animationDelay: '4s'}}></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="glass-effect inline-block px-6 py-3 rounded-full mb-8 animate-fade-in">
              <span className="gradient-text font-medium">Building Future-Ready Solutions</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in" style={{animationDelay: '0.2s'}}>
              Hello! I'm<br />
              <span className="gradient-text">Muhammad Faheem Asharaf.</span><br />
              <span className="text-3xl md:text-5xl text-gray-300">
                Creating Scalable, Personalized Solutions for Growing Businesses.
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto animate-fade-in" style={{animationDelay: '0.4s'}}>
              I'm a <span className="gradient-text font-semibold">Full Stack Python, Django Developer</span> and <span className="gradient-text font-semibold">AI Automation</span> specializing in building secure, efficient, performant, and user-friendly web projects. Available for freelance projects and collaborations.
            </p>
            
            <div className="text-lg text-portfolio-cyan mb-12 font-mono animate-fade-in" style={{animationDelay: '0.6s'}}>
              Let's work together to turn your vision into reality.
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{animationDelay: '0.8s'}}>
              <a href="#projects" className="cyber-button inline-flex items-center">
                <Globe className="w-5 h-5 mr-2" />
                View Projects
              </a>
              <a href="#contact" className="cyber-button-outline inline-flex items-center">
                <User className="w-5 h-5 mr-2" />
                Hire Me
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowRight className="w-6 h-6 text-portfolio-cyan rotate-90" />
        </div> */}
      </section>

      {/* Quick Stats Section */}
      <section className="py-20 bg-portfolio-darker/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Code, number: '10+', label: 'Projects Completed' },
              { icon: Database, number: '3+', label: 'Years Experience' },
              { icon: Globe, number: '50+', label: 'Technologies Mastered' },
              { icon: User, number: '100%', label: 'Client Satisfaction' },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="inline-flex items-center justify-center w-16 h-16 mb-4 glass-effect rounded-full">
                  <stat.icon className="w-8 h-8 text-portfolio-cyan" />
                </div>
                <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Profile Image */}
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="glass-effect rounded-2xl p-8 transform hover:scale-105 transition-all duration-300">
                  <div className="w-full h-96 bg-gradient-to-br from-portfolio-cyan to-portfolio-cyan-light rounded-xl flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/about11.png"
                      alt="Muhammad Faheem Ashraf"
                      className="w-full h-full object-cover rounded-xl"
                     />
                  </div>

                </div>
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-portfolio-cyan rounded-full animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-portfolio-cyan-light rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2 space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                Hello! My name is Muhammad Faheem Ashraf. I am a <span className="gradient-text font-semibold">Full Stack Web Developer and Engineer</span>, passionate about creating high-quality, scalable, and impactful solutions tailored to meet your business needs.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed">
                Starting my journey in 2020, I've worked extensively with <span className="text-orange-400 font-semibold">HTML</span> and <span className="text-blue-400 font-semibold">CSS</span>. Since then, I have honed my skills by building various projects, collaborating with peers, and completing internships. I specialize in transforming complex ideas into robust, interactive, and user-friendly applications using <span className="text-blue-400 font-semibold">React.js</span>, <span className="text-green-400 font-semibold">Next.js</span>, and <span className="text-cyan-400 font-semibold">Tailwind CSS</span>.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed">
                {/* Fast forward to today, I've had the privilege of working on <span className="gradient-text font-semibold">10+ projects</span>, ranging from startups to mid-sized businesses. My expertise lies in crafting optimized solutions using modern technologies like <span className="text-green-400 font-semibold">Node.js</span>, <span className="text-yellow-400 font-semibold">Express.js</span>, <span className="text-green-500 font-semibold">MongoDB</span>, <span className="text-blue-500 font-semibold">TypeScript</span>, <span className="text-orange-500 font-semibold">AWS</span>, and <span className="text-blue-600 font-semibold">Docker</span>. */}
                Fast forward to today, I've had the privilege of working on <span className="gradient-text font-semibold">10+ projects</span>, ranging from startups to mid-sized businesses. My expertise lies in crafting optimized solutions using modern technologies like <span className="text-green-400 font-semibold">Django</span>, <span className="text-yellow-400 font-semibold">Express.js</span>, <span className="text-green-500 font-semibold">MongoDB</span>, <span className="text-orange-500 font-semibold">AWS</span>, and <span className="text-blue-600 font-semibold">Docker</span>.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed">
                As the <span className="gradient-text font-semibold">GDSC Lead (2023-24)</span>, I led a thriving developer community, organized impactful events, and honed my leadership skills.
              </p>

              <div className="text-portfolio-cyan font-mono text-lg">
                Want to collaborate? Find me on Fiverr and Upwork.
              </div>

              <div className="flex gap-4 pt-4">
                <button className="cyber-button">
                  My Fiverr Profile
                </button>
                <button className="cyber-button-outline">
                  Hire Me on Upwork
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-portfolio-darker/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              My <span className="gradient-text">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Code,
                title: 'Clean Code',
                description: 'Writing maintainable, scalable, and well-documented code that stands the test of time.'
              },
              {
                icon: Heart,
                title: 'User-Centric',
                description: 'Prioritizing user experience and creating interfaces that are intuitive and accessible.'
              },
              {
                icon: Award,
                title: 'Excellence',
                description: 'Delivering high-quality solutions that exceed expectations and drive business growth.'
              }
            ].map((value, index) => (
              <div key={index} className="project-card text-center animate-fade-in" style={{animationDelay: `${index * 0.2}s`}}>
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 glass-effect rounded-full">
                  <value.icon className="w-8 h-8 text-portfolio-cyan" />
                </div>
                <h3 className="text-xl font-bold mb-4 gradient-text">{value.title}</h3>
                <p className="text-gray-300 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <div className="glass-effect inline-block px-6 py-3 rounded-full mb-8">
            <span className="gradient-text font-medium">Mastering the Tools to Build Future-Ready Applications</span>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I have a strong foundation in <span className="gradient-text font-semibold">Full-Stack Development</span>, with a focus on Backend-End Development. I am also well-versed in Frontend Development, Django, specialize in Python and a variety of Tools and Technologies.
          </p>
          <div className="text-portfolio-cyan font-mono text-lg mt-6">
            Here are some of the technologies I work with:
          </div>
        </div>

        {/* Tech Icons Grid */}
        <div className="py-12 bg-portfolio-darker/30">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-12 gap-4">
              {techIcons.map((tech, index) => (
              <div
                key={index}
                className="w-20 h-20 md:w-24 md:h-24 rounded-full glass-effect flex items-center justify-center animate-fade-in text-white text-sm font-semibold text-center p-2 hover:scale-110 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                title={tech}
              >
                {tech}
              </div>


              ))}
            </div>
          </div>
        </div>

        {/* Skills Categories */}
        <div className="container mx-auto px-6 space-y-20">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="animate-fade-in" style={{animationDelay: `${categoryIndex * 0.2}s`}}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                {/* Category Info */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 glass-effect rounded-full flex items-center justify-center">
                      <category.icon className="w-8 h-8 text-portfolio-cyan" />
                    </div>
                    <h3 className="text-3xl font-bold">{category.title}</h3>
                  </div>
                  
                  <p className="text-lg text-gray-300 leading-relaxed">
                    {category.description}
                  </p>

                  <div className="space-y-3">
                    {category.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-portfolio-cyan rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-gray-300">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills Progress */}
                <div className="space-y-4">
                  {category.skills.map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-medium">{skill.name}</span>
                        <span className="text-portfolio-cyan font-semibold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-portfolio-darker rounded-full h-2 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-portfolio-cyan to-portfolio-cyan-light rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Work & <span className="gradient-text">Projects</span>
          </h2>
          <div className="glass-effect inline-block px-6 py-3 rounded-full mb-8">
            <span className="gradient-text font-medium">Building Innovative Projects That Shape the Future</span>
          </div>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            I have had the opportunity to work on some truly <span className="gradient-text font-semibold">innovative projects</span> that have allowed me to push the boundaries of technology. These projects have involved complex <span className="gradient-text font-semibold">integrations</span>, <span className="gradient-text font-semibold">scalable architectures</span>, and creating intuitive <span className="gradient-text font-semibold">user experiences</span>.
          </p>
          <div className="text-portfolio-cyan font-mono text-lg mt-6">
            Here are a few projects I'm particularly proud of:
          </div>
        </div>

        {/* Featured Project */}
        <div className="py-12">
          <div className="container mx-auto px-6">
            {projects.filter(p => p.featured).map((project, index) => (
              <div key={index} className="project-card max-w-6xl mx-auto animate-fade-in">
                <div className="flex flex-col items-center text-center space-y-6">
                  
                  {/* Project Image */}
                  {/* <div className="relative group w-full max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto">
                    <div className="w-full h-60 sm:h-72 md:h-80 lg:h-96 bg-gradient-to-br from-portfolio-cyan/20 to-portfolio-cyan-light/20 rounded-xl flex items-center justify-center border border-portfolio-cyan/20 overflow-hidden">
                      <img
                        src={`/project_images/${project.image}`}
                        alt={project.title}
                        className="rounded-xl object-cover w-full h-full"
                      />
                    </div>
                    <div className="absolute inset-0 bg-portfolio-cyan/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div> */}
                  {/* Project Image Carousel */}
                  <div className="relative group w-full max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto">
                    <div className="w-full h-60 sm:h-72 md:h-80 lg:h-96 bg-gradient-to-br from-portfolio-cyan/20 to-portfolio-cyan-light/20 rounded-xl flex items-center justify-center border border-portfolio-cyan/20 overflow-hidden relative">
                      
                      {/* Current Image */}
                      <img
                        src={`/project_images/${project.images[currentImage]}`}
                        alt={project.title}
                        className="rounded-xl object-cover w-full h-full transition duration-500"
                      />

                      {/* Left Arrow */}
                      {/* Left Arrow */}
                      <button
                        onClick={() => setCurrentImage((prev) =>
                          prev === 0 ? project.images.length - 1 : prev - 1
                        )}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/40 p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
                      >
                        <img
                          src="/icons/next.png"
                          alt="Prev"
                          className="w-6 h-6 rotate-180"  // 👈 rotate kiya taake left arrow ban jaye
                        />
                      </button>

                      {/* Right Arrow */}
                      <button
                        onClick={() => setCurrentImage((prev) =>
                          prev === project.images.length - 1 ? 0 : prev + 1
                        )}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/40 p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
                      >
                        <img
                          src="/icons/next.png"
                          alt="Next"
                          className="w-6 h-6"
                        />
                      </button>

                    </div>
                  </div>


                  {/* Project Info */}
                  <div className="space-y-6 max-w-2xl">
                    <div className="space-y-2">
                      <div className="text-portfolio-cyan font-mono">{project.subtitle}</div>
                      <h3 className="text-3xl font-bold">{project.title}</h3>
                      <div className="text-lg text-gray-300">{project.category}</div>
                    </div>

                    <p className="text-gray-300 leading-relaxed">{project.description}</p>

                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold gradient-text">Tasks / Achievements</h4>
                      {project.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-3 justify-center">
                          <div className="w-2 h-2 bg-portfolio-cyan rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-gray-300">{feature}</p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold gradient-text">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {project.tech.map((tech, idx) => (
                          <span key={idx} className="px-3 py-1 glass-effect rounded-full text-sm text-portfolio-cyan border border-portfolio-cyan/20">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4 justify-center">
                      <a href={project.liveUrl} className="cyber-button inline-flex items-center">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                      <a href={project.githubUrl} className="cyber-button-outline inline-flex items-center">
                        <Github className="w-4 h-4 mr-2" />
                        Source Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-bold mb-6">
                Other <span className="gradient-text">Projects</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.filter(p => !p.featured).map((project, index) => (
                <div key={index} className="project-card animate-fade-in" style={{animationDelay: `${index * 0.2}s`}}>
                  <div className="space-y-6">
                    <div className="w-full h-[252px] overflow-hidden rounded-lg border border-portfolio-cyan/20">
                      <img
                        src={`/project_images/${project.image}`}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>


                    <div className="space-y-3">
                      <h4 className="text-xl font-bold">{project.title}</h4>
                      <div className="text-sm text-portfolio-cyan">{project.category}</div>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="text-sm font-semibold gradient-text">Key Features:</div>
                      <div className="space-y-1">
                        {project.features.slice(0, 2).map((feature, idx) => (
                          <div key={idx} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-portfolio-cyan rounded-full mt-1.5 flex-shrink-0"></div>
                            <p className="text-gray-300 text-sm">{feature}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {project.tech.map((tech, idx) => (
                        <span key={idx} className="px-2 py-1 glass-effect rounded text-xs text-portfolio-cyan border border-portfolio-cyan/20">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3 pt-2">
                      <a href={project.liveUrl} className="flex-1 cyber-button text-center text-sm py-2">
                        <ExternalLink className="w-3 h-3 mr-1 inline" />
                        Live Demo
                      </a>
                      <a href={project.githubUrl} className="flex-1 cyber-button-outline text-center text-sm py-2">
                        <Github className="w-3 h-3 mr-1 inline" />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Let's <span className="gradient-text">Connect!</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Ready to transform your <span className="gradient-text">visions</span> into <span className="gradient-text">reality</span>? Schedule a meeting, send a message, or download my resume. Let's create something amazing <span className="gradient-text font-semibold">together</span>!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=ashraffaheem612@gmail.com&su=Let's Discuss Your Project&body=Hi Faheem,%0D%0A%0D%0AI saw your portfolio and would like to talk about a project.%0D%0A%0D%0ARegards,"
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-button-outline inline-flex items-center"
            >
              <Mail className="w-4 h-4 mr-2" />
              Send an Email
            </a>


            <a
              href="/images/Faheemcv.pdf"
              download
              className="cyber-button-outline inline-flex items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Resume
            </a>

          </div>
          
          <p className="text-gray-400 mb-20">
            Prefer another way to connect? Reach out on <span className="gradient-text">LinkedIn</span> or explore my portfolio.
          </p>
        </div>

        {/* Contact Form & Info */}
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-bold mb-4">
                  Send me a <span className="gradient-text">message</span>
                </h3>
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
                <h3 className="text-3xl font-bold mb-4">
                  Get in <span className="gradient-text">touch</span>
                </h3>
                <p className="text-gray-300">
                  I'm always open to discussing new opportunities and interesting projects.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    title: 'Email',
                    value: 'ashraffaheem612@gmail.com',
                    description: 'Send me an email anytime'
                  },
                  {
                    icon: Phone,
                    title: 'Phone',
                    value: '+92 325 4851252',
                    description: 'Call me for urgent matters'
                  },
                  {
                    icon: MapPin,
                    title: 'Location',
                    value: 'Pakistan',
                    description: 'Islamabad i9 sector 1  '
                  }
                ].map((contact, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 glass-effect rounded-lg hover:bg-white/10 transition-all duration-300">
                    <div className="w-12 h-12 glass-effect rounded-full flex items-center justify-center flex-shrink-0">
                      <contact.icon className="w-5 h-5 text-portfolio-cyan" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{contact.title}</h4>
                      <p className="gradient-text font-medium mb-1">{contact.value}</p>
                      <p className="text-sm text-gray-400">{contact.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 glass-effect rounded-xl">
                <h4 className="text-xl font-bold mb-4 gradient-text">Quick Response</h4>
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
            Crafted with <span className="text-red-400">❤</span> by Muhammad Faheem Asharaf
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
