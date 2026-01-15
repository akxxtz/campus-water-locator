'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { WaterGuyAnimation } from './water-guy-animation';
import { Button } from './ui/button';
import { Droplets } from 'lucide-react';

const waterFacts = [
  "Water makes up about 60% of the human body and 73% of the human brain.",
  "Drinking water can boost your metabolism by up to 30% for about an hour.",
  "A 2% drop in body water can trigger fuzzy short-term memory and focus issues.",
  "Water regulates your body temperature through sweat and respiration.",
  "Your brain and spinal cord are protected by fluid that is almost entirely water.",
  "Lack of water is the #1 trigger of daytime fatigue.",
  "Blood is more than 90% water, and it carries oxygen to all parts of the body.",
  "SDG 6 aims to ensure availability and sustainable management of clean water for all."
];

export function LandingPage() {
  const router = useRouter();
  const [randomFact, setRandomFact] = useState('');

  useEffect(() => {
    // Select a random fact on component mount
    const randomIndex = Math.floor(Math.random() * waterFacts.length);
    setRandomFact(waterFacts[randomIndex]);
  }, []);

  const handleGetHydrated = () => {
    router.push('/map');
  };

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* Logo/Title */}
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Droplets className="w-12 h-12 text-sky-500" />
            <h1 className="text-5xl font-bold text-sky-700">H2gO</h1>
          </div>
          <p className="text-xl text-slate-600">Your Campus Hydration Companion</p>
        </div>

        {/* Animated Character */}
        <div className="py-8">
          <WaterGuyAnimation />
        </div>

        {/* Call to Action Button */}
        <div>
          <Button
            onClick={handleGetHydrated}
            size="lg"
            className="text-xl px-8 py-6 h-auto bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
          >
            <Droplets className="w-6 h-6 mr-2" />
            Let's Get Hydrated!
          </Button>
        </div>

        {/* Scientific Fun Fact */}
        <div className="pt-8 max-w-xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-sky-100">
            <h3 className="text-sm font-semibold text-sky-600 uppercase tracking-wide mb-2">
              Did You Know?
            </h3>
            <p className="text-slate-700 leading-relaxed">
              {randomFact}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-8 text-sm text-slate-500">
          Find the nearest water refill station on campus
        </div>
      </div>
    </div>
  );
}
