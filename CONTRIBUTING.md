# Contributing to Portfolio Template

First off, thank you for considering contributing to Portfolio Template! 🎉

It's people like you that make Portfolio Template such a great tool for developers worldwide.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Style Guidelines](#style-guidelines)
- [Issue Guidelines](#issue-guidelines)

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of:
- Age, body size, disability, ethnicity
- Gender identity and expression
- Level of experience, nationality
- Personal appearance, race, religion
- Sexual identity and orientation

### Our Standards

**Positive behavior includes:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

**Unacceptable behavior includes:**
- Trolling, insulting/derogatory comments, and personal attacks
- Public or private harassment
- Publishing others' private information without permission
- Other conduct which could reasonably be considered inappropriate

## How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates.

**When submitting a bug report, include:**
- Clear, descriptive title
- Steps to reproduce the behavior
- Expected behavior vs actual behavior
- Screenshots if applicable
- Browser/device information
- Any relevant code snippets

**Bug Report Template:**
```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- Browser: [e.g. Chrome, Safari]
- Version: [e.g. 22]
- Device: [e.g. iPhone6, Desktop]
```

### 💡 Suggesting Enhancements

Enhancement suggestions are welcome! Please provide:
- Clear, descriptive title
- Detailed description of the proposed feature
- Explain why this enhancement would be useful
- Consider including mockups or examples

**Enhancement Template:**
```markdown
**Is your feature request related to a problem?**
A clear description of what the problem is.

**Describe the solution you'd like**
A clear description of what you want to happen.

**Describe alternatives you've considered**
Any alternative solutions or features.

**Additional context**
Add any other context or screenshots.
```

### 🔧 Code Contributions

1. **Fork the repository**
2. **Create a feature branch** from `main`
3. **Make your changes**
4. **Test your changes thoroughly**
5. **Submit a pull request**

## Development Setup

### Prerequisites
- Git
- Modern web browser
- Text editor/IDE
- Basic knowledge of HTML, CSS, JavaScript

### Setup Steps

1. **Fork and clone the repository:**
```bash
git clone https://github.com/yourusername/portfolio-template.git
cd portfolio-template
```

2. **Create a new branch:**
```bash
git checkout -b feature/your-feature-name
```

3. **Make your changes:**
- Edit the relevant files
- Test in multiple browsers
- Ensure responsive design works

4. **Test your changes:**
- Open `portfolio.html` in browser
- Test on mobile devices
- Verify download feature works
- Check all animations and interactions

5. **Commit and push:**
```bash
git add .
git commit -m "Add: descriptive commit message"
git push origin feature/your-feature-name
```

## Pull Request Process

### Before Submitting
- [ ] Code follows the project's style guidelines
- [ ] Changes have been tested in multiple browsers
- [ ] Responsive design has been verified
- [ ] No console errors or warnings
- [ ] Documentation updated if necessary

### PR Requirements
1. **Descriptive title and description**
2. **Reference related issues** (if any)
3. **Include screenshots** for UI changes
4. **List changes made**
5. **Mention any breaking changes**

### PR Template
```markdown
## Description
Brief description of changes made.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested on Chrome
- [ ] Tested on Firefox
- [ ] Tested on Safari
- [ ] Tested on mobile devices
- [ ] Download feature works
- [ ] No console errors

## Screenshots
Include screenshots of changes (if applicable).

## Additional Notes
Any additional information or context.
```

## Style Guidelines

### HTML
- Use semantic HTML5 elements
- Maintain proper indentation (2 spaces)
- Include appropriate alt attributes for images
- Use descriptive class and ID names

```html
<!-- Good -->
<section class="hero-section">
  <h1 class="hero-title">Welcome</h1>
  <img src="profile.jpg" alt="Profile photo of John Doe">
</section>

<!-- Avoid -->
<div class="section1">
  <h1 class="title">Welcome</h1>
  <img src="profile.jpg">
</div>
```

### CSS
- Use CSS custom properties for colors
- Mobile-first responsive design
- Consistent naming conventions (kebab-case)
- Group related properties together

```css
/* Good */
.hero-section {
  /* Layout */
  display: flex;
  flex-direction: column;
  
  /* Sizing */
  min-height: 100vh;
  padding: 2rem;
  
  /* Visual */
  background: var(--primary-color);
  border-radius: 8px;
  
  /* Animation */
  transition: all 0.3s ease;
}
```

### JavaScript
- Use modern ES6+ syntax
- Add comments for complex logic
- Use descriptive variable and function names
- Handle errors appropriately

```javascript
// Good
const portfolioDownloader = {
  async generateFiles() {
    try {
      const files = await this.createFileBundle();
      return files;
    } catch (error) {
      console.error('Failed to generate files:', error);
      throw error;
    }
  }
};

// Avoid
var pd = {
  genFiles: function() {
    // code without error handling
  }
};
```

### Git Commits
Follow the conventional commit format:

```
type(scope): description

feat(download): add theme selection feature
fix(mobile): resolve navigation menu issue
docs(readme): update installation instructions
style(css): improve button hover effects
refactor(js): optimize scroll handling
```

**Types:**
- `feat`: New features
- `fix`: Bug fixes
- `docs`: Documentation changes
- `style`: Code formatting (not CSS)
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance tasks

## Issue Guidelines

### Before Creating an Issue
- Search existing issues for duplicates
- Check if it's already fixed in latest version
- Gather all necessary information

### Issue Labels
We use the following labels:
- `bug` - Something isn't working
- `enhancement` - New feature or request
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention needed
- `question` - Further information requested
- `wontfix` - This will not be worked on

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- GitHub's contributor graph

## Questions?

Don't hesitate to ask questions:
- Open a discussion on GitHub
- Comment on relevant issues
- Reach out to maintainers

## Thank You! 🙏

Your contributions help make this project better for everyone. Whether it's:
- Reporting bugs
- Suggesting features
- Writing code
- Improving documentation
- Helping other users

Every contribution matters and is appreciated!

---

**Happy Contributing! 🚀**
