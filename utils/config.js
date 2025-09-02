// App configuration
export const CONFIG = {
  // Cloudinary configuration
  CLOUDINARY: {
    CLOUD_NAME: "dz70jb480", // Replace with your Cloudinary cloud name
    UPLOAD_PRESET: "employees", // Replace with your unsigned upload preset
    UPLOAD_URL: "https://api.cloudinary.com/v1_1/dz70jb480/image/upload", // Will be constructed from cloud name
  },

  // API configuration
  API: {
    BASE_URL: "http://192.168.137.1:3001/api", // Your backend API URL
  },
};

// Helper function to get the full Cloudinary upload URL
export const getCloudinaryUploadUrl = () => {
  return CONFIG.CLOUDINARY.UPLOAD_URL;
};

// Test function to verify Cloudinary configuration
export const testCloudinaryConfig = () => {
  console.log("Cloudinary Configuration:");
  console.log("- Cloud Name:", CONFIG.CLOUDINARY.CLOUD_NAME);
  console.log("- Upload Preset:", CONFIG.CLOUDINARY.UPLOAD_PRESET);
  console.log("- Upload URL:", getCloudinaryUploadUrl());

  // Test if the URL looks correct
  const expectedUrl = `https://api.cloudinary.com/v1_1/${CONFIG.CLOUDINARY.CLOUD_NAME}/image/upload`;
  if (getCloudinaryUploadUrl() !== expectedUrl) {
    console.warn("⚠️ Upload URL mismatch! Expected:", expectedUrl);
  }
};
