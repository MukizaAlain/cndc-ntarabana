import React, { useState } from 'react';
import { Star, X, ImagePlus } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { ReviewItem } from '../data/schoolData';

interface ReviewModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitReview: (review: ReviewItem) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ open, onClose, onSubmitReview }) => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [role, setRole] = useState<'parent' | 'alumni' | 'partner'>('parent');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);

  if (!open) return null;

  const roleLabels = {
    parent: { en: 'Parent / Guardian', rw: 'Umubyeyi / Umurezi' },
    alumni: { en: 'Former Student (Alumni)', rw: 'Uwanyuze muri CNDC Ntarabana' },
    partner: { en: 'Community / Partner', rw: 'Umufatanyabikorwa' },
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newReview: ReviewItem = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      role: roleLabels[role],
      rating,
      quote: { en: message.trim(), rw: message.trim() },
      photoDataUrl,
      isUserSubmitted: true,
    };

    onSubmitReview(newReview);
    setName('');
    setMessage('');
    setRating(5);
    setPhotoDataUrl(undefined);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-modal-title"
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90dvh] flex flex-col overflow-hidden border border-slate-200">
        <div className="flex items-center justify-between px-6 py-4 bg-[#0F2942] text-white shrink-0">
          <h3 id="review-modal-title" className="text-base sm:text-lg font-bold">
            {t({ en: 'Share Your Reflection on CNDC Ntarabana', rw: 'Tanga Igitekerezo kuri CNDC Ntarabana' })}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10 shrink-0"
            aria-label={t({ en: 'Close', rw: 'Funga' })}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              {t({ en: 'Your Name', rw: 'Amazina yawe' })} *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t({ en: 'e.g., Jean Bosco N.', rw: 'Urugero: Jean Bosco N.' })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F2942]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              {t({ en: 'Relationship to School', rw: 'Uko ufitanye isano n’ishuri' })}
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as 'parent' | 'alumni' | 'partner')}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0F2942]"
            >
              <option value="parent">{t(roleLabels.parent)}</option>
              <option value="alumni">{t(roleLabels.alumni)}</option>
              <option value="partner">{t(roleLabels.partner)}</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {t({ en: 'Rating', rw: 'Amanota' })}
            </label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 focus:outline-none"
                  aria-label={`${star} stars`}
                >
                  <Star
                    className={`w-6 h-6 transition ${
                      star <= rating ? 'fill-[#D9A73E] text-[#D9A73E]' : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              {t({ en: 'Optional Photo', rw: 'Ifoto (Si itegeko)' })}
            </label>
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">
                <ImagePlus className="w-4 h-4 text-[#0F2942]" />
                {t({ en: 'Upload image', rw: 'Shyiraho ifoto' })}
                <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
              </label>
              {photoDataUrl && (
                <img
                  src={photoDataUrl}
                  alt="Preview"
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                />
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              {t({ en: 'Your Message', rw: 'Igitekerezo cyawe' })} *
            </label>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t({
                en: 'Share your experience with CNDC Ntarabana...',
                rw: 'Sangiza abandi uko ubona uburere n’imyigire muri CNDC Ntarabana...',
              })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F2942]"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              {t({ en: 'Cancel', rw: 'Hagarika' })}
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#163A5F] transition"
            >
              {t({ en: 'Submit Reflection', rw: 'Ohereza Igitekerezo' })}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
