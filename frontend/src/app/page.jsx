'use client';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white font-sans">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur bg-[#0a0a1acc] border-b border-white/10 px-8 py-5 flex justify-between items-center">
        <div className="flex flex-col gap-0.5">
          <h1 className="font-bold text-xl tracking-tight">SlideForge</h1>
          <p className="text-xs text-gray-400 uppercase tracking-widest">AI Presentation Maker</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => router.push('/Loginpage')}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold border border-white/20 hover:bg-white/10 transition"
          >
            Log in
          </button>
          <button
            onClick={() => router.push('/Signup')}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#7c6ff7] hover:bg-[#6a5de8] transition"
          >
            Sign up
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="text-center px-6 py-32 md:py-40">
        <p className="text-xs uppercase tracking-widest text-[#7c6ff7] mb-5 font-semibold">
          Powered by Gemini AI
        </p>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-8">
          Turn Ideas Into <br />
          <span className="text-[#7c6ff7]">Stunning Slides</span>
        </h1>
        <p className="text-gray-400 max-w-lg mx-auto mb-12 text-lg leading-relaxed">
          Generate professional presentations in seconds. Just enter a topic and let AI do the work.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => router.push('/Signup')}
            className="px-10 py-4 rounded-xl font-bold bg-[#7c6ff7] hover:bg-[#6a5de8] transition text-lg"
          >
            ✦ Get Started Free
          </button>
          <button
            onClick={() => router.push('/Loginpage')}
            className="px-10 py-4 rounded-xl font-bold border border-white/20 hover:bg-white/10 transition text-lg"
          >
            Log in
          </button>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 pt-24 pb-32 max-w-5xl mx-auto">
        <h2 className="text-center text-3xl font-bold mb-4 text-white">How it works</h2>
        <p className="text-center text-gray-400 mb-16 max-w-md mx-auto">
          Three simple steps to your perfect presentation.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { step: '01', title: 'Enter a Topic', desc: 'Type anything — a subject, idea, or full prompt to get started.' },
            { step: '02', title: 'Choose Your Style', desc: 'Pick a tone, theme color, and number of slides you need.' },
            { step: '03', title: 'Download & Present', desc: 'Get a ready-to-use PowerPoint file in seconds.' },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-[#12122a] border border-white/10 rounded-2xl p-8 flex flex-col gap-4"
            >
              <p className="text-[#7c6ff7] font-bold text-sm tracking-widest">{item.step}</p>
              <h3 className="font-bold text-xl">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DIVIDER */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="border-t border-white/10" />
      </div>

      {/* FEATURES */}
      <section className="px-6 pt-24 pb-32 max-w-5xl mx-auto">
        <h2 className="text-center text-3xl font-bold mb-4 text-white">Why SlideForge</h2>
        <p className="text-center text-gray-400 mb-16 max-w-md mx-auto">
          Everything you need to create great presentations, fast.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          {[
            { icon: '⚡', title: 'Instant Generation', desc: 'Slides ready in under 10 seconds powered by Gemini AI.' },
            { icon: '🎨', title: 'Beautiful Themes', desc: 'Multiple color themes to match your brand or style.' },
            { icon: '🖼', title: 'Unsplash Images', desc: 'Search and add stunning photos to any slide instantly.' },
            { icon: '📥', title: 'PPT Download', desc: 'Export directly as a PowerPoint file, ready to present.' },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-[#12122a] border border-white/10 rounded-2xl p-8 flex gap-5 items-start"
            >
              <span className="text-3xl mt-1">{f.icon}</span>
              <div className="flex flex-col gap-2">
                <h3 className="font-bold text-lg">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DIVIDER */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="border-t border-white/10" />
      </div>

      {/* CTA BANNER */}
      <section className="px-6 pt-24 pb-32 max-w-5xl mx-auto">
        <div className="bg-[#7c6ff7]/20 border border-[#7c6ff7]/30 rounded-2xl px-10 py-20 text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-4xl font-extrabold">Ready to build your deck?</h2>
          <p className="text-gray-400 max-w-md leading-relaxed">
            Join SlideForge and create your first presentation for free. No credit card required.
          </p>
          <button
            onClick={() => router.push('/Signup')}
            className="mt-4 px-12 py-4 rounded-xl font-bold bg-[#7c6ff7] hover:bg-[#6a5de8] transition text-lg"
          >
            ✦ Start for Free
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-8 py-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <div className="flex flex-col gap-0.5">
          <span className="font-bold text-white text-base">SlideForge</span>
          <span>AI Presentation Maker</span>
        </div>
        <span>© {new Date().getFullYear()} SlideForge. All rights reserved.</span>
      </footer>

    </div>
  );
}