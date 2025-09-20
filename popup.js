// DOM elements
const locationInput = document.getElementById('locationInput');
const apiKeyInput = document.getElementById('apiKeyInput');
const searchBtn = document.getElementById('searchBtn');
const loadingDiv = document.getElementById('loadingDiv');
const errorDiv = document.getElementById('errorDiv');
const errorMessage = document.getElementById('errorMessage');
const resultsDiv = document.getElementById('resultsDiv');
const placesList = document.getElementById('placesList');

// Storage keys
const API_KEY_STORAGE = 'quietquest_api_key';

// Load saved API key on startup
document.addEventListener('DOMContentLoaded', () => {
    loadSavedApiKey();
    setupEventListeners();
});

function setupEventListeners() {
    searchBtn.addEventListener('click', handleSearch);
    
    // Allow search on Enter key
    locationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    apiKeyInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Save API key when it changes
    apiKeyInput.addEventListener('input', saveApiKey);
}

function loadSavedApiKey() {
    chrome.storage.local.get([API_KEY_STORAGE], (result) => {
        if (result[API_KEY_STORAGE]) {
            apiKeyInput.value = result[API_KEY_STORAGE];
        }
    });
}

function saveApiKey() {
    const apiKey = apiKeyInput.value.trim();
    if (apiKey) {
        chrome.storage.local.set({ [API_KEY_STORAGE]: apiKey });
    }
}

async function handleSearch() {
    const location = locationInput.value.trim();
    const apiKey = apiKeyInput.value.trim();
    
    if (!location) {
        showError('Please enter a city or landmark.');
        return;
    }
    
    if (!apiKey) {
        showError('Please enter your Gemini API key.');
        return;
    }
    
    await searchHiddenGems(location, apiKey);
}

async function searchHiddenGems(location, apiKey) {
    showLoading();
    
    try {
        const prompt = `List 5-10 underrated places around ${location}. For each place, provide the response in this exact JSON format:

{
  "places": [
    {
      "name": "Place Name",
      "description": "Short description of the place (max 2 sentences)",
      "uniqueness_score": 8
    }
  ]
}

Guidelines:
- Focus on hidden gems, local favorites, and off-the-beaten-path locations
- Uniqueness score should be 1-10 (10 being most unique/hidden)
- Avoid major tourist attractions
- Include diverse types of places (cafes, viewpoints, parks, markets, etc.)
- Keep descriptions concise but informative`;

        const response = await callGeminiAPI(prompt, apiKey);
        const places = parseGeminiResponse(response);
        displayResults(places);
        
    } catch (error) {
        console.error('Search error:', error);
        showError(`Failed to find hidden gems: ${error.message}`);
    }
}

async function callGeminiAPI(prompt, apiKey) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`;
    
    const requestBody = {
        contents: [{
            parts: [{
                text: prompt
            }]
        }],
        generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048,
        }
    };
    
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
    });
    
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API request failed: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        throw new Error('Invalid response from Gemini API');
    }
    
    return data.candidates[0].content.parts[0].text;
}

function parseGeminiResponse(responseText) {
    try {
        // Try to extract JSON from the response
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('No JSON found in response');
        }
        
        const jsonStr = jsonMatch[0];
        const parsed = JSON.parse(jsonStr);
        
        if (!parsed.places || !Array.isArray(parsed.places)) {
            throw new Error('Invalid places data structure');
        }
        
        // Validate and clean the places data
        const validPlaces = parsed.places.filter(place => 
            place.name && 
            place.description && 
            typeof place.uniqueness_score === 'number'
        ).map(place => ({
            name: place.name.trim(),
            description: place.description.trim(),
            uniqueness_score: Math.max(1, Math.min(10, Math.round(place.uniqueness_score)))
        }));
        
        if (validPlaces.length === 0) {
            throw new Error('No valid places found in response');
        }
        
        return validPlaces;
        
    } catch (error) {
        console.error('Parse error:', error);
        // Fallback: try to parse as a simple text response
        return parseTextResponse(responseText);
    }
}

function parseTextResponse(responseText) {
    // Fallback parser for non-JSON responses
    const lines = responseText.split('\n').filter(line => line.trim());
    const places = [];
    
    let currentPlace = null;
    
    for (const line of lines) {
        const trimmedLine = line.trim();
        
        // Skip empty lines and common prefixes
        if (!trimmedLine || trimmedLine.startsWith('Here') || trimmedLine.startsWith('Based on')) {
            continue;
        }
        
        // Look for numbered items or bullet points
        if (/^[\d\-\*\•]/.test(trimmedLine)) {
            if (currentPlace) {
                places.push(currentPlace);
            }
            
            // Extract place name and description
            const cleanLine = trimmedLine.replace(/^[\d\-\*\•\.\s]+/, '');
            const parts = cleanLine.split(':');
            
            if (parts.length >= 2) {
                currentPlace = {
                    name: parts[0].trim(),
                    description: parts.slice(1).join(':').trim(),
                    uniqueness_score: Math.floor(Math.random() * 4) + 6 // Random score 6-9
                };
            }
        }
    }
    
    if (currentPlace) {
        places.push(currentPlace);
    }
    
    if (places.length === 0) {
        throw new Error('Could not parse places from response');
    }
    
    return places.slice(0, 10); // Limit to 10 places
}

function displayResults(places) {
    hideAllSections();
    resultsDiv.classList.remove('hidden');
    
    placesList.innerHTML = '';
    
    places.forEach(place => {
        const placeElement = createPlaceElement(place);
        placesList.appendChild(placeElement);
    });
}

function createPlaceElement(place) {
    const placeDiv = document.createElement('div');
    placeDiv.className = 'place-item';
    
    // Create Google Maps search URL
    const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(place.name)}`;
    
    placeDiv.innerHTML = `
        <div class="place-name">
            <span>${escapeHtml(place.name)}</span>
            <span class="travel-score">${place.uniqueness_score}/10</span>
        </div>
        <div class="place-description">${escapeHtml(place.description)}</div>
        <a href="${mapsUrl}" target="_blank" class="maps-link">📍 View on Google Maps</a>
    `;
    
    return placeDiv;
}

function showLoading() {
    hideAllSections();
    loadingDiv.classList.remove('hidden');
    searchBtn.disabled = true;
}

function showError(message) {
    hideAllSections();
    errorMessage.textContent = message;
    errorDiv.classList.remove('hidden');
    searchBtn.disabled = false;
}

function hideAllSections() {
    loadingDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');
    resultsDiv.classList.add('hidden');
    searchBtn.disabled = false;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Handle external links
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.href.startsWith('http')) {
        e.preventDefault();
        chrome.tabs.create({ url: e.target.href });
    }
});