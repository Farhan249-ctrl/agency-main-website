import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface IntakeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const IntakeModal = ({ isOpen, onClose }: IntakeModalProps) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    organizationName: '',
    industryVertical: '',
    estimatedMonthlyLeak: '',
    primaryBottleneck: '',
    directCommChannel: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Scroll lock when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Track form submission event
      console.log('[TRACKING] Form submission started', {
        company: formData.organizationName,
        industry: formData.industryVertical,
        volume: formData.estimatedMonthlyLeak,
        timestamp: new Date().toISOString()
      });

      // Send data to backend endpoint
      const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const backendEndpoint = `${BASE_URL}/api/audit-request`;
      
      console.log('[DEBUG] Using API endpoint:', backendEndpoint);
      console.log('[DEBUG] VITE_API_URL:', import.meta.env.VITE_API_URL);
      
      const response = await fetch(backendEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          company_name: formData.organizationName,
          industry_vertical: formData.industryVertical,
          monthly_volume: formData.estimatedMonthlyLeak,
          primary_bottleneck: formData.primaryBottleneck,
          communication_channel: formData.directCommChannel,
          submitted_at: new Date().toISOString(),
          source: 'strategy_audit_modal'
        })
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || 'Submission failed');
      }

      // Track successful submission
      console.log('[TRACKING] Form submitted successfully');

      // Simulate progress for UX
      let progress = 0;
      const interval = setInterval(() => {
        progress += 20;
        setUploadProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          setIsSuccess(true);
          setIsSubmitting(false);
          
          // Show success message briefly, then redirect to booking page
          setTimeout(() => {
            // Track Calendly redirect
            console.log('[TRACKING] Redirecting to booking page');
            
            // Navigate to booking page
            navigate('/book');
          }, 2000);
        }
      }, 100);

    } catch (error) {
      console.error('[TRACKING] Form submission failed', error);
      setIsSubmitting(false);
      setError('Technical hiccup. Please try again or contact us directly.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 w-screen h-[100vh] bg-black/80 backdrop-blur-md z-[9999]"
            style={{ pointerEvents: 'auto' }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
            style={{ pointerEvents: 'none' }}
          >
            <div 
              className="bg-black/95 backdrop-blur-2xl border border-emerald-500/20 rounded-3xl p-8 max-h-[85vh] w-[95%] max-w-[480px] overflow-hidden relative flex flex-col"
              style={{ 
                pointerEvents: 'auto'
              }}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              {/* Header */}
              <div 
                className="text-[10px] font-mono text-[#00FF96] uppercase tracking-[0.3em] mb-4"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                [ STRATEGY AUDIT ]
              </div>

              {/* Title */}
              <div 
                className="text-[24px] font-bold text-white mb-6"
                style={{ fontFamily: 'Geist Sans, sans-serif' }}
              >
                Scale your operations with OriGen AI
              </div>

              {!isSuccess && !error ? (
                <form onSubmit={handleSubmit} className="flex flex-col overflow-y-auto pr-1 flex-1" style={{
                  scrollbarWidth: 'thin',
                  scrollbarColor: '#00FF96 #0a0a0a'
                }}>
                  {/* Company Name */}
                  <div className="mb-5">
                    <label 
                      className="text-[11px] text-white mb-2 block"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="organizationName"
                      value={formData.organizationName}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#121212] border border-[#333] rounded-lg px-5 py-4 text-white focus:outline-none focus:border-[#00FF96] focus:shadow-[0_0_15px_rgba(0,255,150,0.4)] transition-all"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      placeholder="Enter your company name"
                    />
                  </div>

                  {/* Your Industry */}
                  <div className="mb-5">
                    <label 
                      className="text-[11px] text-white mb-2 block"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Your Industry
                    </label>
                    <select
                      name="industryVertical"
                      value={formData.industryVertical}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#121212] border border-[#333] rounded-lg px-5 py-4 text-white focus:outline-none focus:border-[#00FF96] focus:shadow-[0_0_15px_rgba(0,255,150,0.4)] transition-all"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <option value="">Select industry</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Real Estate">Real Estate</option>
                      <option value="Finance">Finance</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Current Monthly Volume */}
                  <div className="mb-5">
                    <label 
                      className="text-[11px] text-white mb-2 block"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Current Monthly Volume (Leads/Calls)
                    </label>
                    <select
                      name="estimatedMonthlyLeak"
                      value={formData.estimatedMonthlyLeak}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#121212] border border-[#333] rounded-lg px-5 py-4 text-white focus:outline-none focus:border-[#00FF96] focus:shadow-[0_0_15px_rgba(0,255,150,0.4)] transition-all"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <option value="">Select range</option>
                      <option value="<₹1L">Less than ₹1 Lakh</option>
                      <option value="₹1L-₹5L">₹1 Lakh - ₹5 Lakh</option>
                      <option value="₹5L+">More than ₹5 Lakh</option>
                    </select>
                  </div>

                  {/* Biggest Challenge */}
                  <div className="mb-5">
                    <label 
                      className="text-[11px] text-white mb-2 block"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      What is your biggest challenge right now?
                    </label>
                    <textarea
                      name="primaryBottleneck"
                      value={formData.primaryBottleneck}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full bg-[#121212] border border-[#333] rounded-lg px-5 py-4 text-white focus:outline-none focus:border-[#00FF96] focus:shadow-[0_0_15px_rgba(0,255,150,0.4)] transition-all resize-none"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      placeholder="Describe your main challenge"
                    />
                  </div>

                  {/* Direct Comm Channel */}
                  <div className="mb-5">
                    <label 
                      className="text-[11px] text-white mb-2 block"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Direct Communication Channel
                    </label>
                    <input
                      type="text"
                      name="directCommChannel"
                      value={formData.directCommChannel}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#121212] border border-[#333] rounded-lg px-5 py-4 text-white focus:outline-none focus:border-[#00FF96] focus:shadow-[0_0_15px_rgba(0,255,150,0.4)] transition-all"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      placeholder="WhatsApp number or Email address"
                    />
                  </div>

                  {/* Execute Button */}
                  <div className="sticky bottom-0 bg-black/95 pt-4 mt-4">
                    {!isSubmitting ? (
                      <motion.button
                        type="submit"
                        className="w-full bg-[#00FF96] text-black font-bold py-4 rounded-lg hover:bg-[#00CC7A] transition-all"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Book My Free Audit →
                      </motion.button>
                    ) : (
                      <div className="w-full bg-black/60 border border-[#00FF96]/30 rounded-lg py-4">
                        <div className="flex items-center justify-between px-4">
                          <span 
                            className="text-[10px] font-mono text-[#00FF96]"
                            style={{ fontFamily: 'JetBrains Mono, monospace' }}
                          >
                            Processing...
                          </span>
                          <span 
                            className="text-[10px] font-mono text-[#00FF96]"
                            style={{ fontFamily: 'JetBrains Mono, monospace' }}
                          >
                            {uploadProgress}%
                          </span>
                        </div>
                        <div className="w-full bg-black/60 h-1 mt-2 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-[#00FF96]"
                            initial={{ width: '0%' }}
                            animate={{ width: `${uploadProgress}%` }}
                            transition={{ duration: 0.1 }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </form>
              ) : error ? (
                /* Error Message */
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-8"
                >
                  <div 
                    className="text-[20px] font-bold text-red-400 mb-4"
                    style={{ fontFamily: 'Geist Sans, sans-serif' }}
                  >
                    ⚠️ Error
                  </div>
                  <div 
                    className="text-[14px] text-white/80 mb-6"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {error}
                  </div>
                  <button
                    onClick={() => {
                      setError(null);
                      setIsSubmitting(false);
                    }}
                    className="bg-[#00FF96] text-black font-bold py-3 px-6 rounded-lg hover:bg-[#00CC7A] transition-all"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Try Again
                  </button>
                </motion.div>
              ) : (
                /* Success Message */
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-8"
                >
                  <div 
                    className="text-[20px] font-bold text-[#00FF96] mb-4"
                    style={{ fontFamily: 'Geist Sans, sans-serif' }}
                  >
                    ✓ BRIEF RECEIVED
                  </div>
                  <div 
                    className="text-[14px] text-white/80 mb-2"
                    style={{ fontFamily: 'Geist Sans, sans-serif' }}
                  >
                    Redirecting to Calendly...
                  </div>
                  <div 
                    className="text-[12px] text-gray-500"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Please complete your booking in the new tab
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default IntakeModal;
