import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'OptaHire',
      subtitle: 'Final Year Project',
      category: 'AI-Powered Recruitment Platform',
      description: 'AI-powered recruitment platform connecting top talent with employers through intelligent candidate matching, automated interview scheduling, and comprehensive payment processing for seamless hiring experiences.',
      features: [
        'Mastered enterprise-grade payment systems with Stripe Connect escrow',
        'Built comprehensive admin dashboards with advanced analytics',
        'Implemented real-time messaging and notification systems',
        'Designed scalable architecture handling thousands of users'
      ],
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Socket.io', 'AWS'],
      image: '/placeholder-project.jpg',
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      title: 'E-Commerce Platform',
      category: 'Full Stack Application',
      description: 'Modern e-commerce platform with advanced features including real-time inventory management, secure payment processing, and comprehensive admin dashboard.',
      features: [
        'Secure payment integration with multiple gateways',
        'Real-time inventory tracking and management',
        'Advanced search and filtering capabilities',
        'Responsive design for all devices'
      ],
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Stripe'],
      image: '/placeholder-project.jpg',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Task Management System',
      category: 'Productivity App',
      description: 'Collaborative task management application with real-time updates, team collaboration features, and advanced project tracking capabilities.',
      features: [
        'Real-time collaboration with WebSockets',
        'Advanced project analytics and reporting',
        'File sharing and comment system',
        'Mobile-responsive interface'
      ],
      tech: ['React', 'Express.js', 'MongoDB', 'WebSockets', 'JWT'],
      image: '/placeholder-project.jpg',
      liveUrl: '#',
      githubUrl: '#'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Work & <span className="gradient-text">Projects</span>
          </h1>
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
      </section>

      {/* Featured Project */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          {projects.filter(p => p.featured).map((project, index) => (
            <div key={index} className="project-card max-w-6xl mx-auto animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Project Image */}
                <div className="order-2 lg:order-1">
                  <div className="relative group">
                    <div className="w-full h-80 bg-gradient-to-br from-portfolio-cyan/20 to-portfolio-cyan-light/20 rounded-xl flex items-center justify-center border border-portfolio-cyan/20">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-portfolio-cyan mb-2">{project.title}</div>
                        <div className="text-lg text-gray-300">Preview Available</div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-portfolio-cyan/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="order-1 lg:order-2 space-y-6">
                  <div className="space-y-2">
                    <div className="text-portfolio-cyan font-mono">{project.subtitle}</div>
                    <h2 className="text-3xl font-bold">{project.title}</h2>
                    <div className="text-lg text-gray-300">{project.category}</div>
                  </div>

                  <p className="text-gray-300 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold gradient-text">Tasks / Achievements</h3>
                    {project.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-portfolio-cyan rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-gray-300">{feature}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold gradient-text">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 glass-effect rounded-full text-sm text-portfolio-cyan border border-portfolio-cyan/20">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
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
      </section>

      {/* Other Projects */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Other <span className="gradient-text">Projects</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.filter(p => !p.featured).map((project, index) => (
              <div key={index} className="project-card animate-fade-in" style={{animationDelay: `${index * 0.2}s`}}>
                <div className="space-y-6">
                  <div className="w-full h-48 bg-gradient-to-br from-portfolio-cyan/10 to-portfolio-cyan-light/10 rounded-lg flex items-center justify-center border border-portfolio-cyan/20">
                    <div className="text-center">
                      <div className="text-xl font-bold text-portfolio-cyan mb-1">{project.title}</div>
                      <div className="text-sm text-gray-400">Project Preview</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-bold">{project.title}</h3>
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
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-portfolio-darker/50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to start your <span className="gradient-text">next project</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's collaborate to bring your vision to life with cutting-edge technology and innovative solutions.
          </p>
          <button className="cyber-button inline-flex items-center">
            Get Started
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Projects;
