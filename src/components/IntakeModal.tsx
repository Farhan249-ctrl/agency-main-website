import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface IntakeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const IntakeModal = ({ isOpen, onClose }: IntakeModalProps) => {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setIsSuccess(true);
        setIsSubmitting(false);
        
        // Reset after 3 seconds
        setTimeout(() => {
          setIsSuccess(false);
          setUploadProgress(0);
          onClose();
        }, 3000);
      }
    }, 100);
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
                className="text-[10px] font-mono text-[#10B981] uppercase tracking-[0.3em] mb-4"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                [ INITIATE MISSION BRIEF ]
              </div>

              {/* Title */}
              <div 
                className="text-[24px] font-bold text-white mb-6"
                style={{ fontFamily: 'Geist Sans, sans-serif' }}
              >
                Ready for Deployment?
              </div>

              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="flex flex-col space-y-3 overflow-y-auto pr-2 flex-1" style={{
                  scrollbarWidth: 'thin',
                  scrollbarColor: '#10B981 #0a0a0a'
                }}>
                  {/* Organization Name */}
                  <div>
                    <label 
                      className="text-[12px] text-white/60 mb-2 block"
                      style={{ fontFamily: 'Geist Sans, sans-serif' }}
                    >
                      Organization Name
                    </label>
                    <input
                      type="text"
                      name="organizationName"
                      value={formData.organizationName}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all"
                      style={{ fontFamily: 'Geist Sans, sans-serif' }}
                      placeholder="Enter your organization name"
                    />
                  </div>

                  {/* Industry Vertical */}
                  <div>
                    <label 
                      className="text-[12px] text-white/60 mb-2 block"
                      style={{ fontFamily: 'Geist Sans, sans-serif' }}
                    >
                      Industry Vertical
                    </label>
                    <select
                      name="industryVertical"
                      value={formData.industryVertical}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all"
                      style={{ fontFamily: 'Geist Sans, sans-serif' }}
                    >
                      <option value="">Select industry</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Real Estate">Real Estate</option>
                      <option value="Finance">Finance</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Estimated Monthly Leak */}
                  <div>
                    <label 
                      className="text-[12px] text-white/60 mb-2 block"
                      style={{ fontFamily: 'Geist Sans, sans-serif' }}
                    >
                      Estimated Monthly Leak
                    </label>
                    <select
                      name="estimatedMonthlyLeak"
                      value={formData.estimatedMonthlyLeak}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all"
                      style={{ fontFamily: 'Geist Sans, sans-serif' }}
                    >
                      <option value="">Select range</option>
                      <option value="<₹1L">Less than ₹1 Lakh</option>
                      <option value="₹1L-₹5L">₹1 Lakh - ₹5 Lakh</option>
                      <option value="₹5L+">More than ₹5 Lakh</option>
                    </select>
                  </div>

                  {/* Primary Bottleneck */}
                  <div>
                    <label 
                      className="text-[12px] text-white/60 mb-2 block"
                      style={{ fontFamily: 'Geist Sans, sans-serif' }}
                    >
                      Primary Bottleneck
                    </label>
                    <textarea
                      name="primaryBottleneck"
                      value={formData.primaryBottleneck}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all resize-none"
                      style={{ fontFamily: 'Geist Sans, sans-serif' }}
                      placeholder="What process is currently failing?"
                    />
                  </div>

                  {/* Direct Comm Channel */}
                  <div>
                    <label 
                      className="text-[12px] text-white/60 mb-2 block"
                      style={{ fontFamily: 'Geist Sans, sans-serif' }}
                    >
                      Direct Communication Channel
                    </label>
                    <input
                      type="text"
                      name="directCommChannel"
                      value={formData.directCommChannel}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all"
                      style={{ fontFamily: 'Geist Sans, sans-serif' }}
                      placeholder="WhatsApp number or Email address"
                    />
                  </div>

                  {/* Execute Button */}
                  <div className="sticky bottom-0 bg-black/95 pt-4 mt-4">
                    {!isSubmitting ? (
                      <button
                        type="submit"
                        className="w-full bg-emerald-500 text-black font-bold py-4 rounded-lg hover:bg-emerald-400 transition-all"
                        style={{ fontFamily: 'Geist Sans, sans-serif' }}
                      >
                        EXECUTE DEPLOYMENT REQUEST
                      </button>
                    ) : (
                      <div className="w-full bg-black/60 border border-emerald-500/30 rounded-lg py-4">
                        <div className="flex items-center justify-between px-4">
                          <span 
                            className="text-[10px] font-mono text-emerald-400"
                            style={{ fontFamily: 'JetBrains Mono, monospace' }}
                          >
                            UPLOADING BRIEF...
                          </span>
                          <span 
                            className="text-[10px] font-mono text-emerald-400"
                            style={{ fontFamily: 'JetBrains Mono, monospace' }}
                          >
                            {uploadProgress}%
                          </span>
                        </div>
                        <div className="w-full bg-black/60 h-1 mt-2 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-emerald-500"
                            initial={{ width: '0%' }}
                            animate={{ width: `${uploadProgress}%` }}
                            transition={{ duration: 0.1 }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </form>
              ) : (
                /* Success Message */
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-8"
                >
                  <div 
                    className="text-[20px] font-bold text-emerald-400 mb-4"
                    style={{ fontFamily: 'Geist Sans, sans-serif' }}
                  >
                    ✓ BRIEF RECEIVED
                  </div>
                  <div 
                    className="text-[14px] text-white/80"
                    style={{ fontFamily: 'Geist Sans, sans-serif' }}
                  >
                    An architect will contact you within 24 hours.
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
