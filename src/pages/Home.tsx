import { Link } from 'react-router-dom';
import { useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import rossImage from '../components/media/Ross.jpeg';
import sarahImage from '../components/media/sarah.jpeg';
import designDocument from '../components/media/design document.pdf';

const Home: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

  const openModal = (pdfUrl: string) => {
    setSelectedPdf(pdfUrl);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPdf(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation darkMode={true} />

      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center pt-20 bg-neutral-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 w-full">
          <div className="max-w-5xl">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Hi, I'm Sami.
            </h1>
            <p className="text-xl md:text-2xl text-white mb-12 leading-relaxed">
              I design and develop{' '}
              <span className="text-orange-400 font-semibold">innovative solutions</span>{' '}
              that bridge FinTech and EdTech, creating experiences that solve real-world problems.
            </p>
            <Link to="/about">
              <button className="bg-white text-neutral-900 px-8 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors text-base">
                About Me
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Project Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
            Featured Project
          </h2>
          <p className="text-lg text-neutral-600 mb-16 max-w-3xl">
            Curious to see what I've worked on recently? Take a look at my featured project below.
          </p>

          <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-sm">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Project Image */}
              <div className="bg-gradient-to-br from-purple-200 via-blue-200 to-pink-200 min-h-[500px] flex items-center justify-center p-12">
                <div className="relative w-full max-w-md">
                  <div className="bg-gray-800 rounded-t-xl p-2 shadow-2xl">
                    <div className="bg-white rounded-lg p-8 aspect-video flex items-center justify-center">
                      <div className="text-center">
                        <h3 className="text-xl font-bold mb-4 text-gray-900">Affordable and Clean Energy (SDG 7)</h3>
                        <div className="space-y-2 mb-6">
                          <div className="h-2 bg-gray-200 rounded mx-auto w-3/4"></div>
                          <div className="h-2 bg-gray-200 rounded mx-auto w-1/2"></div>
                        </div>
                        <button className="bg-green-500 text-white px-6 py-2 rounded-full text-sm font-medium">
                          <a href="https://app.7taps.com/yWd4VCo9AohN" target="_blank" rel="noopener noreferrer">
                            Start
                          </a>
                          </button>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-700 h-1 rounded-b-xl"></div>
                </div>
              </div>

              {/* Project Description */}
              <div className="p-12 lg:p-16 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                Affordable and Clean Energy (SDG 7)
                </h3>
                <p className="text-lg text-neutral-700 mb-8 leading-relaxed">
                An interactive educational module designed for high school students to understand the challenges and solutions of clean energy.
                </p>
                <div className="flex flex-wrap gap-2">
                  <a href="https://app.7taps.com/yWd4VCo9AohN" target="_blank" rel="noopener noreferrer">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors">
                      Learn more
                    </button>
                  </a>
                  <a href="https://miro.com/app/board/uXjVLCPeMD0=/" target="_blank" rel="noopener noreferrer">
                    <button className="bg-purple-600 text-white px-4 py-2 rounded-md font-medium hover:bg-purple-700 transition-colors">
                      Storyboard
                    </button>
                  </a>
                  <button 
                    onClick={() => openModal(designDocument)}
                    className="bg-green-600 text-white px-4 py-2 rounded-md font-medium hover:bg-green-700 transition-colors"
                  >
                    View Design Document
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-16">
            Testimonials
          </h2>

          <div className="border-t border-gray-300 pt-16">
            <div className="space-y-24">
              {/* Testimonial 1 */}
              <div className="flex flex-col md:flex-row gap-10 items-start">
                <div className="flex-shrink-0">
                  <img 
                    src={rossImage} 
                    alt="Elias Rostane" 
                    className="w-40 h-40 rounded-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2">
                  Elias Rostane
                  </h3>
                  <p className="text-lg text-neutral-900 font-medium mb-6">
                    Senior Product Manager | River Prime Ltd
                  </p>
                  <p className="text-lg text-neutral-700 leading-relaxed">
                    Working with Sami on our trading platform has been exceptional. His expertise in React, TypeScript, and real-time data visualization brought our TradingView integrations to life. He consistently delivers high-quality code while understanding the complex requirements of financial technology.
                  </p>
                </div>
              </div>
             
              {/* Testimonial 3 */}
              <div className="flex flex-col md:flex-row gap-10 items-start">
                <div className="flex-shrink-0">
                  <img 
                    src={sarahImage} 
                    alt="Sarah Chen" 
                    className="w-40 h-40 rounded-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2">
                
                  Sarah Chen
                  </h3>
                  <p className="text-lg text-neutral-900 font-medium mb-6">
                    Lead Developer | TechCorp
                  </p>
                  <p className="text-lg text-neutral-700 leading-relaxed">
                    Sami is an exceptional developer who brings both technical skill and creative thinking to every project. His ability to architect scalable solutions while maintaining clean, maintainable code is impressive. He's a valuable asset to any development team.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="bg-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-10">
            Looking to hire an Instructional Designer + Software Engineer?
          </h2>
          <Link to="/contact">
            <button className="bg-blue-600 text-white px-10 py-4 rounded-md font-medium hover:bg-blue-700 transition-colors text-lg">
              Let's chat!
            </button>
          </Link>
        </div>
      </section>

      <Footer />

      {/* PDF Modal */}
      {isModalOpen && selectedPdf && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-lg max-w-7xl w-full max-h-screen flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-xl font-bold text-neutral-900">Design Document</h3>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
              >
                ×
              </button>
            </div>
            
            {/* PDF Viewer */}
            <div className="flex-1 overflow-hidden">
              <iframe
                src={selectedPdf}
                className="w-full h-full min-h-[700px]"
                title="Design Document"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
