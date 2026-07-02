# 😂 Random Joke Generator

A fun and interactive web application that fetches random jokes from an external API and displays them beautifully.

## 🌟 Features

- ✅ Fetch random jokes with a single click
- ✅ Beautiful, responsive UI
- ✅ Share jokes with friends (copy to clipboard)
- ✅ Error handling and loading states
- ✅ Works on desktop and mobile devices
- ✅ Powered by Random Joke API

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (to fetch jokes from API)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Zoraraa/joke-generator.git
cd joke-generator
```

2. Open `index.html` in your browser:
   - Double-click the file, OR
   - Use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx http-server
     ```

3. Visit `http://localhost:8000` in your browser

## 📖 Usage

1. Click the **"Get Random Joke"** button to fetch a new joke
2. Click **"Share Joke"** to copy the joke to your clipboard
3. Share with friends and enjoy! 😄

## 🔌 API Used

- **[Random Joke API](https://random-joke-api.herokuapp.com/)**
  - Free, no authentication required
  - Returns setup/punchline format
  - Fast and reliable

## 📁 Project Structure

```
joke-generator/
├── index.html       # Main HTML structure
├── style.css        # Styling and animations
├── script.js        # JavaScript logic and API calls
├── README.md        # This file
└── .gitignore       # Git ignore file
```

## 🎨 Customization

### Change API
Replace the `API_URL` in `script.js`:
```javascript
// Current (Setup/Punchline format)
const API_URL = 'https://random-joke-api.herokuapp.com/jokes/random';

// Alternative: Official Joke API
const API_URL = 'https://official-joke-api.appspot.com/random_joke';

// Alternative: JokeAPI (more categories)
const API_URL = 'https://v2.jokeapi.dev/joke/Any?safe-mode';
```

### Change Colors
Edit the gradient in `style.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## 🛠️ Technologies Used

- HTML5
- CSS3 (Flexbox, Animations)
- JavaScript (ES6+, Async/Await)
- Fetch API

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to fork and submit pull requests.

## 🐛 Issues

If you encounter any bugs or have feature requests, please open an issue.

## 👨‍💻 Author

Created with ❤️ by Zoraraa

## 📞 Support

Need help? Check out:
- [Random Joke API Docs](https://random-joke-api.herokuapp.com/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

**Happy joking! 😂**