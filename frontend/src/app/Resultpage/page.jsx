'use client';
import { useState, useCallback } from "react";
import api from "../../api/axiosInstance";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast, { Toaster } from "react-hot-toast";
import { searchPhotos } from "../../api/pexelsApi";
import { savePresentation } from "../../api/presentationsApi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Centralized API calls via axiosInstance
// const API = "http://localhost:5000/api";

const THEMES = [
  { id: "purple", accent: "#7c6ff7" },
  { id: "orange", accent: "#e8936b" },
  { id: "green", accent: "#4ecb8d" },
  { id: "blue", accent: "#58a6ff" },
];

const TONES = ["Professional", "Creative", "Academic", "Casual"];

export default function SlideForgeUI() {
  const router = useRouter();
  const [accent, setAccent] = useState("#7c6ff7");
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState({}); // per-slide image loading state

  // Check auth
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error("Please login first");
      router.push('/Loginpage');
    }
  }, [router]);

  /* ── Auto-save presentation to user account ── */
  const autoSave = async (topic, tone, slidesData) => {
    try {
      await savePresentation({
        topic,
        tone,
        slides: slidesData
      });
      toast.success("Saved to your library", { id: 'save' });
    } catch (err) {
      console.error("Save error:", err);
      // toast.error("Could not save to library");
    }
  };

  /* ── Auto-fetch one image per slide using its title as keyword ── */
  const fetchImagesForSlides = useCallback(async (slidesData) => {
    // Mark every slide as loading its image
    const initState = {};
    slidesData.forEach((_, i) => { initState[i] = true; });
    setImageLoading(initState);

    // Fire all searches concurrently
    await Promise.allSettled(
      slidesData.map(async (slide, i) => {
        // Skip if the backend already attached an image
        if (slide.imageThumb || slide.image) {
          setImageLoading(prev => ({ ...prev, [i]: false }));
          return;
        }
        try {
          const keyword = slide.title || "abstract presentation";
          const photos = await searchPhotos(keyword, 3);
          if (photos && photos.length > 0) {
            // Pick randomly from top 3 for variety
            const photo = photos[Math.floor(Math.random() * photos.length)];
            setSlides(prev =>
              prev.map((s, idx) =>
                idx === i
                  ? {
                      ...s,
                      image: photo.url,
                      imageThumb: photo.thumb,
                      imageAuthor: photo.author,
                      imageAuthorLink: photo.authorLink,
                    }
                  : s
              )
            );
          }
        } catch {
          // Silently fail — slide just shows without an image
        } finally {
          setImageLoading(prev => ({ ...prev, [i]: false }));
        }
      })
    );
  }, []);

  /* ── Refresh image for a single slide (auto, no user input) ── */
  const refreshSlideImage = async (index) => {
    const slide = slides[index];
    if (!slide) return;
    setImageLoading(prev => ({ ...prev, [index]: true }));
    try {
      const keyword = slide.title || "abstract";
      const photos = await searchPhotos(keyword, 5);
      if (photos && photos.length > 0) {
        const photo = photos[Math.floor(Math.random() * photos.length)];
        setSlides(prev =>
          prev.map((s, i) =>
            i === index
              ? {
                  ...s,
                  image: photo.url,
                  imageThumb: photo.thumb,
                  imageAuthor: photo.author,
                  imageAuthorLink: photo.authorLink,
                }
              : s
          )
        );
      }
    } catch {
      toast.error("Could not refresh image");
    } finally {
      setImageLoading(prev => ({ ...prev, [index]: false }));
    }
  };

  /* ── Generate slides ── */
  const formik = useFormik({
    initialValues: { topic: "", tone: "Professional", slideCount: 6 },
    validationSchema: Yup.object({
      topic: Yup.string().required("Enter a topic"),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);
        setSlides([]);
        toast.loading("Generating slides…", { id: "gen" });

        const res = await api.post('/api/generate', values);

        if (!res.data || res.data.length === 0) throw new Error("No slides received");

        setSlides(res.data);
        toast.success("Slides ready!", { id: "gen" });

        // Auto-attach images immediately after slides arrive
        fetchImagesForSlides(res.data);
        
        // Save to DB
        autoSave(values.topic, values.tone, res.data);
      } catch (err) {
        console.error("GENERATE ERROR:", err);
        toast.error("Generation failed", { id: "gen" });
      } finally {
        setLoading(false);
      }
    },
  });

  /* ── Regenerate slides ── */
  const regenerateSlides = async () => {
    try {
      setLoading(true);
      setSlides([]);
      toast.loading("Regenerating…", { id: "regen" });

      const res = await api.post('/api/regenerate-ppt', formik.values);

      setSlides(res.data);
      toast.success("Regenerated!", { id: "regen" });
      fetchImagesForSlides(res.data);
      autoSave(formik.values.topic, formik.values.tone, res.data);
    } catch (err) {
      console.error(err);
      toast.error("Regeneration failed", { id: "regen" });
    } finally {
      setLoading(false);
    }
  };

  /* ── Download PPT ── */
  const downloadPPT = async () => {
    try {
      if (!slides.length) return toast.error("No slides to download");
      toast.loading("Building PPT…", { id: "ppt" });

      const res = await api.post('/api/download-ppt', { slides }, {
        responseType: 'blob'
      });

      const blob = res.data;
      if (!blob || blob.size === 0) throw new Error("Empty file");

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "SlideForge.pptx";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      toast.success("Downloaded!", { id: "ppt" });
    } catch (err) {
      console.error(err);
      toast.error("Download failed", { id: "ppt" });
    }
  };

  // Resolve the best available image URL from a slide object
  const getImageSrc = (slide) => {
    if (!slide.image) return null;
    if (typeof slide.image === "object" && slide.image.url)
      return slide.image.thumb || slide.image.url;
    return slide.imageThumb || slide.image;
  };

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white font-sans">
      <Toaster position="top-right" />

      {/* ── NAVBAR ── */}
      <div className="sticky top-0 z-40 backdrop-blur bg-[#0a0a1acc] border-b border-white/10 px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <Link href="/" className="group">
            <h1 className="font-bold text-lg tracking-tight group-hover:text-purple-400 transition-colors">SlideForge</h1>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">AI Presentation Maker</p>
          </Link>
          
          <Link href="/MyPresentations" className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            My Library
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            {THEMES.map(t => (
              <button
                key={t.id}
                onClick={() => setAccent(t.accent)}
                className="w-5 h-5 rounded-full transition-all"
                style={{
                  background: t.accent,
                  boxShadow: accent === t.accent ? `0 0 10px ${t.accent}` : "none",
                  outline: accent === t.accent ? `2px solid ${t.accent}55` : "none",
                  outlineOffset: "2px",
                }}
              />
            ))}
          </div>
          
          <button 
            onClick={() => {
              localStorage.removeItem('token');
              router.push('/Loginpage');
            }}
            className="text-xs text-gray-500 hover:text-red-400 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* ── HERO ── */}
      <div className="text-center px-6 py-10">
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
          Turn Ideas Into <br />
          <span style={{ color: accent }}>Slides</span>
        </h1>
        <p className="text-gray-500 mt-3 text-sm max-w-sm mx-auto">
          AI-powered presentations with images automatically added from Unsplash.
        </p>
      </div>

      {/* ── FORM ── */}
      <form
        onSubmit={formik.handleSubmit}
        className="max-w-md mx-auto bg-[#12122a] border border-white/10 rounded-2xl p-5 space-y-4"
      >
        <textarea
          name="topic"
          rows={3}
          placeholder="Enter your presentation topic…"
          onChange={formik.handleChange}
          value={formik.values.topic}
          className="w-full p-3 rounded-xl bg-[#0a0a1a] border border-white/10 resize-none focus:outline-none focus:border-white/25 text-sm placeholder-gray-600 transition-colors"
        />
        {formik.errors.topic && (
          <p className="text-red-400 text-xs">{formik.errors.topic}</p>
        )}

        {/* Tone */}
        <div className="flex flex-wrap gap-2">
          {TONES.map(t => (
            <button
              type="button"
              key={t}
              onClick={() => formik.setFieldValue("tone", t)}
              className="px-3 py-1 rounded-full border text-xs transition-all"
              style={{
                borderColor: accent + "88",
                background: formik.values.tone === t ? accent + "30" : "transparent",
                color: formik.values.tone === t ? "#fff" : "#888",
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Slide count */}
        <div className="flex gap-2">
          {[6, 8, 10, 12].map(n => (
            <button
              type="button"
              key={n}
              onClick={() => formik.setFieldValue("slideCount", n)}
              className="flex-1 py-1.5 rounded-lg border text-xs font-medium transition-all"
              style={{
                borderColor: accent + "88",
                background: formik.values.slideCount === n ? accent + "30" : "transparent",
                color: formik.values.slideCount === n ? "#fff" : "#888",
              }}
            >
              {n} slides
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl font-bold text-sm transition-opacity hover:opacity-90 disabled:opacity-50"
          style={{ background: `linear-gradient(135deg, ${accent}, ${accent}bb)` }}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span
                className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin"
                style={{ borderColor: "#fff4", borderTopColor: "#fff" }}
              />
              Generating…
            </span>
          ) : "✦ Generate Slides"}
        </button>
      </form>

      {/* ── ACTION BUTTONS ── */}
      {slides.length > 0 && (
        <div className="max-w-md mx-auto mt-4 px-4 flex gap-3">
          <button
            onClick={downloadPPT}
            className="w-full py-2.5 rounded-xl font-bold text-sm transition-opacity hover:opacity-90"
            style={{ background: accent }}
          >
            ⬇ Download PPT
          </button>
          <button
            onClick={regenerateSlides}
            disabled={loading}
            className="w-full py-2.5 rounded-xl font-bold text-sm border transition-all hover:opacity-80 disabled:opacity-40"
            style={{ borderColor: accent, color: accent }}
          >
            ↺ Regenerate
          </button>
        </div>
      )}

      {/* ── SLIDE CARDS ── */}
      {slides.length > 0 && (
        <div className="max-w-2xl mx-auto mt-8 space-y-4 px-4 pb-16">
          <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">
            {slides.length} slides · images auto-added from Unsplash
          </p>

          {slides.map((s, i) => {
            const imgSrc = getImageSrc(s);
            const isImgLoading = imageLoading[i];

            return (
              <div
                key={i}
                className="bg-[#12122a] rounded-2xl border border-white/10 overflow-hidden shadow-lg"
              >
                {/* ── Image area ── */}
                {isImgLoading ? (
                  /* Skeleton while fetching */
                  <div className="w-full h-44 relative overflow-hidden"
                    style={{ background: "#1a1a35" }}>
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(90deg, transparent 0%, ${accent}18 50%, transparent 100%)`,
                        animation: "shimmer 1.4s infinite",
                      }}
                    />
                    <style>{`@keyframes shimmer { 0%{transform:translateX(-100%)} 100%{transform:translateX(100%)} }`}</style>
                    <div className="flex flex-col items-center justify-center h-full gap-2">
                      <div
                        className="w-7 h-7 border-2 border-t-transparent rounded-full animate-spin"
                        style={{ borderColor: accent + "55", borderTopColor: accent }}
                      />
                      <span className="text-xs text-gray-500">Fetching image…</span>
                    </div>
                  </div>
                ) : imgSrc ? (
                  /* Loaded image */
                  <div className="relative group">
                    <img
                      src={imgSrc}
                      alt={s.title}
                      className="w-full h-44 object-cover"
                    />
                    {/* Hover: refresh button only */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button
                        onClick={() => refreshSlideImage(i)}
                        className="px-4 py-2 rounded-xl text-xs font-semibold backdrop-blur transition-all hover:scale-105"
                        style={{ background: accent + "cc" }}
                      >
                        🔄 Refresh Image
                      </button>
                    </div>
                    {/* Attribution */}
                    {s.imageAuthor && (
                      <div className="absolute bottom-0 left-0 right-0 px-3 py-1 text-[10px] text-white/50 bg-gradient-to-t from-black/60 to-transparent">
                        Photo by{" "}
                        <a
                          href={s.imageAuthorLink}
                          target="_blank"
                          rel="noreferrer"
                          className="underline hover:text-white/80"
                          onClick={e => e.stopPropagation()}
                        >
                          {s.imageAuthor}
                        </a>{" "}
                        on Unsplash
                      </div>
                    )}
                  </div>
                ) : (
                  /* No image found — auto-retry button */
                  <div
                    className="w-full h-28 flex flex-col items-center justify-center gap-2 border-b border-white/5"
                    style={{ background: accent + "0a" }}
                  >
                    <span className="text-xs text-gray-500">No image found</span>
                    <button
                      onClick={() => refreshSlideImage(i)}
                      className="px-3 py-1 rounded-lg text-xs border transition-all hover:opacity-80"
                      style={{ borderColor: accent + "55", color: accent }}
                    >
                      🔄 Try Again
                    </button>
                  </div>
                )}

                {/* ── Slide content ── */}
                <div className="p-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="shrink-0 w-6 h-6 rounded-full text-[10px] flex items-center justify-center font-bold"
                      style={{ background: accent + "25", color: accent }}
                    >
                      {i + 1}
                    </span>
                    <h3 className="font-bold text-sm leading-snug">{s.title}</h3>
                  </div>

                  {s.subtitle && (
                    <p className="text-xs text-gray-500 mt-1 ml-8">{s.subtitle}</p>
                  )}

                  {s.bullets && s.bullets.length > 0 && (
                    <ul className="mt-2 ml-8 space-y-1">
                      {s.bullets.map((b, j) => (
                        <li key={j} className="text-xs text-gray-400 flex gap-2">
                          <span style={{ color: accent }} className="shrink-0 mt-0.5">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}