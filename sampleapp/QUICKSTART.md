# Sample App Quick Reference

## 🚀 Quick Start

```bash
cd c:\s\gsd\sampleapp
npm install           # Install dependencies (already done)
npm run dev          # Start dev server
npm run build        # Create production build
```

## 📍 Access Points

- **Dev Server**: http://localhost:5174
- **Home Page**: Natural landing on first visit
- **Photography**: Click "Photography" in top nav to see 8 guides
- **Contact Form**: Click "Contact Form" in top nav to see form

## 🗂️ What Was Created

### Config Structure
```
TopNavigation.json          ← Defines 3 main sections
├── home/section.json       ← Home section  
│   └── overview/page.json  ← Home page content
├── photography/section.json ← Photography section (8 pages)
│   ├── basics/page.json
│   ├── exposure/page.json
│   ├── composition/page.json
│   ├── lighting/page.json
│   ├── focus/page.json
│   ├── color/page.json
│   ├── editing/page.json
│   └── tips/page.json
└── contactform/section.json ← Contact form section
    └── contact/page.json    ← Contact form page
```

### Code
- `src/App.tsx` - Main app with navigation + widget renderer
- `src/utils/config-loader.ts` - Loads config JSON files
- `src/types/index.ts` - TypeScript definitions
- `src/actions/custom-actions.ts` - Form actions

## 📖 Content Areas

### 🏠 Home Page
- Welcome text
- 3 cards with section descriptions
- Feature list
- Quick navigation buttons

### 📸 Photography Section (8 Pages)
1. **Basics** - Camera fundamentals and composition
2. **Exposure** - Aperture, shutter, ISO explained
3. **Composition** - Framing and layout techniques
4. **Lighting** - Golden hour and light control
5. **Focus** - Autofocus and depth of field
6. **Color** - White balance and temperature
7. **Editing** - Post-processing basics
8. **Tips** - Professional techniques

### 📝 Contact Form Features
- **Name** (required text input)
- **Email** (required email input)
- **Phone** (optional tel input)
- **Subject** (required text input)
- **Message** (required textarea)
- **Category** (dropdown with 5 options)
- **Experience** (radio group with 3 levels)
- **Interests** (6 checkboxes)
- **Newsletter** (boolean checkbox)
- **Buttons** (Clear and Submit)

## 🎨 Design Elements

- **Colors**: Fluent blue (#0078d4) for highlights
- **Layout**: Grid-based, responsive
- **Typography**: Semantic sizing (900=title, 800=h2, 700=h3)
- **Spacing**: sm/md/lg/xl gaps and padding
- **Navigation**: Sticky top nav, collapsible side nav

## 🔧 Customization Guide

### Add a New Photography Page

1. Create folder:
   ```
   src/config/photography/newpage/
   ```

2. Create `page.json`:
   ```json
   {
     "id": "new-page-id",
     "title": "Page Title",
     "path": "/photography/newpage",
     "layout": {
       "id": "root",
       "type": "stack",
       "props": { "direction": "vertical", "gap": "lg", "padding": "lg" },
       "children": [
         { "id": "h1", "type": "text", "props": { "content": "Title", "size": 900 } },
         { "id": "p1", "type": "text", "props": { "content": "Content..." } }
       ]
     }
   }
   ```

3. Update `src/config/photography/section.json`:
   ```json
   {
     "id": "newpage",
     "label": "New Page Title",
     "page": "newpage"
   }
   ```

4. Update `src/utils/config-loader.ts`:
   ```typescript
   import newPage from '../config/photography/newpage/page.json'
   pages.set('/photography/newpage', newPage as PageConfig)
   ```

### Add a New Section

1. Create folder: `src/config/newsection/`
2. Create `section.json` with pages
3. Create page folders with `page.json` files
4. Update `src/config/TopNavigation.json`
5. Import pages in config-loader.ts
6. Add routes to App.tsx if needed

### Modify Form Fields

Edit `src/config/contactform/contact/page.json`:
- Change labels, placeholders, required fields
- Add/remove input types
- Modify dropdown options
- Change grid columns
- Adjust button styling

## 📊 Content Statistics

| Section | Pages | Files |
|---------|-------|-------|
| Home | 1 | 2 |
| Photography | 8 | 9 |
| Contact Form | 1 | 2 |
| **Total** | **10** | **13** |

## 🎯 Key Concepts

### Widget Types Supported
- `stack` - Flexible box layout
- `container` - Wrapper with padding
- `grid` - Multi-column layout
- `text` - Paragraph/heading content
- `button` - Clickable button
- `form` - Form container
- `field` - Form field with label
- `input` - Text/email/tel input
- `dropdown` - Select element
- `checkbox` - Single checkbox
- `radio-group` - Radio button group

### Styling Props
- `padding`: sm, md, lg, xl
- `gap`: sm, md, lg, xl
- `direction`: vertical, horizontal
- `columns`: number for grid
- `appearance`: primary (blue), secondary (gray)

### Page Structure
```json
{
  "id": "unique-page-id",
  "title": "Page Title",
  "path": "/section/page",
  "layout": {
    "id": "root",
    "type": "stack|container|grid",
    "props": { /* layout options */ },
    "children": [ /* nested widgets */ ]
  }
}
```

## 🚨 Troubleshooting

### Page not showing
- Check section.json includes the page
- Verify config-loader.ts imports the page
- Check path format is correct

### Navigation not working
- Verify section and page IDs match
- Check TopNavigation.json is correct
- Look at browser console for errors

### Styles look wrong
- Check renderWidget function for widget type
- Verify props are in JSON
- Try adjusting padding/gap values

### Build fails
- Clear node_modules: `rm -r node_modules && npm install`
- Check TypeScript errors: `npm run build`
- Verify all imports in config-loader.ts exist

## 📚 File Locations

| Purpose | Location |
|---------|----------|
| Config | `src/config/` |
| App logic | `src/App.tsx` |
| Config loader | `src/utils/config-loader.ts` |
| Actions | `src/actions/custom-actions.ts` |
| Types | `src/types/index.ts` |
| Home | `index.html` |
| Build output | `dist/` |

## 🔗 Running Locally

The app is currently running at **http://localhost:5174**

To restart:
```bash
cd c:\s\gsd\sampleapp
npm run dev
```

To stop: Press `Ctrl+C` in the terminal

## 💾 Production Deployment

```bash
npm run build
# Output: dist/ folder
# Deploy to: Vercel, Netlify, GitHub Pages, etc.
```

The production build is optimized with:
- Minified CSS/JS
- Gzip compression
- Tree-shaking
- Code splitting

---

**Built with FluentReactor** - Zero-React-Component, Pure JSON UI Framework
