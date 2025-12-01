import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ProgressBar } from '../components/ProgressBar';
interface ProductRecommendationPageProps {
  data: any;
  onContinue: () => void;
  onBack: () => void;
}
export function ProductRecommendationPage({
  data,
  onContinue,
  onBack
}: ProductRecommendationPageProps) {
  return <div className="min-h-screen bg-cream py-12 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button and Progress Bar */}
        <div className="flex items-center justify-between mb-8">
          <button onClick={onBack} className="text-deep-blue opacity-70 hover:opacity-100 transition-opacity flex items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M12 4L6 10L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
            Back
          </button>

          <div className="flex-1 flex justify-center">
            <ProgressBar currentStep={6} totalSteps={12} />
          </div>

          <div className="w-20"></div>
        </div>

        {/* Header */}
        <motion.div initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }} className="mb-12">
          <h1 className="text-4xl font-bold text-deep-blue mb-4">
            Product recommendation:
          </h1>
          <h2 className="text-3xl font-bold text-accent-blue">Local SEO</h2>
        </motion.div>

        {/* Why We Chose Section */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6,
        delay: 0.2
      }} className="mb-8">
          <Card className="p-8">
            <h3 className="text-2xl font-bold text-deep-blue mb-6">
              Why we chose "Local SEO:"
            </h3>
            <div className="space-y-4">
              {[{
              text: 'Your business serves a specific geographic area'
            }, {
              text: 'Strong potential for Google Map Pack visibility'
            }, {
              text: 'Customers actively search for your services locally'
            }].map((item, index) => <motion.div key={index} initial={{
              opacity: 0,
              x: -20
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 0.4,
              delay: 0.3 + index * 0.1
            }} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent-blue flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
                      <path d="M1 5.5L5 9.5L13 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-base text-deep-blue opacity-80 leading-relaxed">
                    {item.text}
                  </span>
                </motion.div>)}
            </div>
          </Card>
        </motion.div>

        {/* How This Will Affect Section */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6,
        delay: 0.4
      }} className="mb-8">
          <Card className="p-8">
            <h3 className="text-2xl font-bold text-deep-blue mb-6">
              How this will affect your business:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[{
              title: 'Increased Visibility',
              desc: 'Appear at the top of local search results when customers need your services',
              color: '#ffcd63' // Yellow
            }, {
              title: 'More Quality Leads',
              desc: 'Attract customers who are actively searching and ready to buy',
              color: '#0a24e3' // Electric Blue
            }, {
              title: 'Higher Conversion Rates',
              desc: 'Local searchers convert at a higher rate than general traffic',
              color: '#e3664f' // Orange
            }, {
              title: 'Competitive Advantage',
              desc: 'Dominate your local market and outrank competitors',
              color: '#60ccf2' // Cyan
            }].map((item, index) => <motion.div key={item.title} initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: 0.5 + index * 0.1
            }} className="flex flex-col">
                  <div className="flex items-start gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{
                  backgroundColor: item.color,
                  opacity: 0.5
                }}>
                      <div className="w-4 h-4 rounded" style={{
                    backgroundColor: item.color
                  }} />
                    </div>
                    <h4 className="text-lg font-bold text-deep-blue">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-sm text-deep-blue opacity-70 leading-relaxed ml-11">
                    {item.desc}
                  </p>
                </motion.div>)}
            </div>
          </Card>
        </motion.div>

        {/* Continue Button */}
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 0.8
      }} className="flex justify-center">
          <Button onClick={onContinue}>Continue</Button>
        </motion.div>
      </div>
    </div>;
}