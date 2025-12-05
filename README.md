# Student Learning Quiz App

A web-based Quiz Application designed for student learning enhancement. This app features a clean, premium Navy Blue and White interface, comes pre-loaded with 20 questions, and includes a built-in editor for managing quiz content.

## Features

### 🎓 Quiz Experience
- **20 Questions**: Pre-loaded with a diverse set of general knowledge questions.
- **Interactive Interface**: Instant feedback on answers (Green for correct, Red for wrong).
- **Progress Tracking**: Visual progress bar and real-time score display.
- **Results Summary**: Detailed breakdown of performance including:
  - Final Percentage
  - Total Correct Answers
  - Total Wrong Answers

### ✏️ Content Management (Editor)
- **Add/Edit/Delete**: Fully functional editor to customize the question bank.
- **Persistent Storage**: Custom questions are saved automatically to the browser's LocalStorage.
- **Reset Capability**: Easily restore the default set of 20 questions at any time.

### 🎨 Design
- **Theme**: Professional Navy Blue (`#001f3f`) and White palette.
- **Responsive**: Optimized for both desktop and mobile devices.
- **Modern UI**: Uses the 'Inter' font family, smooth transitions, and card-based layout.

## Technologies Used
- **HTML5**: Semantic structure.
- **CSS3**: Custom styling with CSS Variables and Flexbox/Grid.
- **JavaScript (ES6+)**: Logic for state management, DOM manipulation, and LocalStorage.

## How to Use
1. **Open the App**: Simply open `index.html` in any modern web browser.
2. **Start Quiz**: Click the "Start Quiz" button on the welcome screen.
3. **Edit Questions**: Click the pencil icon in the top-right corner of the header to enter the editor mode.

## Project Structure
```
Quizzapp/
├── index.html      # Main application file
├── style.css       # Styles and theme definitions
├── script.js       # App logic and data management
└── README.md       # Project documentation
```

## Customization
To change the default questions permanently, edit the `defaultQuestions` array in `script.js`.
