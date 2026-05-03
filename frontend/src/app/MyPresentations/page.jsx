'use client';
import { useState, useEffect } from 'react';
import { getMyPresentations, deletePresentation } from '../../api/presentationsApi';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast';

export default function MyPresentations() {
  const [presentations, setPresentations] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchPresentations();
  }, []);

  const fetchPresentations = async () => {
    try {
      setLoading(true);
      const data = await getMyPresentations();
      setPresentations(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load presentations");
      if (err.response?.status === 401 || err.response?.status === 403) {
        router.push('/Loginpage');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    e.preventDefault();
    if (!confirm("Are you sure you want to delete this presentation?")) return;

    try {
      await deletePresentation(id);
      toast.success("Presentation deleted");
      setPresentations(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white font-sans p-6 md:p-12">
      <Toaster position="top-right" />

      {/* NAVBAR */}
      <div className="max-w-6xl mx-auto mb-12 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">My <span className="text-purple-500">Library</span></h1>
          <p className="text-gray-400 mt-1">Manage your AI-generated slide decks</p>
        </div>
        <Link
          href="/Resultpage"
          className="px-6 py-3 bg-purple-600 hover:bg-purple-500 rounded-xl font-bold transition-all shadow-lg shadow-purple-500/20 flex items-center gap-2"
        >
          <span>✦ Create New</span>
        </Link>
      </div>

      <div className="max-w-6xl mx-auto">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-64 bg-[#12122a] border border-white/10 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : presentations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {presentations.map((p, idx) => (
                <motion.div
                  key={p._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group relative bg-[#12122a] border border-white/10 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all shadow-xl"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <button
                        onClick={(e) => handleDelete(p._id, e)}
                        className="opacity-0 group-hover:opacity-100 p-2 text-gray-500 hover:text-red-500 transition-all"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{p.topic}</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-2 py-1 bg-white/5 rounded-md text-[10px] text-gray-400 uppercase tracking-wider">{p.tone}</span>
                      <span className="px-2 py-1 bg-white/5 rounded-md text-[10px] text-gray-400 uppercase tracking-wider">{p.slides?.length || p.slideCount} Slides</span>
                    </div>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                      <span className="text-xs text-gray-500">
                        {new Date(p.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <button
                        onClick={() => {
                           // We could either redirect to a viewer or populate Resultpage state
                           // For now let's just toast
                           toast.success("Loading deck...");
                           // In a real app, we'd navigate to /Resultpage?id=p._id
                        }}
                        className="text-purple-400 font-bold text-sm hover:text-purple-300 transition-colors"
                      >
                        View Deck →
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-20 bg-[#12122a]/50 rounded-[3rem] border border-dashed border-white/10">
            <div className="text-5xl mb-6">🗃️</div>
            <h2 className="text-2xl font-bold mb-2">No presentations yet</h2>
            <p className="text-gray-400 mb-8 max-w-xs mx-auto">Generate your first AI-powered slide deck to see it here.</p>
            <Link
              href="/Resultpage"
              className="px-8 py-3 bg-purple-600 hover:bg-purple-500 rounded-xl font-bold transition-all"
            >
              Start Generating
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
