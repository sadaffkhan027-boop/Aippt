'use client';
import { useState } from "react";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast, { Toaster } from "react-hot-toast";
import useUnsplash from '../../hooks/useUnsplash';
const API = "http://localhost:5000/api";

const THEMES = [
  { id: "purple", accent: "#7c6ff7" },
  { id: "orange", accent: "#e8936b" },
  { id: "green", accent: "#4ecb8d" },
  { id: "blue", accent: "#58a6ff" },
];

const TONES = ["Professional", "Creative", "Academic", "Casual"];

export default function SlideForgeUI() {
  const [accent, setAccent] = useState("#7c6ff7");
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(false);

  /*GENERATE*/
  const formik = useFormik({
    initialValues: { topic: "", tone: "Professional", slideCount: 6 },
    validationSchema: Yup.object({
      topic: Yup.string().required("Enter topic"),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);
        toast.loading("Generating slides...", { id: "gen" });

        const res = await axios.post(`${API}/generate`, values);

        if (!res.data || res.data.length === 0) {
          throw new Error("No slides received");
        }

        setSlides(res.data);
        toast.success("Slides generated", { id: "gen" });

      } catch (err) {
        console.error("GENERATE ERROR:", err);
        toast.error("Backend error", { id: "gen" });
      } finally {
        setLoading(false);
      }
    },
  });

  /*Unsplash*/
  const { photos: photoResults, loading: photoLoading, search, selectPhoto, reset } = useUnsplash();
  const [photoQuery, setPhotoQuery] = useState(""); 
  const handlePhotoSearch = (e) => {
      e.preventDefault();
      search(photoQuery);
  };

  const handlePhotoSelect = (photo) => {
      selectPhoto(photo, (selected) => {
          setSlides(prev =>
              prev.map((s, i) =>
                  i === pickerOpenFor
                      ? { ...s, image: { url: selected.url, author: selected.author, authorLink: selected.authorLink } }
                      : s
              )
          );
          setPickerOpenFor(null);
          setPhotoQuery('');
          reset();
      });
  };

  /*DOWNLOAD PPT*/
  const downloadPPT = async () => {
    try {
      if (!slides || slides.length === 0) {
        return toast.error("No slides to download");
      }

      toast.loading("Preparing ppt...", { id: "ppt" });

      const res = await fetch(`${API}/download-ppt`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ slides }),
      });

      //IMPORTANT DEBUG
      if (!res.ok) {
        const errorText = await res.text();
        console.error("DOWNLOAD ERROR:", errorText);
        throw new Error(errorText || "Download failed");
      }

      const blob = await res.blob();

      if (!blob || blob.size === 0) {
        throw new Error("Empty file received");
      }

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "SlideForge.pptx";
      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(url);

      toast.success("ppt Downloaded", { id: "ppt" });

    } catch (err) {
      console.error("FINAL DOWNLOAD ERROR:", err);
      toast.error("Download failed", { id: "ppt" });
    }
  };

  /*REGENERATE*/
  const regenerateSlides = async () => {
    try {
      setLoading(true);
      toast.loading("Regenerating...", { id: "regen" });

      const res = await axios.post(`${API}/regenerate-ppt`, formik.values);

      setSlides(res.data);
      toast.success("Regenerated", { id: "regen" });

    } catch (err) {
      console.error(err);
      toast.error("Failed", { id: "regen" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white font-sans">
      <Toaster />

      {/* NAVBAR */}
      <div className="sticky top-0 z-50 backdrop-blur bg-[#0a0a1acc] border-b border-white/10 px-4 py-3 flex justify-between items-center">
        <div>
          <h1 className="font-bold text-lg">SlideForge</h1>
          <p className="text-xs text-gray-400">AI PRESENTATION MAKER</p>
        </div>

        <div className="flex gap-2">
          {THEMES.map(t => (
            <div
              key={t.id}
              onClick={() => setAccent(t.accent)}
              className="w-5 h-5 rounded-full cursor-pointer"
              style={{ background: t.accent }}
            />
          ))}
        </div>
      </div>

      {/* HERO */}
      <div className="text-center px-6 py-10">
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
          Turn Ideas Into <br />
          <span style={{ color: accent }}>Slides</span>
        </h1>
        <p className="text-gray-400 mt-4 max-w-md mx-auto">
          Generate presentations and download them instantly.
        </p>
      </div>

      {/* FORM */}
      <form
        onSubmit={formik.handleSubmit}
        className="max-w-md mx-auto bg-[#12122a] border border-white/10 rounded-2xl p-5 space-y-4"
      >
        <textarea
          name="topic"
          rows={3}
          placeholder="Enter your topic..."
          onChange={formik.handleChange}
          value={formik.values.topic}
          className="w-full p-3 rounded-xl bg-[#0a0a1a] border border-white/10"
        />

        {formik.errors.topic && (
          <p className="text-red-400 text-sm">{formik.errors.topic}</p>
        )}

        {/* Tone */}
        <div className="flex flex-wrap gap-2">
          {TONES.map(t => (
            <button
              type="button"
              key={t}
              onClick={() => formik.setFieldValue("tone", t)}
              className="px-3 py-1 rounded-full border text-sm"
              style={{
                borderColor: accent,
                background:
                  formik.values.tone === t ? accent + "33" : "transparent",
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Slides */}
        <div className="flex gap-2">
          {[6, 8, 10, 12].map(n => (
            <button
              type="button"
              key={n}
              onClick={() => formik.setFieldValue("slideCount", n)}
              className="flex-1 py-2 rounded-lg border"
              style={{
                borderColor: accent,
                background:
                  formik.values.slideCount === n ? accent + "33" : "transparent",
              }}
            >
              {n}
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl font-bold"
          style={{ background: accent }}
        >
          {loading ? "Generating..." : "✦ Generate"}
        </button>
      </form>

      {/* ACTION BUTTONS */}
      {slides.length > 0 && (
        <div className="max-w-md mx-auto mt-4 px-4 flex gap-3">
          <button
            onClick={downloadPPT}
            className="w-full py-3 rounded-xl font-bold"
            style={{ background: accent }}
          >
           Download
          </button>

          <button
            onClick={regenerateSlides}
            className="w-full py-3 rounded-xl font-bold border"
            style={{ borderColor: accent }}
          >
          Regenerate
          </button>
        </div>
      )}

      {/* SLIDES */}
      {slides.length > 0 && (
        <div className="max-w-md mx-auto mt-6 space-y-3 px-4">
          {slides.map((s, i) => (
            <div key={i} className="bg-[#12122a] p-4 rounded-xl border border-white/10">
              <h2 className="font-bold">{s.title}</h2>
              <ul className="text-sm mt-2 list-disc ml-4">
                {s.bullets?.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}