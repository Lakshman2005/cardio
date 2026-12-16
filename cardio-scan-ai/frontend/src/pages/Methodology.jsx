import React from 'react';
import { Database, Layers, GitMerge } from 'lucide-react';

const metrics = [
  { label: 'Accuracy',  value: '93.5%' },
  { label: 'Precision', value: '92.8%' },
  { label: 'Recall',    value: '94.2%' },
  { label: 'ROC-AUC',   value: '0.96' },
];

const steps = [
  {
    icon: <Database className="h-6 w-6" style={{ color: '#0284c7' }} />,
    title: '1. Data Preprocessing',
    content:
      'We fuse the Cardiovascular Disease dataset (70k records) with the UCI Heart Disease dataset using Iterative Imputation and SMOTE to handle class imbalance and missing clinical features.',
  },
  {
    icon: <Layers className="h-6 w-6" style={{ color: '#0284c7' }} />,
    title: '2. Base Learners (Level-0)',
    content:
      'Five diverse models analyse the data in parallel: XGBoost, LightGBM, CatBoost, Random Forest, and Extra Trees — each contributing unique decision boundaries.',
  },
  {
    icon: <GitMerge className="h-6 w-6" style={{ color: '#0284c7' }} />,
    title: '3. Dual-Engine Meta-Synthesis',
    content:
      'A Generalist engine (population-level) and a Specialist engine (clinical-domain) are blended with a 30/70 weight split. The Specialist is trained with 300× sample weight on medical-domain records for superior diagnostic sensitivity.',
  },
];

const Methodology = () => (
  <div className="min-h-screen pt-24 pb-12 bg-slate-50 px-4 sm:px-6 lg:px-8">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-slate-900 mb-4 text-center">Technical Methodology</h1>
      <p className="text-center text-slate-500 mb-12 max-w-2xl mx-auto">
        A Dual-Engine Stacking Ensemble that combines population-level and clinical-domain expertise
        to achieve best-in-class cardiovascular risk prediction.
      </p>

      {/* Metrics */}
      <div className="bg-white rounded-2xl shadow-sm p-8 mb-10 border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-6">Performance Results</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((m) => (
            <div key={m.label} className="p-4 bg-slate-50 rounded-xl text-center border border-slate-100">
              <div className="text-2xl font-bold" style={{ color: '#0284c7' }}>{m.value}</div>
              <div className="text-sm text-slate-500 mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-6">
        {steps.map((s) => (
          <div key={s.title} className="flex gap-4 p-6 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="flex-shrink-0 mt-1">
              <div className="p-2 rounded-lg bg-sky-50">{s.icon}</div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{s.title}</h3>
              <p className="text-slate-600 leading-relaxed">{s.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Methodology;
