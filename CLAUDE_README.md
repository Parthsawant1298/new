# Claude Code in FRA Project

Claude Code is now installed and ready to use in your FRA (Forest Rights Act) project!

## 🚀 Quick Start (Windows)

### ✅ **Recommended: Use VS Code Terminal**
1. Open VS Code in your project folder
2. Open integrated terminal: `Ctrl + ` ` (backtick)
3. Type `claude` and press Enter
4. Start asking questions!

### Alternative Methods:
- **Git Bash**: `claude` (if you have Git installed)
- **Windows Terminal**: `claude`
- **Batch file**: Double-click `run_claude.bat` (shows instructions)

## ⚠️ Windows PowerShell Limitation
Claude Code's interactive mode doesn't work perfectly in PowerShell due to raw mode limitations. **Use VS Code's integrated terminal instead** for the best experience.

## 💡 What Claude Code Can Do

Claude Code is an AI-powered coding assistant that can help you with:

- **Code Analysis**: Understand and explain your codebase
- **Bug Fixing**: Identify and fix issues in your code
- **Feature Development**: Help implement new features
- **Code Review**: Review and suggest improvements
- **Documentation**: Generate documentation and comments
- **Testing**: Help write and debug tests
- **Refactoring**: Suggest code improvements

## 📝 Example Usage

```bash
# Ask questions about your code
claude "How does the OCR processing work in my Flask service?"

# Get help with specific files
claude "Review the forest officer dashboard component"

# Debug issues
claude "Why is the CORS error happening in my Next.js app?"

# Get coding help
claude "How can I optimize this React component?"
```

## 🔧 Project Context

Claude Code has access to your entire FRA project including:
- Next.js React frontend
- Flask OCR service
- Python virtual environment
- All your components and pages

## 📚 Useful Commands

```bash
claude --help          # Show all available options
claude --version       # Check version (1.0.111)
/help                  # Get help within Claude
/status               # Check your current setup
```

## 🎯 Tips for Best Results

- **Be specific** in your questions for better answers
- Include **file names** or **function names** when asking about specific code
- Claude Code works best with **clear, focused questions**
- It can see your **entire codebase** and understand the context
- Use **VS Code terminal** for the best interactive experience

## 🛠️ Troubleshooting

If Claude Code doesn't start:
1. Make sure you're in VS Code's integrated terminal
2. Try: `claude --version` first
3. Check that npm global path is in your PATH

Happy coding with Claude! 🤖✨