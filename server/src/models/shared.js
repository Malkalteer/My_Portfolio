import mongoose from 'mongoose';

// حقل نصي ثنائي اللغة / Bilingual text field
export const i18n = (required = false) =>
  new mongoose.Schema(
    {
      ar: { type: String, default: '', trim: true },
      en: { type: String, default: '', trim: true, required },
    },
    { _id: false }
  );
