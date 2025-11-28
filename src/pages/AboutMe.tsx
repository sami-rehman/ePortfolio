import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import characterImage from '../components/media/Sami-character.webp';

const AboutMe: React.FC = () => {
  const education = [
    "Université Côte d'Azur - MSc in Smart-EdTech, Co-creativity & Technology Enhanced Learning (19.06/20)",
    "Previous University - Bachelor's Degree in Computer Science"
  ];

  const skills = [
    "Instructional Design + eLearning Development",
    "Software Development (React, JavaScript/TypeScript)",
    "Visual Design & UX",
    "Project Management",
    "Storyboarding",
    "Prototyping",
    "Action Mapping"
  ];

  const toolkit = [
    "React + TypeScript",
    "TradingView Integration",
    "WebSocket Systems",
    "Tailwind CSS",
    "AG Grid",
    "Adobe XD + Figma",
    "Git & Version Control"
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
     
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
                Sami
              </h1>
              <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-8">
                Senior Software Engineer, Instructional Designer based in Dubai, UAE.
              </h2>
              
              <div className="space-y-6 text-neutral-700 text-lg leading-relaxed">
                <p className="flex items-start">
                  <span className="mr-2">👋</span>
                  <span>Hi there!</span>
                </p>
                
                <p>
                  I first began my journey in development during my studies at Université Côte d'Azur. 
                  It was there that I was first exposed to the vast world of instructional design and 
                  educational technology, and ever since then, it's been a journey of learning and growing 
                  into the professional I am today.
                </p>
                
                <p>
                  In all that I do, whether it is personal or professionally related, I strive to produce 
                  quality work that is both creative and impactful. Since I consider myself a lifelong learner, 
                  I'm always striving to further develop my skillset and toolkit through certifications and work experience.
                </p>
                
                <p>
                  In my own life outside of work, I enjoy coding innovative solutions, working on trading platforms, 
                  spending time with my family, exploring new technologies, and enjoying the life that I had been given.
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="max-w-md w-full">
                <div className="flex justify-center items-end">
                  <img 
                    src={characterImage} 
                    alt="Character illustration" 
                    className="max-h-full max-w-full object-contain rounded-3xl shadow-lg scale-x-[1] bg-gray-100"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-800 py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
                Education
              </h2>
              <div className="space-y-10">
                {education.map((edu, index) => (
                  <div key={index} className="border-b border-gray-600 pb-8">
                    <p className="text-white text-lg">{edu}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
                Skills
              </h2>
              <div className="space-y-8">
                {skills.map((skill, index) => (
                  <div key={index} className="border-b border-gray-600 pb-6">
                    <p className="text-white text-lg">{skill}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-800 py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
                Toolkit
              </h2>
            </div>
            <div className="space-y-8">
              {toolkit.map((tool, index) => (
                <div key={index} className="border-b border-gray-600 pb-6">
                  <p className="text-white text-lg">{tool}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-10">
            Let's create great learning experiences together.
          </h2>
          <Link to="/contact">
            <button className="bg-blue-600 text-white px-10 py-4 rounded-md font-medium hover:bg-blue-700 transition-colors text-lg">
              Let's chat!
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutMe;
