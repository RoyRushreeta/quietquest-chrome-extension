# QuietQuest Extension Icons Setup Guide

## EASY METHOD - Using Online Tools (Recommended)

### Option 1: Emoji to Icon (Fastest)
1. Go to **https://favicon.io/emoji-favicons/**
2. Select the 🗺️ (world map) emoji
3. Download the generated favicons
4. Rename the files:
   - `favicon-16x16.png` → `icon16.png`
   - `favicon-32x32.png` → `icon32.png`
   - `android-chrome-192x192.png` → resize to 48x48 → `icon48.png`
   - `android-chrome-512x512.png` → resize to 128x128 → `icon128.png`

### Option 2: Convert the SVG (Most Customizable)
1. Go to **https://convertio.co/svg-png/**
2. Upload the `icon.svg` file from this folder
3. Set output size to 128x128 pixels
4. Download and rename to `icon128.png`
5. Repeat for other sizes: 48x48, 32x32, 16x16

### Option 3: Use Canva (Best Quality)
1. Go to **https://canva.com/**
2. Create a new design → Custom size → 128x128 pixels
3. Add elements → Icons → Search "map" or "location"
4. Choose a purple/blue gradient map icon
5. Download as PNG
6. Resize for other dimensions using an image editor

## Icon Requirements:
- ✅ 16x16 pixels: `icon16.png`
- ✅ 32x32 pixels: `icon32.png` 
- ✅ 48x48 pixels: `icon48.png`
- ✅ 128x128 pixels: `icon128.png`

## Design Guidelines:
- Use the purple/blue gradient theme (#667eea to #764ba2)
- Keep it simple and recognizable at 16x16 size
- Map, compass, or location pin work well
- Avoid text or fine details

## Free Tools for Resizing:
- **GIMP** (free desktop app)
- **Paint.NET** (Windows)
- **Preview** (Mac)
- **https://resizeimage.net/** (online)

## Verification:
After creating icons, your `icons/` folder should contain:
```
icons/
├── README.md (this file)
├── icon.svg
├── icon16.png
├── icon32.png
├── icon48.png
└── icon128.png
```