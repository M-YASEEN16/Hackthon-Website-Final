/**
 * Cloudinary Image Upload Service
 * 
 * This service handles unsigned uploads to Cloudinary.
 * Requirements: 
 * 1. CLOUD_NAME from Cloudinary Dashboard
 * 2. An 'Unsigned Upload Preset' configured in Cloudinary Settings (Settings -> Upload -> Upload Presets)
 */

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export const uploadImage = async (file) => {
  if (!CLOUD_NAME || !UPLOAD_PRESET || UPLOAD_PRESET === 'your_upload_preset') {
    console.warn('Cloudinary credentials missing. Using placeholder URL.');
    return URL.createObjectURL(file); // Temporary blob URL for preview
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error('Cloudinary upload failed');
    }

    const data = await response.json();
    return data.secure_url;
  } catch (error) {
    console.error('Cloudinary Upload Error:', error);
    throw error;
  }
};
