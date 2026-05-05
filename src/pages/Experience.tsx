
import { Calendar, MapPin, ExternalLink, Award } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'GDSC Lead',
      company: 'Google Developer Student Clubs',
      period: '2023 - 2024',
      location: 'University',
      type: 'Leadership Role',
      description: 'Led a thriving developer community, organized impactful events, and honed leadership skills while fostering innovation and collaboration among students.',
      achievements: [
        'Organized 15+ technical workshops and events',
        'Grew community membership by 200%',
        'Mentored 50+ students in web development',
        'Collaborated with Google Developer Experts'
      ],
      skills: ['Leadership', 'Event Management', 'Community Building', 'Public Speaking']
    },
    {
      title: 'Full Stack Developer',
      company: 'Freelance Projects',
      period: '2022 - Present',
      location: 'Remote',
      type: 'Freelance',
      description: 'Delivered end-to-end web solutions for various clients, specializing in modern web technologies and creating scalable applications.',
      achievements: [
        'Completed 10+ successful projects',
        'Maintained 100% client satisfaction rate',
        'Built applications serving 1000+ users',
        'Implemented complex payment integrations'
      ],
      skills: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Next.js', 'TypeScript']
    },
    {
      title: 'Web Development Intern',
      company: 'Tech Startup',
      period: '2022',
      location: 'Remote',
      type: 'Internship',
      description: 'Contributed to the development of a modern web application using cutting-edge technologies, focusing on user experience and performance optimization.',
      achievements: [
        'Improved application performance by 40%',
        'Implemented responsive design for mobile users',
        'Collaborated with senior developers on code reviews',
        'Learned industry best practices and workflows'
      ],
      skills: ['React.js', 'CSS3', 'JavaScript', 'Git', 'Agile Methodology']
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University Name',
      period: '2021 - 2025',
      location: 'Pakistan',
      description: 'Focused on software engineering, data structures, algorithms, and modern web development technologies.',
      achievements: [
        'Dean\'s List for 3 consecutive semesters',
        'Final year project: AI-powered recruitment platform',
        'Active member of programming society',
        'Participated in multiple hackathons'
      ]
    }
  ];

  const certifications = [
    'Full Stack Web Development - Meta',
    'JavaScript Algorithms and Data Structures - freeCodeCamp',
    'React Developer Certification - React Training',
    'Node.js Certification - NodeJS Institute',
    'AWS Cloud Practitioner - Amazon Web Services'
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            My <span className="gradient-text">Journey</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            From curious beginner to skilled developer - here's my professional journey, experiences, and the milestones that shaped my career in technology.
          </p>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-6 text-center">
              Professional <span className="gradient-text">Experience</span>
            </h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-0.5 w-0.5 h-full bg-gradient-to-b from-portfolio-cyan to-portfolio-cyan-light"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } animate-fade-in`}
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-portfolio-cyan rounded-full border-4 border-portfolio-dark z-10"></div>

                  {/* Content */}
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} pl-12 md:pl-0`}>
                    <div className="project-card">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                            <p className="gradient-text font-semibold">{exp.company}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-400 mt-2">
                              <div className="flex items-center space-x-1">
                                <Calendar className="w-4 h-4" />
                                <span>{exp.period}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MapPin className="w-4 h-4" />
                                <span>{exp.location}</span>
                              </div>
                            </div>
                          </div>
                          <span className="px-3 py-1 glass-effect rounded-full text-xs text-portfolio-cyan border border-portfolio-cyan/20">
                            {exp.type}
                          </span>
                        </div>

                        <p className="text-gray-300 leading-relaxed">
                          {exp.description}
                        </p>

                        <div className="space-y-3">
                          <h4 className="text-sm font-semibold gradient-text">Key Achievements:</h4>
                          <div className="space-y-2">
                            {exp.achievements.map((achievement, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <div className="w-1.5 h-1.5 bg-portfolio-cyan rounded-full mt-2 flex-shrink-0"></div>
                                <p className="text-gray-300 text-sm">{achievement}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h4 className="text-sm font-semibold gradient-text">Skills Used:</h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.skills.map((skill, idx) => (
                              <span key={idx} className="px-2 py-1 glass-effect rounded text-xs text-portfolio-cyan border border-portfolio-cyan/20">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-20 bg-portfolio-darker/50">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold mb-6">
              <span className="gradient-text">Education</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <div key={index} className="project-card animate-fade-in">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                      <p className="gradient-text font-semibold">{edu.institution}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-400 mt-2">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{edu.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 leading-relaxed">
                    {edu.description}
                  </p>

                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold gradient-text">Achievements:</h4>
                    <div className="space-y-2">
                      {edu.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-portfolio-cyan rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-gray-300 text-sm">{achievement}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Certifications & <span className="gradient-text">Awards</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 glass-effect rounded-lg hover:bg-white/10 transition-all duration-300 animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="w-10 h-10 glass-effect rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5 text-portfolio-cyan" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{cert}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-portfolio-darker/50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Let's build something <span className="gradient-text">amazing</span> together
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Ready to start your next project? I'm excited to hear about your ideas and help bring them to life.
          </p>
          <button className="cyber-button">
            Start a Conversation
          </button>
        </div>
      </section>
    </div>
  );
};

export default Experience;
