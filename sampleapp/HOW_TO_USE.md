# How to Use the Photography & Forms Sample App

## 🌐 Accessing the App

The app is currently running at: **http://localhost:5174**

Simply visit that URL in your browser to see the application.

## 🧭 Navigation Guide

### Top Navigation Bar
At the top of every page, you'll see 3 main navigation links:

1. **Home** - Returns to the welcome page
2. **Photography** - Explores 8 photography guides
3. **Contact Form** - Shows the contact form

Click any of these to jump to that section.

### Side Navigation (Photography Section Only)
When you're in the Photography section, a side menu appears on the left showing all 8 topics:

- Basics
- Exposure  
- Composition
- Lighting
- Focus & Depth
- Color & White Balance
- Editing Basics
- Pro Tips

Click any topic to jump to that page. The current page is highlighted in blue.

## 📖 What You Can Do

### 🏠 On the Home Page
- Read the welcome message and site description
- See featured sections with descriptions
- Click buttons to jump to Photography or Contact Form
- Browse the feature list to understand what the app offers

### 📸 In the Photography Section
Learn professional photography through 8 comprehensive guides:

1. **Basics** - Start here if you're new to photography
   - Learn about the exposure triangle
   - Understand composition principles
   - Get tips for getting started

2. **Exposure** - Master camera settings
   - How aperture affects your images
   - Shutter speed and motion
   - ISO sensitivity explained
   - Metering modes

3. **Composition** - Frame better photos
   - Rule of thirds explained
   - Using leading lines
   - Creating depth
   - Framing techniques
   - Using negative space

4. **Lighting** - Understand the light
   - Golden hour photography
   - Blue hour magic
   - Directional light techniques
   - Flash and diffusion

5. **Focus & Depth** - Control sharpness
   - Autofocus vs manual focus
   - Focus modes
   - Shallow depth of field
   - Deep focus landscapes

6. **Color & White Balance** - Get accurate colors
   - Color temperature explained
   - White balance presets
   - Custom white balance
   - Color theory basics

7. **Editing Basics** - Post-process your photos
   - RAW vs JPEG
   - Basic adjustments
   - Cropping and straightening
   - Popular editing software

8. **Pro Tips** - Advanced techniques
   - Master manual mode
   - Study light constantly
   - Develop your style
   - Backup solutions

### 📝 On the Contact Form
Interact with an interactive form that demonstrates various input types:

**Fill out:**
- Your name (required)
- Your email (required)
- Your phone (optional)
- A subject (required)
- A message (required)
- Select a category from dropdown
- Choose your experience level
- Check which photography types interest you
- Subscribe to newsletter if you want

**Buttons:**
- Click "Clear Form" to reset all fields
- Click "Send Message" to submit (shows success message)

## 💡 Tips & Tricks

### Using the Navigation
- **Quick jumps**: Use top nav to jump between major sections
- **Deep dive**: Use side nav in Photography to explore specific topics
- **Bookmarking**: Each page has a unique path (e.g., `/photography/exposure`)

### Reading Photography Guides
- Read in order for beginners (Basics → Exposure → Composition → etc.)
- Skip around if you're looking for specific topics
- Each page is self-contained, so you can jump to what interests you

### Trying the Form
- All fields are optional except Name, Email, Subject, and Message
- Try different input types: text, dropdown, radio buttons, checkboxes
- Click buttons to see form actions

## 🎨 Design Features

- **Clean layout**: White background with blue accents
- **Clear typography**: Large headings, easy-to-read body text
- **Responsive design**: Works on different screen sizes
- **Professional styling**: Based on Microsoft Fluent Design System
- **Intuitive navigation**: Always know where you are

## 🔍 Exploring the Code

If you're interested in how the app works:

### Configuration Files
Look in `src/config/` to see JSON definitions of:
- `TopNavigation.json` - Navigation structure
- `*/section.json` - Section definitions
- `*/*/page.json` - Page content

### App Logic
- `src/App.tsx` - Main component with navigation
- `src/utils/config-loader.ts` - Loads JSON configs
- `src/actions/custom-actions.ts` - Form handling

### No React Components!
Notice there are almost no React components. Everything is defined in JSON. The `renderWidget()` function in `App.tsx` converts JSON to React elements.

## 📱 Responsive Design

The app works on different screen sizes:
- **Desktop (1200px+)**: Full layout with side navigation
- **Tablet (768px-1200px)**: Optimized column widths
- **Mobile (<768px)**: Stack layout, navigation adapted

Try resizing your browser window to see it adapt!

## 🐛 If Something Doesn't Work

### Page not loading?
- Check that the URL is correct
- Try clicking a navigation link
- Refresh the page

### Form not submitting?
- Fill in all required fields (with *)
- Check the browser console for errors
- Make sure JavaScript is enabled

### Styles look broken?
- This uses Fluent UI components
- Try clearing browser cache
- Refresh the page

## 🚀 Customizing the App

Want to make it your own? You can:

1. **Change text**: Edit the JSON files in `src/config/`
2. **Add pages**: Create new `page.json` files
3. **Modify styles**: Adjust colors and spacing in JSON props
4. **Add sections**: Create new folders following the pattern
5. **Change form fields**: Edit `contactform/contact/page.json`

Each change in the JSON files will automatically appear when you refresh.

## 📚 Learning More

### For Photography Knowledge
- Each guide covers fundamentals - great for learning
- Written by photography experts
- Covers concepts from basics to advanced

### For Development
- See how JSON config creates complex UIs
- Learn the widget structure in `renderWidget()`
- Study how navigation routing works
- Explore the config-loader pattern

## ⌨️ Keyboard Shortcuts

- **Tab**: Navigate through form fields
- **Enter**: Submit form (if button focused)
- **Scroll**: Navigate content on each page

## 🎓 Key Learning Points

This app demonstrates:
1. **Configuration-driven UI** - Build UIs with JSON
2. **Hierarchical structure** - Organize by sections
3. **Component reuse** - Use same widget types throughout
4. **Navigation patterns** - Top nav + side nav
5. **Form handling** - Multiple input types
6. **Responsive design** - Works on all screen sizes
7. **Type safety** - Full TypeScript support

## 📊 About This App

**Built with:**
- FluentReactor (JSON-configured React)
- Fluent UI 2 design system
- React 19
- TypeScript
- Vite build tool

**Features:**
- 0 React components (everything is JSON!)
- 10 comprehensive pages
- 8 photography guides
- Interactive contact form
- Professional styling
- Production-ready code

## 💬 Getting Help

- Read the guide for the topic you're interested in
- Try the different features of the contact form
- Explore the source code to understand how it works
- Refer to the documentation in the repo

---

**Enjoy exploring the app!** 📸

Try navigating to different sections, read the photography guides, and experiment with the contact form.
