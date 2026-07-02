// API Configuration
const API_URL = 'https://random-joke-api.herokuapp.com/jokes/random';

// DOM Elements
const jokeText = document.getElementById('jokeText');
const getJokeBtn = document.getElementById('getJokeBtn');
const shareBtn = document.getElementById('shareBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');

// Current joke storage
let currentJoke = '';

// Event Listeners
getJokeBtn.addEventListener('click', fetchJoke);
shareBtn.addEventListener('click', shareJoke);

// Fetch joke from API
async function fetchJoke() {
    // Reset UI
    hideError();
    jokeText.textContent = '';
    currentJoke = '';
    
    // Show loading state
    loading.style.display = 'block';
    getJokeBtn.disabled = true;
    shareBtn.disabled = true;
    
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Format the joke
        if (data.setup && data.punchline) {
            currentJoke = `${data.setup}\n\n${data.punchline}`;
        } else {
            currentJoke = data.joke || 'No joke available';
        }
        
        // Display joke with animation
        displayJoke(currentJoke);
        
    } catch (err) {
        console.error('Error fetching joke:', err);
        showError('Oops! Could not fetch a joke. Please try again.');
        jokeText.textContent = '😅 Failed to load joke. Check your internet connection!';
    } finally {
        // Hide loading state
        loading.style.display = 'none';
        getJokeBtn.disabled = false;
        shareBtn.disabled = !currentJoke;
    }
}

// Display joke with animation
function displayJoke(joke) {
    jokeText.style.opacity = '0';
    setTimeout(() => {
        jokeText.textContent = joke;
        jokeText.style.transition = 'opacity 0.5s ease-in';
        jokeText.style.opacity = '1';
    }, 100);
}

// Share joke functionality
function shareJoke() {
    if (!currentJoke) return;
    
    const shareText = `😂 Check out this joke:\n\n${currentJoke}\n\n🔗 Get more jokes: https://github.com/Zoraraa/joke-generator`;
    
    // Try native share API
    if (navigator.share) {
        navigator.share({
            title: 'Random Joke',
            text: shareText
        }).catch(err => console.log('Share cancelled:', err));
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            alert('✅ Joke copied to clipboard!');
        }).catch(() => {
            alert('Could not copy to clipboard');
        });
    }
}

// Error handling
function showError(message) {
    errorMessage.textContent = message;
    error.style.display = 'block';
}

function hideError() {
    error.style.display = 'none';
}

// Load initial joke on page load
window.addEventListener('load', () => {
    getJokeBtn.click();
});