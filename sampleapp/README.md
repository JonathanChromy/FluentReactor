# Photography & Forms Sample App

A beautiful, feature-rich sample application built with the FluentReactor framework that demonstrates:

- **Multi-section navigation** with top navigation and side navigation
- **8 comprehensive photography guides** covering all aspects of photography
- **Interactive contact form** showcasing various form controls
- **Hierarchical JSON configuration** for maintainable structure
- **Fluent UI 2 design system** for professional styling

## What's Inside

### 📸 Photography Section
Learn photography basics through 8 comprehensive guides:

1. **Basics** - Camera fundamentals and composition rules
2. **Exposure** - Aperture, shutter speed, and ISO explained
3. **Composition** - Rule of thirds, leading lines, and framing
4. **Lighting** - Golden hour, blue hour, and directional light
5. **Focus & Depth** - Autofocus, manual focus, and DOF control
6. **Color & White Balance** - Temperature, presets, and creative use
7. **Editing Basics** - RAW vs JPEG, adjustments, and retouching
8. **Pro Tips** - Advanced techniques and professional practices

### 📝 Contact Form
An interactive form demonstrating FluentReactor capabilities:

- Text inputs for name, email, and subject
- Textarea for longer messages
- Dropdown for category selection
- Radio group for experience level
- Multiple checkboxes for interests
- Newsletter subscription checkbox
- Form submission with validation

### 🏠 Home Page
Welcome page with overview of the site and quick navigation to main sections.

## Project Structure

```
sampleapp/
├── src/
│   ├── config/              # Hierarchical JSON configuration
│   │   ├── TopNavigation.json
│   │   ├── home/
│   │   │   ├── section.json
│   │   │   └── overview/page.json
│   │   ├── photography/
│   │   │   ├── section.json
│   │   │   ├── basics/page.json
│   │   │   ├── exposure/page.json
│   │   │   ├── composition/page.json
│   │   │   ├── lighting/page.json
│   │   │   ├── focus/page.json
│   │   │   ├── color/page.json
│   │   │   ├── editing/page.json
│   │   │   └── tips/page.json
│   │   ├── contactform/
│   │   │   ├── section.json
│   │   │   └── contact/page.json
│   ├── utils/
│   │   └── config-loader.ts    # Loads and assembles configuration
│   ├── actions/
│   │   └── custom-actions.ts   # Form submission and actions
│   ├── types/
│   │   └── index.ts            # TypeScript definitions
│   ├── App.tsx                 # Main application component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Configuration System

The app uses a **hierarchical JSON configuration** pattern:

1. **TopNavigation.json** - Defines top-level navigation items and sections
2. **section.json** - Defines navigation items within each section
3. **page.json** - Defines the actual page layout and content

This structure keeps everything organized and easy to maintain.

## Getting Started

### Installation

```bash
cd sampleapp
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5174` to see the app.

### Production Build

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Key Features

### ✨ Navigation
- **Top Navigation**: Quick access to Home, Photography, and Contact Form
- **Side Navigation**: In Photography section, 8 pages covering different topics
- **Path-based routing**: URLs reflect current section and page

### 🎨 Layout System
- **Stack**: Vertical or horizontal layouts with gap control
- **Grid**: Multi-column layouts for cards and content
- **Container**: Wrapper with padding and borders
- **Responsive**: Adapts to different screen sizes

### 📋 Form Elements
- **Input**: Text fields with types (text, email, tel, etc.)
- **Textarea**: Multi-line text input
- **Dropdown**: Select from options
- **Radio Group**: Single-choice selection
- **Checkbox**: Multiple selections
- **Form**: Container with submission handling

### 🔧 Widget Rendering
The app includes a flexible widget renderer that supports:

- Text rendering with size variants
- Button styling
- Form controls
- Layout primitives
- Custom styling and props

## Configuration Format

Pages are defined in JSON with a simple, readable format:

```json
{
  "id": "page-id",
  "title": "Page Title",
  "path": "/section/page",
  "layout": {
    "id": "root",
    "type": "stack",
    "props": {
      "direction": "vertical",
      "gap": "lg",
      "padding": "lg"
    },
    "children": [
      {
        "id": "heading",
        "type": "text",
        "props": {
          "content": "Welcome!",
          "size": 900
        }
      }
    ]
  }
}
```

## Extending the App

### Adding a New Photography Page

1. Create a new folder in `src/config/photography/{topic}/`
2. Add `page.json` with your content
3. Update `src/config/photography/section.json` to include the new page
4. Rebuild and the navigation will automatically include it

### Customizing Styles

Styles are defined inline in the `renderWidget` function in `App.tsx`. You can:
- Change colors, spacing, and fonts
- Add new widget types
- Modify layout algorithms
- Add CSS classes for global styling

### Adding New Sections

1. Create a new folder in `src/config/{section}/`
2. Add `section.json` and page folders
3. Update `TopNavigation.json` to include the new section
4. Add pages to your section
5. Update `src/utils/config-loader.ts` to import new pages

## Technologies Used

- **React 19** - UI library
- **TypeScript** - Type safety
- **Fluent UI 2** - Design system
- **Vite** - Build tool and dev server

## Best Practices

1. **Keep JSON clean**: Use consistent formatting and structure
2. **Organize by section**: Mirror your navigation structure in file organization
3. **Reuse components**: Use the same widget types for consistency
4. **Document complex pages**: Add comments explaining layout decisions
5. **Test responsiveness**: Check on different screen sizes

## Tips & Tricks

- **Navigation**: Click top nav items to switch sections, click side nav items to navigate within photography
- **Configuration reuse**: Define common layouts once and reference them
- **Custom actions**: Add more actions in `src/actions/custom-actions.ts`
- **Performance**: Consider code-splitting for large configuration files

## Troubleshooting

### Page not showing up
- Check that `section.json` includes the page
- Verify the page ID matches in both section and page configs
- Make sure `config-loader.ts` imports the page JSON

### Navigation not working
- Check that path format is `/{section}/{page}`
- Verify section and page IDs match exactly
- Look at browser console for errors

### Styles not applying
- Check `renderWidget` function for the widget type
- Verify props are passed correctly in JSON
- Try adding inline styles directly to test

## Future Enhancements

- [ ] Dark mode theme toggle
- [ ] Search functionality
- [ ] PDF export for guides
- [ ] User submissions/ratings
- [ ] Image galleries
- [ ] Video tutorials
- [ ] Advanced editing tool

## Contributing

Feel free to extend this sample app with new sections, pages, and features!

## License

MIT

---

**Built with FluentReactor - JSON-configured React UI Framework**
