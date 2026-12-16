import React, { useState } from 'react';
import { Activity, AlertCircle, CheckCircle, Zap, Lightbulb, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FIELDS = [
  { label: 'Age (years)', name: 'age_years', type: 'number', placeholder: 'e.g. 55', convert: (v) => Math.round(v * 365.25) },
  { label: 'Sex', name: 'gender', type: 'select', options: [{ value: '2', label: 'Male' }, { value: '1', label: 'Female' }] },
  { label: 'Height (cm)', name: 'height', type: 'number', placeholder: 'e.g. 170' },
  { label: 'Weight (kg)', name: 'weight', type: 'number', placeholder: 'e.g. 75' },
  { label: 'Systolic Blood Pressure', name: 'ap_hi', type: 'number', placeholder: 'e.g. 120' },
  { label: 'Diastolic Blood Pressure', name: 'ap_lo', type: 'number', placeholder: 'e.g. 80' },
  { label: 'Cholesterol', name: 'cholesterol', type: 'select', options: [{ value: '1', label: 'Normal' }, { value: '2', label: 'Above Normal' }, { value: '3', label: 'Well Above Normal' }] },
  { label: 'Glucose', name: 'gluc', type: 'select', options: [{ value: '1', label: 'Normal' }, { value: '2', label: 'Above Normal' }, { value: '3', label: 'Well Above Normal' }] },
  { label: 'Smoker', name: 'smoke', type: 'select', options: [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }] },
  { label: 'Alcohol Intake', name: 'alco', type: 'select', options: [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }] },
  { label: 'Physically Active', name: 'active', type: 'select', options: [{ value: '1', label: 'Yes' }, { value: '0', label: 'No' }] },
];

const defaults = {
  age_years: '45', gender: '2', height: '170', weight: '75',
  ap_hi: '120', ap_lo: '80', cholesterol: '1', gluc: '1',
  smoke: '0', alco: '0', active: '1',
};

const Predict = () => {
  const [form, setForm] = useState(defaults);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = {
        age:         Math.round(parseFloat(form.age_years) * 365.25),
        gender:      parseInt(form.gender),
        height:      parseFloat(form.height),
        weight:      parseFloat(form.weight),
        ap_hi:       parseFloat(form.ap_hi),
        ap_lo:       parseFloat(form.ap_lo),
        cholesterol: parseInt(form.cholesterol),
        gluc:        parseInt(form.gluc),
        smoke:       parseInt(form.smoke),
        alco:        parseInt(form.alco),
        active:      parseInt(form.active),
      };

      const res = await fetch('http://localhost:8088/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error((await res.json()).detail || 'Prediction failed');
      setResult(await res.json());
    } catch (err) {
      setError(err.message || 'Could not connect to the analysis server. Ensure the backend is running on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900">Heart Disease Risk Assessment</h1>
          <p className="mt-3 text-slate-600">Enter your clinical data below for an AI-powered cardiovascular risk analysis.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {FIELDS.map((f) =>
                f.type === 'select' ? (
                  <div key={f.name}>
                    <label className="block text-sm font-medium text-slate-700 mb-1">{f.label}</label>
                    <select
                      name={f.name}
                      value={form[f.name]}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-white outline-none focus:ring-2"
                      style={{ '--tw-ring-color': '#0284c7' }}
                    >
                      {f.options.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div key={f.name}>
                    <label className="block text-sm font-medium text-slate-700 mb-1">{f.label}</label>
                    <input
                      type="number"
                      name={f.name}
                      value={form[f.name]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none"
                    />
                  </div>
                )
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-2 py-4 rounded-lg text-white text-lg font-semibold transition-opacity disabled:opacity-60"
              style={{ backgroundColor: '#0284c7' }}
              onMouseEnter={e => !loading && (e.currentTarget.style.backgroundColor = '#0369a1')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#0284c7')}
            >
              {loading ? <><Activity className="animate-spin h-5 w-5" /> Analyzing...</> : 'Analyze Risk'}
            </button>
          </form>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mt-8 rounded-2xl shadow-xl overflow-hidden border ${result.prediction === 1 ? 'border-red-200' : 'border-green-200'}`}
            >
              <div className={`p-6 ${result.prediction === 1 ? 'bg-red-50' : 'bg-green-50'}`}>
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-full ${result.prediction === 1 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                    {result.prediction === 1 ? <AlertCircle className="h-8 w-8" /> : <CheckCircle className="h-8 w-8" />}
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold ${result.prediction === 1 ? 'text-red-800' : 'text-green-800'}`}>
                      {result.risk_level} Risk Detected
                    </h3>
                    <p className={`mt-1 text-sm ${result.prediction === 1 ? 'text-red-600' : 'text-green-600'}`}>
                      {result.message}
                    </p>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm font-medium text-slate-600 mb-1">
                        <span>Risk Probability</span>
                        <span className="font-bold">{result.probability}%</span>
                      </div>
                      <div className="w-full bg-white rounded-full h-3 border border-slate-200 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${result.probability}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className={`h-full rounded-full ${result.prediction === 1 ? 'bg-red-500' : 'bg-green-500'}`}
                        />
                      </div>
                    </div>
                    {result.explainability && result.explainability.top_drivers.length > 0 && (
                      <div className="mt-6">
                        <div className="flex items-center gap-2 mb-3 text-slate-800 font-semibold">
                          <Zap className="h-4 w-4 text-amber-500" />
                          <h4>Key Risk Drivers</h4>
                        </div>
                        <div className="space-y-3">
                          {result.explainability.top_drivers.map((driver, i) => (
                            <div key={i} className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                              <div className="flex items-center gap-3">
                                <div className={`h-2 w-2 rounded-full ${driver.severity === 'High' ? 'bg-red-500' : 'bg-amber-500'}`} />
                                <span className="text-sm font-medium text-slate-700">{driver.name}</span>
                              </div>
                              <span className="text-xs font-bold px-2 py-1 bg-slate-50 text-slate-600 rounded-md border border-slate-100">
                                {driver.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {result.ai_feedback && (
                      <div className="mt-6 p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-white/50 shadow-inner">
                        <div className="flex items-center gap-2 mb-2 text-slate-800 font-semibold">
                          <Lightbulb className="h-4 w-4 text-blue-500" />
                          <h4>AI Health Insights</h4>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed mb-3 italic">
                          "{result.ai_feedback.summary}"
                        </p>
                        <div className="space-y-2">
                          {result.ai_feedback.recommendations.map((rec, i) => (
                            <div key={i} className="flex items-start gap-2 text-sm text-slate-700">
                              <TrendingUp className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>{rec}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {result.engines && result.mode !== 'heuristic_fallback' && (
                      <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                        <div className="bg-white rounded-lg p-3 border border-slate-100">
                          <div className="text-slate-500">Diagnostic Confidence</div>
                          <div className="font-bold text-slate-800">{result.engines.diagnostic_confidence}%</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-slate-100">
                          <div className="text-slate-500">Population Consensus</div>
                          <div className="font-bold text-slate-800">{result.engines.population_consensus}%</div>
                        </div>
                      </div>
                    )}
                    <p className="mt-3 text-xs text-slate-400">⚕️ This tool is for informational purposes only. Always consult a qualified physician.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center gap-2 text-sm"
            >
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              {error}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Predict;
