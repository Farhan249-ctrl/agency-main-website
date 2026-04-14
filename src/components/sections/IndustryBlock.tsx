import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Industry } from '../../data/industries';
import ClinicFlowCard from './industry-cards/ClinicFlowCard';
import RealEstateCard from './industry-cards/RealEstateCard';
import CAFirmCard from './industry-cards/CAFirmCard';

interface IndustryBlockProps {
  industry: Industry;
  index: number;
}

const IndustryBlock = ({ industry, index }: IndustryBlockProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const words = industry.problemStatement.split(" ");

  const renderCard = () => {
    switch (industry.id) {
      case 'healthcare':
        return <ClinicFlowCard />;
      case 'realestate':
        return <RealEstateCard />;
      case 'cafirm':
        return <CAFirmCard />;
      default:
        return null;
    }
  };

  const isLeft = industry.layout === 'left';

  return (
    <div ref={ref} className="relative min-h-[500px] lg:min-h-[600px] py-16 lg:py-24">
      {/* Amber Line Separator */}
      {index > 0 && (
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10B981]/50 to-transparent"
        />
      )}

      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
          isLeft ? '' : 'lg:flex-row-reverse'
        }`}>
          {/* Content Side */}
          <div className={`${isLeft ? 'lg:order-1' : 'lg:order-2'}`}>
            {/* Tag Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-[#10B981]/10 border border-[#10B981]/30 rounded-full px-4 py-2 mb-6"
            >
              {industry.icon === 'medical' && (
                <svg className="w-4 h-4 text-[#10B981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              )}
              {industry.icon === 'building' && (
                <svg className="w-4 h-4 text-[#10B981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              )}
              {industry.icon === 'document' && (
                <svg className="w-4 h-4 text-[#10B981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              )}
              <span className="text-[10px] font-mono text-[#10B981] uppercase tracking-wider">
                {industry.tag}
              </span>
            </motion.div>

            {/* Problem Statement - Word by Word Animation */}
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl lg:text-4xl font-bold text-white mb-6 leading-tight"
            >
              {words.map((word, i) => (
                <motion.span
                  key={`${word}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                  className="inline-block mr-2"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h3>

            {/* Scenario Text */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-gray-400 mb-8 leading-relaxed"
            >
              {industry.scenarioText}
            </motion.p>

            {/* Solution Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="relative"
            >
              {/* Pulsing Ring */}
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -inset-1 bg-[#10B981]/20 rounded-lg blur-sm"
              />
              <div className="relative bg-[#050505] border border-[rgba(16, 185, 129, 0.15)] rounded-lg p-6 backdrop-blur-xl">
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-2 h-2 rounded-full bg-[#10B981]"
                  />
                  <span className="text-[10px] font-mono text-[#10B981] uppercase tracking-wider">
                    {industry.solutionBadge}
                  </span>
                </div>
                <p className="text-white leading-relaxed">
                  {industry.solutionText}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Visual Mockup Side */}
          <div className={`${isLeft ? 'lg:order-2' : 'lg:order-1'}`}>
            <motion.div
              initial={{ opacity: 0, x: isLeft ? 60 : -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            >
              {renderCard()}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustryBlock;
