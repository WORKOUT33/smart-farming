// Utility to upload an image to Cloudinary from React Native
// Usage: const url = await uploadToCloudinary(localUri);

import { CONFIG, getCloudinaryUploadUrl, testCloudinaryConfig } from "./config";

export default async function uploadToCloudinary(localUri) {
  // Test configuration first
  testCloudinaryConfig();

  const formData = new FormData();
  // Cloudinary expects the file as 'file'
  formData.append("file", {
    uri: localUri,
    type: "image/jpeg", // or get from ImagePicker result
    name: "upload.jpg",
  });
  formData.append("upload_preset", CONFIG.CLOUDINARY.UPLOAD_PRESET);

  console.log("Uploading to Cloudinary with config:", {
    url: getCloudinaryUploadUrl(),
    preset: CONFIG.CLOUDINARY.UPLOAD_PRESET,
    cloudName: CONFIG.CLOUDINARY.CLOUD_NAME,
  });

  try {
    const response = await fetch(getCloudinaryUploadUrl(), {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("Cloudinary response status:", response.status);
    console.log("Cloudinary response headers:", response.headers);

    const responseText = await response.text();
    console.log("Cloudinary response text:", responseText);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${responseText}`);
    }

    const data = JSON.parse(responseText);
    if (data.secure_url) {
      console.log("Upload successful:", data.secure_url);
      return data.secure_url;
    } else {
      throw new Error(data.error?.message || "Cloudinary upload failed");
    }
  } catch (err) {
    console.error("Cloudinary upload error:", err);
    throw err;
  }
}
