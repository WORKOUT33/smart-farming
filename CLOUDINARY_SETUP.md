# Cloudinary Image Upload Setup

This guide explains how to set up Cloudinary for image uploads in the Smart Farming app.

## Prerequisites

1. A Cloudinary account (sign up at [cloudinary.com](https://cloudinary.com))
2. Your Cloudinary cloud name
3. An unsigned upload preset

## Setup Steps

### 1. Get Your Cloudinary Credentials

1. Log in to your Cloudinary dashboard
2. Note your **Cloud Name** (found in the dashboard)
3. Create an **Upload Preset**:
   - Go to Settings → Upload
   - Scroll to "Upload presets"
   - Click "Add upload preset"
   - Set "Signing mode" to "Unsigned"
   - Give it a name (e.g., "smart-farming-uploads")
   - Save the preset

### 2. Update Configuration

Edit `Smart-farming-app/utils/config.js` and replace the placeholder values:

```javascript
export const CONFIG = {
  CLOUDINARY: {
    CLOUD_NAME: "your-actual-cloud-name", // Replace with your cloud name
    UPLOAD_PRESET: "your-upload-preset-name", // Replace with your preset name
    UPLOAD_URL:
      "https://api.cloudinary.com/v1_1/your-actual-cloud-name/image/upload",
  },
  // ... rest of config
};
```

### 3. Test the Setup

1. Run the app
2. Try adding a new employee with a profile photo
3. Check the console logs for upload success/error messages
4. Verify the image appears in your Cloudinary media library

## How It Works

1. **Image Selection**: User picks an image using Expo ImagePicker
2. **Upload to Cloudinary**: The image is uploaded to Cloudinary using the unsigned upload preset
3. **Store URL**: The returned `secure_url` is stored in the database
4. **Display**: Images are displayed using the Cloudinary URL

## Troubleshooting

### Common Issues

1. **"Network request failed"**: Check your internet connection and Cloudinary credentials
2. **"Upload preset not found"**: Verify your upload preset name and that it's set to "Unsigned"
3. **"Cloud name not found"**: Check your cloud name in the Cloudinary dashboard

### Debug Steps

1. Check console logs for detailed error messages
2. Verify your configuration in `config.js`
3. Test the upload preset in Cloudinary dashboard
4. Ensure your device has internet access

## Security Notes

- The upload preset is set to "Unsigned" for simplicity
- For production, consider using signed uploads for better security
- Cloudinary URLs are public by default - consider using private URLs if needed
