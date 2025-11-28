import { Link } from 'react-router-dom';
import { useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import tradingDashboard from '../components/media/tradingDashboard.jpg';
import designDocument from '../components/media/design document.pdf';

interface Project {
  id: number;
  title: string;
  description: string;
  gradient: string;
  icon?: string;
  image?: string;
  url?: string;
  storyboardUrl?: string;
  designDocument?: string;
}

const Portfolio: React.FC = () => {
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

  const projects: Project[] = [
    { 
      id: 1,
      title: "Affordable and Clean Energy (SDG 7)",
      description:"An interactive educational module designed for high school students to understand the challenges and solutions of clean energy. Features AI-generated video content, interactive quizzes, drag-and-drop activities, and commitment checklists to help learners recognize barriers and take actionable steps to support SDG 7.",
       gradient: "from-orange-200 via-yellow-200 to-pink-200",
      icon: "🌍",
      url: "https://app.7taps.com/yWd4VCo9AohN",
      storyboardUrl: "https://miro.com/app/board/uXjVLCPeMD0=/",
      designDocument: designDocument
    },
    {
      id: 2,
      title: "Trading Platform Dashboard",
      description: "A comprehensive trading platform with real-time data visualization, TradingView integration, and MT5 account management interfaces built with React and TypeScript.",
      gradient: "from-blue-200 via-indigo-200 to-purple-200",
      image: tradingDashboard,
      url: "http://18.168.60.25:3000/portfolio"
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation darkMode={true} />

      {/* Hero Section - Dark */}
      <section className="bg-neutral-800 py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Welcome to my Portfolio.
          </h1>
          <p className="text-white text-xl">
            Take a look below at what I've worked on so far!
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="space-y-20">
            {projects.map((project, index) => (
              <div key={project.id} className="grid md:grid-cols-2 gap-12 items-center">
                {/* Project Image */}
                <div className={`${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                  <div className={`bg-gradient-to-br ${project.gradient} rounded-lg overflow-hidden`} style={{ aspectRatio: '16/9' }}>
                    <div className="relative w-full h-full flex items-center justify-center shadow-2xl">
                      {project.image ? (
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover rounded-lg shadow-2xl"
                        />
                      ) : (
                        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full text-center">
                          <div className="text-6xl mb-4">{project.icon}</div>
                          <h3 className="text-xl font-bold mb-4 text-gray-900">
                            {project.title.split(' - ')[0]}
                          </h3>
                          <div className="space-y-2">
                            <div className="h-2 bg-gray-200 rounded"></div>
                            <div className="h-2 bg-gray-200 rounded w-3/4 mx-auto"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Project Description */}
                <div className={`${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                  <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-4">
                    {project.title}
                  </h2>
                  <p className="text-neutral-700 text-lg mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    {project.url ? (
                      <a 
                        href={project.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors"
                      >
                        Learn more
                      </a>
                    ) : (
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors">
                        Learn more
                      </button>
                    )}
                    {project.storyboardUrl !== undefined && (
                      project.storyboardUrl ? (
                        <a 
                          href={project.storyboardUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-block bg-purple-600 text-white px-4 py-2 rounded-md font-medium hover:bg-purple-700 transition-colors"
                        >
                          View Storyboard
                        </a>
                      ) : (
                        <button className="bg-purple-600 text-white px-4 py-2 rounded-md font-medium hover:bg-purple-700 transition-colors">
                          View Storyboard
                        </button>
                      )
                    )}
                    {project.designDocument && (
                      <button 
                        onClick={() => openModal(project.designDocument!)}
                        className="inline-block bg-green-600 text-white px-4 py-2 rounded-md font-medium hover:bg-green-700 transition-colors"
                      >
                        View Design Document
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-10">
            Stay tuned for more projects. In the meantime, feel free to connect with me.
          </h2>
          <Link to="/contact">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-md font-medium hover:bg-blue-700 transition-colors text-base">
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

export default Portfolio;
