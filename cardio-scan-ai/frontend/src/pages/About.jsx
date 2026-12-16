import React from 'react';
import { Users, Target, Heart } from 'lucide-react';

const About = () => (
  <div className="min-h-screen pt-24 pb-12 bg-white px-4 sm:px-6 lg:px-8">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-slate-900 mb-4 text-center">About CardioScan AI</h1>
      <p className="text-xl text-slate-500 mb-12 text-center max-w-2xl mx-auto">
        Our mission is to democratize access to advanced cardiac diagnostics through the power of AI.
      </p>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Target className="h-6 w-6" style={{ color: '#0284c7' }} />
            <h2 className="text-2xl font-bold text-slate-800">The Problem</h2>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Cardiovascular diseases are the leading cause of death globally, taking an estimated
            17.9 million lives each year. Early detection is often expensive, invasive, and
            inaccessible to many.
          </p>
        </div>
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Heart className="h-6 w-6 fill-current text-red-500" />
            <h2 className="text-2xl font-bold text-slate-800">Our Solution</h2>
          </div>
          <p className="text-slate-600 leading-relaxed">
            CardioScan AI leverages a Dual-Engine Stacking Ensemble model trained on 70,000+ patient
            records. By analyzing simple clinical data, we empower users to take preventive action early.
          </p>
        </div>
      </div>

      <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
        <div className="flex items-center gap-3 mb-6">
          <Users className="h-6 w-6" style={{ color: '#0284c7' }} />
          <h2 className="text-2xl font-bold text-slate-800">Target Audience</h2>
        </div>
        <ul className="space-y-4">
          {[
            { who: 'Patients', what: 'For preliminary self-assessment and health monitoring.' },
            { who: 'Healthcare Providers', what: 'A decision support tool to triage high-risk patients.' },
            { who: 'Researchers', what: 'A baseline for comparing ML techniques in cardiology.' },
          ].map((item) => (
            <li key={item.who} className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#0284c7' }} />
              <span className="text-slate-600"><strong className="text-slate-800">{item.who}:</strong> {item.what}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

export default About;
