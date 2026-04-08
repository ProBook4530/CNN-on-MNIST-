import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ResourcesTab from "./components/ResourcesTab";
import DetectionModal from "./components/DetectionModal";
import { BookOpen, Github, Twitter, Mail } from "lucide-react";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <ResourcesTab />
        
        {/* About Section */}
        <section id="about" className="py-24 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-display text-4xl font-bold mb-6">About CBSE Detect</h2>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                  CBSE Detect is a cutting-edge educational tool designed to help students and teachers 
                  quickly identify Class 11th textbooks. Using state-of-the-art AI (Convolutional Neural Networks), 
                  we provide instant recognition and relevant study materials to streamline your learning journey.
                </p>
                <div className="space-y-4">
                  {[
                    "Instant book identification",
                    "Curated study resources",
                    "AI-powered summaries",
                    "Free for all students"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>
                      <span className="text-slate-300 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-3xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center overflow-hidden">
                  <BookOpen className="w-32 h-32 text-indigo-500 opacity-50" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-indigo-600 p-8 rounded-3xl shadow-2xl">
                  <p className="text-4xl font-bold font-display">99%</p>
                  <p className="text-indigo-200 text-sm font-bold uppercase tracking-wider">Accuracy Rate</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-slate-900">
                CBSE<span className="text-indigo-600">Detect</span>
              </span>
            </div>
            
            <div className="flex gap-8">
              <a href="#" className="text-slate-500 hover:text-indigo-600 transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-indigo-600 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-indigo-600 transition-colors"><Mail className="w-5 h-5" /></a>
            </div>
            
            <p className="text-slate-500 text-sm font-medium">
              © 2026 CBSE Detect. Built for Class 11th Students.
            </p>
          </div>
        </div>
      </footer>

      <DetectionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
