import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "motion/react";
import { X, Upload, Loader2, Book, AlertCircle, CheckCircle2 } from "lucide-react";
import { detectBook } from "../services/gemini";
import { cn } from "../lib/utils";

interface DetectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DetectionModal({ isOpen, onClose }: DetectionModalProps) {
  const [image, setImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setResult(null);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/jpeg": [], "image/png": [], "image/webp": [] },
    multiple: false,
  } as any);

  const handleDetect = async () => {
    if (!image || !file) return;

    setLoading(true);
    setError(null);
    try {
      const base64Data = image.split(",")[1];
      const detectionResult = await detectBook(base64Data, file.type);
      setResult(detectionResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setFile(null);
    setResult(null);
    setError(null);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="font-display font-bold text-2xl text-slate-900 flex items-center gap-2">
              <Book className="w-6 h-6 text-indigo-600" />
              Detect CBSE Book
            </h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-200 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-slate-500" />
            </button>
          </div>

          <div className="p-8">
            {!image ? (
              <div
                {...getRootProps()}
                className={cn(
                  "border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer",
                  isDragActive ? "border-indigo-600 bg-indigo-50" : "border-slate-200 hover:border-indigo-400 hover:bg-slate-50"
                )}
              >
                <input {...getInputProps()} />
                <div className="bg-indigo-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Upload className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="font-bold text-xl text-slate-900 mb-2">
                  {isDragActive ? "Drop the image here" : "Upload book image"}
                </h3>
                <p className="text-slate-500">
                  Drag and drop your book cover photo, or click to browse
                </p>
                <p className="text-xs text-slate-400 mt-4 uppercase tracking-widest font-bold">
                  Supports JPG, PNG, WEBP
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-100 border border-slate-200">
                  <img 
                    src={image} 
                    alt="Preview" 
                    className="w-full h-full object-contain"
                  />
                  {!loading && !result && (
                    <button 
                      onClick={reset}
                      className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-full shadow-lg hover:bg-white transition-colors"
                    >
                      <X className="w-5 h-5 text-slate-900" />
                    </button>
                  )}
                </div>

                {result ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6"
                  >
                    <div className="flex items-start gap-3 mb-4">
                      <CheckCircle2 className="w-6 h-6 text-indigo-600 shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-indigo-900 text-lg">Detection Complete</h4>
                        <div className="mt-2 text-indigo-800 leading-relaxed whitespace-pre-wrap">
                          {result}
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={reset}
                      className="w-full bg-white border border-indigo-200 text-indigo-600 font-bold py-3 rounded-xl hover:bg-indigo-100 transition-colors"
                    >
                      Detect Another Book
                    </button>
                  </motion.div>
                ) : error ? (
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-600 shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-red-900">Error</h4>
                      <p className="text-red-800">{error}</p>
                      <button 
                        onClick={handleDetect}
                        className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm"
                      >
                        Try Again
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={handleDetect}
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing with CNN...
                      </>
                    ) : (
                      <>
                        <Book className="w-5 h-5" />
                        Identify Book
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
