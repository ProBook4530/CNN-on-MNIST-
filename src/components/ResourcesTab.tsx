import { useState } from "react";
import { motion } from "motion/react";
import { BookOpen, Star, ArrowRight, Download } from "lucide-react";

const PREFERRED_BOOKS = [
  {
    subject: "Physics",
    title: "Physics Part I & II",
    publisher: "NCERT",
    description: "The official and most recommended textbook for CBSE Class 11 Physics.",
    image: "https://picsum.photos/seed/physics/400/600",
    rating: 4.9
  },
  {
    subject: "Mathematics",
    title: "Mathematics Textbook",
    publisher: "NCERT",
    description: "Comprehensive coverage of all mathematical concepts for Class 11.",
    image: "https://picsum.photos/seed/math/400/600",
    rating: 4.8
  },
  {
    subject: "Chemistry",
    title: "Chemistry Part I & II",
    publisher: "NCERT",
    description: "Essential for understanding chemical reactions and organic chemistry.",
    image: "https://picsum.photos/seed/chemistry/400/600",
    rating: 4.7
  },
  {
    subject: "Biology",
    title: "Biology Textbook",
    publisher: "NCERT",
    description: "The foundation for medical aspirants and life sciences students.",
    image: "https://picsum.photos/seed/biology/400/600",
    rating: 4.9
  }
];

export default function ResourcesTab() {
  const [activeTab, setActiveTab] = useState("ideal");

  return (
    <section id="resources" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold text-slate-900 mb-4">Study Resources</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Explore our curated list of ideal and preferred textbooks for CBSE Class 11th.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="bg-slate-100 p-1 rounded-2xl flex">
            <button
              onClick={() => setActiveTab("ideal")}
              className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${
                activeTab === "ideal" 
                  ? "bg-white text-indigo-600 shadow-sm" 
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Ideal Books
            </button>
            <button
              onClick={() => setActiveTab("preferred")}
              className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${
                activeTab === "preferred" 
                  ? "bg-white text-indigo-600 shadow-sm" 
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Preferred Resources
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PREFERRED_BOOKS.map((book, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-indigo-100 transition-all"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img 
                  src={book.image} 
                  alt={book.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-indigo-600 shadow-sm">
                    {book.subject}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-bold text-slate-700">{book.rating}</span>
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 mb-1 leading-tight">{book.title}</h3>
                <p className="text-xs font-medium text-slate-500 mb-3 uppercase tracking-wide">Published by {book.publisher}</p>
                <p className="text-sm text-slate-600 mb-6 line-clamp-2">{book.description}</p>
                
                <div className="flex items-center justify-between">
                  <button className="text-indigo-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-white rounded-xl border border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-200 transition-all">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
