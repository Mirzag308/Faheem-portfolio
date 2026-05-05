
import { Code, User, Award, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Profile Image */}
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="glass-effect rounded-2xl p-8 transform hover:scale-105 transition-all duration-300">
                  <div className="w-full h-96 bg-gradient-to-br from-portfolio-cyan to-portfolio-cyan-light rounded-xl flex items-center justify-center">
                    <User className="w-32 h-32 text-portfolio-dark" />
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
                Fast forward to today, I've had the privilege of working on <span className="gradient-text font-semibold">10+ projects</span>, ranging from startups to mid-sized businesses. My expertise lies in crafting optimized solutions using modern technologies like <span className="text-green-400 font-semibold">Node.js</span>, <span className="text-yellow-400 font-semibold">Express.js</span>, <span className="text-green-500 font-semibold">MongoDB</span>, <span className="text-blue-500 font-semibold">TypeScript</span>, <span className="text-orange-500 font-semibold">AWS</span>, and <span className="text-blue-600 font-semibold">Docker</span>.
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
    </div>
  );
};

export default About;
