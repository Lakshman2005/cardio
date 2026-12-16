import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ShieldCheck, Zap, ArrowRight, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-sky-50 to-white py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-sky-100 text-sky-700 text-sm font-semibold mb-6">
                Advanced AI Diagnostics
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
                Predict Heart Health with{' '}
                <span style={{ color: '#0284c7' }}>Precision AI</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Empowering early detection of cardiovascular diseases using our
                state-of-the-art Stacking Ensemble Machine Learning model. Fast,
                accurate, and non-invasive.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/predict"
                  className="inline-flex justify-center items-center px-8 py-3 text-white font-semibold rounded-lg shadow-lg transition-transform hover:-translate-y-1"
                  style={{ backgroundColor: '#0284c7' }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#0369a1')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#0284c7')}
                >
                  Start Assessment
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex justify-center items-center px-8 py-3 bg-white text-slate-700 border border-slate-200 font-semibold rounded-lg hover:bg-slate-50 transition-colors shadow-sm"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block pointer-events-none">
          <div className="absolute right-10 top-20 w-72 h-72 bg-sky-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />
          <div className="absolute right-40 bottom-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-white border-y border-slate-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { value: '93.5%', label: 'Accuracy' },
              { value: '94.2%', label: 'Recall' },
              { value: '0.96',  label: 'ROC-AUC' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold" style={{ color: '#0284c7' }}>{s.value}</div>
                <div className="text-sm text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose CardioScan AI?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our platform combines multiple advanced algorithms to provide the most
              reliable cardiovascular risk assessment available.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Brain className="h-8 w-8" style={{ color: '#0284c7' }} />}
              title="Ensemble Learning"
              description="XGBoost, Random Forest, and SVM stacked in a dual-engine architecture for 93.5% accuracy."
            />
            <FeatureCard
              icon={<Zap className="h-8 w-8" style={{ color: '#0284c7' }} />}
              title="Instant Results"
              description="Get real-time analysis of your health metrics without waiting for lab reports."
            />
            <FeatureCard
              icon={<ShieldCheck className="h-8 w-8" style={{ color: '#0284c7' }} />}
              title="Privacy Focused"
              description="Your health data is processed securely and never stored without your explicit consent."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-slate-100"
  >
    <div className="w-14 h-14 bg-sky-50 rounded-xl flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </motion.div>
);

export default Home;
