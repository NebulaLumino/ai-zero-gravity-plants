'use client';

import { useState } from 'react';

const SYSTEM_PROMPT = `You are a space botany researcher and plant physiologist specializing in microgravity and space agriculture. Generate a comprehensive zero-gravity plant growth experiment protocol based on the user's input. Cover:
1. Experiment objectives and hypothesis
2. Plant species selection (Arabidopsis, lettuce, tomatoes, wheat, etc.)
3. Growth chamber specifications (Veggie, Advanced Plant Habitat, BIOCONTAINMENT)
4. Media and nutrient delivery systems (hydroponics, aeroponics, soil)
5. Lighting systems (LED spectra, photoperiod)
6. Microgravity effects on plant development (gravitropism, stomatal function)
7. Environmental parameters (temperature, humidity, CO2, pressure)
8. Sampling and data collection schedule
9. Molecular/biochemical analysis (gene expression, metabolites, antioxidants)
10. Post-flight analysis and conclusions framework
Format as a detailed experimental protocol markdown document.`;

export default function ZeroGravityPlantsPage() {
  const [experiment, setExperiment] = useState('');
  const [plant, setPlant] = useState('arabidopsis');
  const [gravity, setGravity] = useState('microgravity');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!experiment.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate a comprehensive zero-gravity plant growth experiment protocol.\n\nExperiment Description: ${experiment}\nPlant Species: ${plant}\nGravity Environment: ${gravity}\n\nProvide a detailed experimental protocol with all parameters and procedures.`,
          system: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      setOutput(data.output || data.error || 'No output received.');
    } catch {
      setOutput('Error generating protocol. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🌱</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Zero-G Plant Growth Experiment Protocol
            </h1>
          </div>
          <p className="text-gray-400 text-sm">
            AI-powered zero-gravity plant growth experiment protocol generator for ISS, orbital stations, and deep space missions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">
                Experiment Description
              </label>
              <input
                type="text"
                value={experiment}
                onChange={e => setExperiment(e.target.value)}
                placeholder="e.g. Lettuce seed germination in microgravity, tomato fruiting on Mars habitat"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">
                Plant Species
              </label>
              <select
                value={plant}
                onChange={e => setPlant(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
              >
                <option value="arabidopsis">Arabidopsis thaliana (Model Plant)</option>
                <option value="lettuce">Lettuce (Red Romaine / Outredgeous)</option>
                <option value="tomato">Tomato (Micro Tom / Red Robin)</option>
                <option value="wheat">Wheat (Apogee / Dryland)</option>
                <option value="soybean">Soybean</option>
                <option value="chickpea">Chickpea</option>
                <option value="pepper">Pepper (Ecuador Sweet)</option>
                <option value="potato">Potato (Viking)</option>
                <option value="mixed">Mixed Crop (Multiple Species)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">
                Gravity Environment
              </label>
              <select
                value={gravity}
                onChange={e => setGravity(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
              >
                <option value="microgravity">Microgravity (ISS / LEO)</option>
                <option value="lunar-gravity">Lunar Gravity (0.16g)</option>
                <option value="mars-gravity">Mars Gravity (0.38g)</option>
                <option value="partial-g">Partial-g Variable (0.1-0.5g)</option>
                <option value="centrifuge">Artificial Gravity (Centrifuge)</option>
              </select>
            </div>

            <button
              onClick={generate}
              disabled={loading || !experiment.trim()}
              className="w-full bg-green-600 hover:bg-green-500 disabled:bg-green-800 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors"
            >
              {loading ? '⚡ Growing...' : '🌱 Generate Experiment Protocol'}
            </button>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-5 min-h-[500px]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-green-300 uppercase tracking-wider">📄 Protocol Document</span>
                {output && (
                  <button
                    onClick={() => navigator.clipboard.writeText(output)}
                    className="text-xs text-gray-400 hover:text-white transition"
                  >
                    📋 Copy
                  </button>
                )}
              </div>
              {loading && (
                <div className="space-y-3 animate-pulse">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-3 bg-gray-700 rounded w-full" />
                  ))}
                  <div className="h-3 bg-gray-700 rounded w-2/3" />
                </div>
              )}
              {!loading && !output && (
                <p className="text-gray-500 text-sm italic">
                  Enter your experiment description and generate a complete zero-gravity plant growth protocol.
                </p>
              )}
              {!loading && output && (
                <pre className="text-sm text-gray-200 whitespace-pre-wrap font-mono leading-relaxed">
                  {output}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
