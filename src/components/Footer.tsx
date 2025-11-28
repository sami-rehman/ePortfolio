const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-neutral-600 text-base">
            Based in Dubai, UAE.
          </p>
          
          <a 
            href="https://linkedin.com/in/samiurrehman1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 bg-neutral-900 rounded-md flex items-center justify-center hover:bg-neutral-800 transition-colors"
          >
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>

          <a 
            href="mailto:samijanjua54@gmail.com" 
            className="text-neutral-600 hover:text-neutral-900 transition-colors underline text-base"
          >
            samijanjua54@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
