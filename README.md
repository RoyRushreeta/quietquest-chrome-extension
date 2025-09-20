# QuietQuest Chrome Extension

🗺️ **Discover hidden gems and underrated places around any city or landmark using AI-powered recommendations.**

## Features

- **Smart Discovery**: Uses Google's Gemini AI to find 5-10 underrated places near any location
- **Travel Scores**: Each place includes a uniqueness score (1-10) indicating how off-the-beaten-path it is
- **Google Maps Integration**: Direct links to view each place on Google Maps
- **Clean UI**: Modern, responsive popup interface
- **Secure**: API keys stored locally and never shared

## Installation

### Step 1: Get a Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key for Gemini
3. Copy the API key (you'll need it when using the extension)

### Step 2: Prepare Icon Files
Convert the provided `icons/icon.svg` to PNG files:
- Use an online SVG to PNG converter
- Create 4 sizes: 16x16, 32x32, 48x48, and 128x128 pixels
- Name them: `icon16.png`, `icon32.png`, `icon48.png`, `icon128.png`
- Place them in the `icons/` folder

### Step 3: Load Extension in Chrome
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `QuietQuest` folder
5. The extension should now appear in your Chrome toolbar

## Usage

1. **Click the QuietQuest icon** in your Chrome toolbar
2. **Enter your Gemini API key** (first time only - it will be saved)
3. **Type a city or landmark** (e.g., "Paris", "Tokyo", "Central Park")
4. **Click "Find Hidden Gems"**
5. **Browse the results** with descriptions and travel scores
6. **Click "View on Google Maps"** to see locations

## File Structure

```
QuietQuest/
├── manifest.json          # Extension configuration
├── popup.html             # Main popup interface
├── popup.css             # Styling for the popup
├── popup.js              # JavaScript logic and API integration
├── icons/                # Extension icons
│   ├── README.md         # Icon setup instructions
│   ├── icon.svg          # Base SVG icon
│   ├── icon16.png        # 16x16 icon (you need to create)
│   ├── icon32.png        # 32x32 icon (you need to create)
│   ├── icon48.png        # 48x48 icon (you need to create)
│   └── icon128.png       # 128x128 icon (you need to create)
└── README.md             # This file
```

## Technical Details

### API Integration
- Uses Google's Gemini Pro model via REST API
- Structured prompts for consistent JSON responses
- Fallback text parsing for non-JSON responses
- Error handling for API failures and rate limits

### Chrome Extension Features
- **Manifest V3** compliance
- **Popup action** for main interface
- **Storage API** for saving API keys locally
- **Host permissions** for Gemini API calls
- **Content Security Policy** for secure execution

### Security
- API keys stored in Chrome's local storage
- Keys never transmitted to external servers except Google
- Content Security Policy prevents code injection
- No external script loading

## Troubleshooting

### Extension Won't Load
- Check that all files are in the correct locations
- Ensure manifest.json is valid JSON
- Verify Chrome Developer Mode is enabled

### API Errors
- **"Invalid API key"**: Check your Gemini API key
- **"Quota exceeded"**: You've hit the API rate limit, try again later
- **"No results"**: Try a different location or check your internet connection

### No Icons Showing
- Convert the SVG icon to PNG files as described above
- Ensure PNG files are in the `icons/` folder with correct names
- Reload the extension after adding icons

## Customization

### Modify Search Results
Edit the prompt in `popup.js` (line ~60) to change:
- Number of results (5-10)
- Types of places to find
- Information included in descriptions

### Change Styling
Modify `popup.css` to customize:
- Colors and gradients
- Font sizes and families
- Layout and spacing
- Animation effects

### Add Features
Extend `popup.js` to add:
- Favorite places storage
- Search history
- Different AI models
- Additional place information

## Development

### Testing
1. Make changes to the code
2. Go to `chrome://extensions/`
3. Click the refresh icon on the QuietQuest extension
4. Test the changes in the popup

### Debugging
1. Right-click the extension popup
2. Select "Inspect" to open Developer Tools
3. Check Console for errors
4. Use Network tab to debug API calls

## License

This project is open source and available under the MIT License.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Verify your API key is valid
3. Ensure you have a stable internet connection
4. Try reloading the extension

## Version History

**v1.0** - Initial release
- Gemini AI integration
- Modern popup UI
- Google Maps links
- Local API key storage