import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Book = () => {
  useEffect(() => {
    document.title = 'Book Strategy Call | OriGEN AI';
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 
              className="text-4xl md:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: 'Geist Sans, sans-serif' }}
            >
              Book Your Strategy Call
            </h1>
            <p 
              className="text-lg text-gray-400"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Schedule a free 30-minute consultation to discuss your automation needs
            </p>
          </div>

          {/* Calendly Embed Container */}
          <div 
            className="relative bg-black/95 backdrop-blur-2xl border border-emerald-500/20 rounded-3xl overflow-hidden"
            style={{
              boxShadow: '0 0 40px rgba(0, 255, 150, 0.1)',
            }}
          >
            <iframe
              src="https://calendly.com/farhanshaik44000/30min"
              title="Book Strategy Call"
              className="w-full"
              style={{ height: '700px', border: 'none' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* Back to Home */}
          <div className="text-center mt-8">
            <Link 
              to="/"
              className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Book;
