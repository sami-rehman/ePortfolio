import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import tradingDashboard from '../components/media/tradingDashboard.jpg';

interface Project {
  id: number;
  title: string;
  description: string;
  gradient: string;
  icon?: string;
  image?: string;
  url?: string;
  storyboardUrl?: string;
  designDocumentUrl?: string;
  /** Optional ID narrative: why + how + note linking storyboard to final course */
  idNarrative?: { why: string; how: string; miroNote: string };
}

const Portfolio: React.FC = () => {
  const projects: Project[] = [
    { 
      id: 1,
      title: "Affordable and Clean Energy (SDG 7)",
      description:"An interactive educational module designed for high school students to understand the challenges and solutions of clean energy. Features AI-generated video content, interactive quizzes, drag-and-drop activities, and commitment checklists to help learners recognize barriers and take actionable steps to support SDG 7.",
      gradient: "from-orange-200 via-yellow-200 to-pink-200",
      icon: "🌍",
      url: "https://app.7taps.com/yWd4VCo9AohN",
      storyboardUrl: "https://miro.com/app/board/uXjVLCPeMD0=/",
      designDocumentUrl: "https://www.canva.com/design/DAG_51o1oTc/s7OL-g_Ui5_8QcXgISMe4A/view",
      idNarrative: {
        why: "I created this course to give high school learners a clear, actionable path into SDG 7—affordable and clean energy. The goal was to move beyond awareness into recognizing real barriers and concrete steps they can take, so the learning leads to behaviour change, not just information.",
        how: "I used a structured design process: defined audience and objectives, chose a microlearning format (7taps) for focus and completion, and made deliberate pedagogical and visual choices—chunking content, adding low-stakes checks and commitment tasks, and keeping the layout and flow consistent so the storyboard in Miro directly maps to the final experience in 7taps.",
        miroNote: "The Miro storyboard reflects the final 7taps course: same flow, screens, and interactions. It shows the design decisions (pedagogy and visual structure) that were then built in 7taps."
      }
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
                  {project.idNarrative ? (
                    <>
                      <p className="text-neutral-700 text-lg mb-6 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="space-y-4 text-neutral-700 text-lg leading-relaxed mb-6">
                        <div>
                          <h4 className="font-semibold text-neutral-900 mb-1">Why</h4>
                          <p>{project.idNarrative.why}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-neutral-900 mb-1">How</h4>
                          <p>{project.idNarrative.how}</p>
                        </div>
                      </div>
                      <p className="text-neutral-600 text-base font-medium mb-3">Deliverables</p>
                    </>
                  ) : (
                    <p className="text-neutral-700 text-lg mb-4 leading-relaxed">
                      {project.description}
                    </p>
                  )}
                  {!project.idNarrative && <div className="mb-4" />}
                  <div className="flex flex-wrap gap-4">
                    {project.url ? (
                      <a 
                        href={project.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors"
                      >
                        {project.idNarrative ? "Final course (7taps)" : "Learn more"}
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
                          Storyboard (Miro)
                        </a>
                      ) : (
                        <button className="bg-purple-600 text-white px-4 py-2 rounded-md font-medium hover:bg-purple-700 transition-colors">
                          Storyboard (Miro)
                        </button>
                      )
                    )}
                    {project.designDocumentUrl && (
                      <button
                        onClick={() => window.open(project.designDocumentUrl!, 'designDocument', 'width=1000,height=700,scrollbars=yes,resizable=yes')}
                        className="inline-block bg-amber-600 text-white px-4 py-2 rounded-md font-medium hover:bg-amber-700 transition-colors"
                      >
                        Design Document
                      </button>
                    )}
                  </div>
                  {project.idNarrative && (
                    <p className="text-sm text-neutral-500 mt-3">
                      {project.idNarrative.miroNote}
                    </p>
                  )}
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
    </div>
  );
};

export default Portfolio;
