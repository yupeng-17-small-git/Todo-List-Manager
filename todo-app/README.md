# 📝 Simple Todo List

A clean and intuitive todo list web application built with pure HTML, CSS, and JavaScript. Stay organized and productive with this feature-rich task management tool.

## ✨ Features

- **Add Todo Items** - Quickly add new tasks with a simple form
- **Mark as Complete** - Toggle todos between completed and incomplete states
- **Edit Todos** - Double-click or use the edit button to modify existing tasks
- **Delete Todos** - Remove individual tasks or clear all completed ones
- **Smart Filtering** - View all todos, only active ones, or completed tasks
- **Local Storage** - Your todos persist between browser sessions
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Keyboard Shortcuts** - Efficient navigation with keyboard support
- **Real-time Stats** - Track your progress with live counters
- **Error Handling** - Graceful error messages and validation

## 🚀 Getting Started

### Prerequisites
No installation required! This is a pure frontend application that runs in any modern web browser.

### Running the Application

1. **Download or clone** the project files
2. **Open `index.html`** in your web browser
3. **Start organizing** your tasks!

#### Alternative: Local Server (Optional)
```bash
# If you prefer running on a local server
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Then open http://localhost:8000 in your browser
```

## 🎯 How to Use

### Adding Todos
1. Type your task in the input field
2. Press **Enter** or click the **Add** button
3. Your todo appears at the top of the list

### Managing Todos
- **Complete/Uncomplete**: Click the circle checkbox next to any todo
- **Edit**: Click the ✏️ edit button or double-click the todo text
- **Delete**: Click the 🗑️ delete button
- **Filter**: Use "All", "Active", or "Completed" buttons to filter your view
- **Clear Completed**: Remove all completed todos at once

### Keyboard Shortcuts
- **Enter**: Add new todo (when input is focused)
- **Ctrl/Cmd + Enter**: Quick submit in any form
- **Escape**: Close edit modal

## 🏗️ Tech Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with flexbox, grid, and animations
- **Vanilla JavaScript** - ES6+ features, no external dependencies
- **Local Storage API** - Data persistence
- **Responsive Design** - Mobile-first approach

## 📱 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🧪 Testing

The application includes a comprehensive test suite to ensure reliability.

### Running Tests
1. Open `test.html` in your browser
2. Click "Run All Tests" to execute the test suite
3. View detailed results and statistics

### Test Coverage
- Todo creation and validation
- Toggle completion status
- Edit and delete operations
- Filtering functionality
- Local storage persistence
- Error handling scenarios
- Statistics calculation

## 🎨 Customization

### Styling
Modify `styles.css` to customize:
- Colors and themes
- Typography and spacing
- Animation effects
- Responsive breakpoints

### Functionality
Extend `script.js` to add:
- Due dates
- Priority levels
- Categories/tags
- Export/import features
- Sync with external services

## 📁 Project Structure

```
todo-app/
├── index.html          # Main application page
├── styles.css          # All styling and responsive design
├── script.js           # Application logic and functionality
├── test.html           # Test suite and validation
└── README.md           # Project documentation
```

## 🔧 Features in Detail

### Data Persistence
- Uses browser's Local Storage API
- Automatic save on every change
- Graceful fallback if storage is unavailable

### Error Handling
- Input validation (empty, too long)
- Storage error recovery
- User-friendly error messages
- Console logging for debugging

### Responsive Design
- Mobile-first CSS approach
- Touch-friendly interface
- Optimized for all screen sizes
- Accessible color contrast

### Accessibility
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly
- High contrast mode support

## 🐛 Troubleshooting

### Common Issues

**Todos not saving between sessions?**
- Check if Local Storage is enabled in your browser
- Ensure you're not in incognito/private mode
- Clear browser cache and try again

**App not loading properly?**
- Ensure all files are in the same directory
- Check browser console for error messages
- Try opening in a different browser

**Styles not appearing correctly?**
- Verify `styles.css` is in the same folder as `index.html`
- Check for browser caching issues (hard refresh: Ctrl+F5)

## 🤝 Contributing

This is a learning project, but improvements are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

## 🙏 Acknowledgments

- Inspired by TodoMVC project
- Icons from Unicode emoji set
- Modern CSS techniques from MDN Web Docs
- Testing patterns from JavaScript testing best practices

---

**Happy task managing! 🎉**

If you find this helpful, please consider giving it a star ⭐