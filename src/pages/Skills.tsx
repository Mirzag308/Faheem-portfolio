
import { Code, Database, Globe, Server, Smartphone, Cloud } from 'lucide-react';

const Skills = () => {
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
        { name: 'TypeScript', level: 82 },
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
        { name: 'Node.js', level: 87 },
        { name: 'Express.js', level: 85 },
        { name: 'MongoDB', level: 83 },
        { name: 'MySQL', level: 80 },
        { name: 'PostgreSQL', level: 78 },
        { name: 'Firebase', level: 82 },
        { name: 'JWT', level: 85 },
        { name: 'WebSockets', level: 75 }
      ],
      features: [
        'RESTful API development with Node.js, Express.js, and Nest.js.',
        'Database management using MongoDB, MySQL, PostgreSQL, and Firebase.',
        'Authentication & Authorization with JWT, Passport, and other security protocols.',
        'Server-side rendering for better performance and SEO optimization.',
        'Real-time data synchronization using WebSockets and other technologies.'
      ]
    },
    {
      title: 'Full Stack Development',
      icon: Code,
      description: 'Building end-to-end web applications with seamless user experience and robust back-end functionality.',
      skills: [
        { name: 'MERN Stack', level: 88 },
        { name: 'Next.js Full Stack', level: 85 },
        { name: 'API Integration', level: 90 },
        { name: 'State Management', level: 82 },
        { name: 'DevOps Basics', level: 75 },
        { name: 'Testing', level: 70 },
        { name: 'Git/GitHub', level: 92 },
        { name: 'Docker', level: 72 }
      ],
      features: [
        'Creating full-stack applications using MERN (MongoDB, Express, React, Node.js).',
        'Implementing modern development practices with CI/CD pipelines.',
        'Version control and collaboration using Git and GitHub.',
        'Performance optimization and testing strategies.',
        'Cloud deployment and DevOps fundamentals.'
      ]
    }
  ];

  const techIcons = [
    'React.js', 'Node.js', 'MongoDB', 'Express.js', 'Next.js', 'TypeScript',
    'JavaScript', 'HTML5', 'CSS3', 'TailwindCSS', 'Bootstrap', 'Git'
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Skills & <span className="gradient-text">Expertise</span>
          </h1>
          <div className="glass-effect inline-block px-6 py-3 rounded-full mb-8">
            <span className="gradient-text font-medium">Mastering the Tools to Build Future-Ready Applications</span>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I have a strong foundation in <span className="gradient-text font-semibold">Full-Stack Development</span>, with a focus on Front-End Development. I am also well-versed in Backend Development, DevOps, and a variety of Tools and Technologies.
          </p>
          <div className="text-portfolio-cyan font-mono text-lg mt-6">
            Here are some of the technologies I work with:
          </div>
        </div>
      </section>

      {/* Tech Icons Grid */}
      <section className="py-12 bg-portfolio-darker/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-12 gap-4">
            {techIcons.map((tech, index) => (
              <div
                key={index}
                className="tech-icon flex items-center justify-center animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
                title={tech}
              >
                <span className="text-xs font-medium text-center">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Categories */}
      <section className="py-20">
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
                    <h2 className="text-3xl font-bold">{category.title}</h2>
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

      {/* CTA Section */}
      <section className="py-20 bg-portfolio-darker/50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to <span className="gradient-text">collaborate</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how my skills can help bring your project to life.
          </p>
          <button className="cyber-button">
            Start a Project
          </button>
        </div>
      </section>
    </div>
  );
};

export default Skills;
