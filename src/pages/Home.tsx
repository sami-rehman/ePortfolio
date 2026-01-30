import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import rossImage from '../components/media/Ross.jpeg';
import sarahImage from '../components/media/sarah.jpeg';

const Home: React.FC = () => {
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
              in FinTech and EdTech, creating experiences that solve real-world problems.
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
            Featured Project: Instructional Design
          </h2>
          <p className="text-lg text-neutral-600 mb-12 max-w-3xl">
            Below is the story of how I designed this learning experience—the <strong>why</strong>, the <strong>how</strong>, and the deliverables that support the design.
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

              {/* Project: Journey + Deliverables */}
              <div className="p-12 lg:p-16 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                  Affordable and Clean Energy (SDG 7)
                </h3>

                <div className="space-y-6 text-neutral-700 text-lg leading-relaxed mb-8">
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-2">Why</h4>
                    <p>
                      I created this course to give high school learners a clear, actionable path into SDG 7—affordable and clean energy. The goal was to move beyond awareness into recognizing real barriers and concrete steps they can take, so the learning leads to behaviour change, not just information.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-2">How</h4>
                    <p>
                      I used a structured design process: defined audience and objectives, chose a microlearning format (7taps) for focus and completion, and made deliberate pedagogical and visual choices—chunking content, adding low-stakes checks and commitment tasks, and keeping the layout and flow consistent so the storyboard in Miro directly maps to the final experience in 7taps.
                    </p>
                  </div>
                </div>

                <p className="text-neutral-600 text-base font-medium mb-3">Deliverables</p>
                <div className="flex flex-wrap gap-2">
                  <a href="https://app.7taps.com/yWd4VCo9AohN" target="_blank" rel="noopener noreferrer">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors">
                      Final course (7taps)
                    </button>
                  </a>
                  <a href="https://miro.com/app/board/uXjVLCPeMD0=/" target="_blank" rel="noopener noreferrer">
                    <button className="bg-purple-600 text-white px-4 py-2 rounded-md font-medium hover:bg-purple-700 transition-colors">
                      Storyboard (Miro)
                    </button>
                  </a>
                  <button
                    onClick={() => window.open('https://www.canva.com/design/DAG_51o1oTc/s7OL-g_Ui5_8QcXgISMe4A/view', 'designDocument', 'width=1000,height=700,scrollbars=yes,resizable=yes')}
                    className="bg-amber-600 text-white px-4 py-2 rounded-md font-medium hover:bg-amber-700 transition-colors"
                  >
                    Design Document
                  </button>
                </div>
                <p className="text-sm text-neutral-500 mt-3">
                  The Miro storyboard reflects the final 7taps course: same flow, screens, and interactions. It shows the design decisions (pedagogy and visual structure) that were then built in 7taps.
                </p>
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
    </div>
  );
};

export default Home;
