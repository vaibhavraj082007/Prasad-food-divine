import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

export const StaffTaskProofModal = ({ isOpen, onClose, task, onComplete }) => {
    const [preview, setPreview] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const fileInputRef = useRef(null);

    if (!isOpen || !task) return null;

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast.error('File too large. Please select an image under 5MB.');
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async () => {
        if (!preview) {
            toast.error('Please upload photo proof before submitting.');
            return;
        }

        setIsSubmitting(true);
        try {
            // Wait for visual flair
            await new Promise(resolve => setTimeout(resolve, 800));

            // Trigger completion callback which handles localStorage
            onComplete(task.id, preview);

            toast.success('Work Completed & Proof Uploaded!', {
                icon: '🚀',
                style: {
                    borderRadius: '1rem',
                    background: '#132A13', // deep-brown
                    color: '#FFFDF7', // ivory
                },
            });
            onClose();
        } catch (error) {
            toast.error('Submission failed. Try again.');
        } finally {
            setIsSubmitting(false);
            setPreview(null);
        }
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-brown/80 backdrop-blur-sm font-body">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-lg overflow-hidden bg-ivory rounded-[2.5rem] shadow-2xl border border-rich-gold/20"
                >
                    {/* Header */}
                    <div className="relative p-8 pb-6 border-b border-rich-gold/10 overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rich-gold via-yellow-300 to-rich-gold"></div>
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 p-2 text-deep-brown/40 hover:text-deep-brown hover:bg-rich-gold/10 rounded-full transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        <h2 className="text-2xl font-heading font-bold text-deep-brown">Execution Proof</h2>
                        <p className="mt-2 text-sm text-deep-brown/60">Upload photographic proof of task completion.</p>
                    </div>

                    {/* Task Info */}
                    <div className="p-8 pb-0">
                        <div className="p-4 bg-rich-gold/5 rounded-2xl border border-rich-gold/20 mb-6">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-deep-brown/50 mb-1">Target Action</h3>
                            <p className="font-medium text-deep-brown">{task.title || task.details}</p>
                        </div>

                        {/* Upload Area */}
                        <div
                            className={`relative border-2 border-dashed rounded-[2rem] p-8 text-center transition-all ${preview
                                    ? 'border-emerald-500 bg-emerald-50'
                                    : 'border-rich-gold/30 hover:border-rich-gold bg-white hover:bg-rich-gold/5'
                                }`}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={handleDrop}
                        >
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept="image/*"
                                onChange={handleFileChange}
                            />

                            {preview ? (
                                <div className="space-y-4">
                                    <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-emerald-200">
                                        <img src={preview} alt="Proof preview" className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-deep-brown/50 to-transparent flex items-end justify-center pb-3">
                                            <span className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                                                <CheckCircle2 className="w-4 h-4" /> Ready for upload
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        className="text-xs font-bold text-emerald-600 hover:text-emerald-700 underline underline-offset-4"
                                    >
                                        Change Photo
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-4 py-4" onClick={() => fileInputRef.current?.click()}>
                                    <div className="w-16 h-16 bg-rich-gold/10 rounded-full flex items-center justify-center mx-auto cursor-pointer">
                                        <Camera className="w-8 h-8 text-rich-gold" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-deep-brown">Tap to capture or upload photo</p>
                                        <p className="text-[10px] uppercase tracking-widest text-deep-brown/40 mt-2">JPG, PNG (Max 5MB)</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="p-8 pt-6">
                        <button
                            onClick={handleSubmit}
                            disabled={!preview || isSubmitting}
                            className={`w-full py-4 rounded-2xl font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${preview && !isSubmitting
                                    ? 'bg-deep-brown text-ivory hover:bg-black shadow-xl hover:shadow-2xl'
                                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            {isSubmitting ? (
                                <div className="w-6 h-6 border-2 border-ivory/30 border-t-ivory rounded-full animate-spin" />
                            ) : (
                                <>
                                    <Upload className="w-5 h-5" />
                                    Submit Final Proof
                                </>
                            )}
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};
