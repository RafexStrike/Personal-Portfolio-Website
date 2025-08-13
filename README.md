# Portfolio Website

A modern, responsive portfolio website built with React, Vite, TailwindCSS, and DaisyUI. Features a dark purple matte theme, smooth animations, and a comprehensive project showcase section.

## 🚀 Features

- Modern React with Vite for fast development and optimized builds
- TailwindCSS with DaisyUI for beautiful, responsive UI components
- Dark purple matte theme with customizable color variables
- Responsive design with mobile-first approach
- Project showcase with detailed project pages
- Interactive skill visualization using Recharts
- Contact form with EmailJS integration (to be implemented)
- Smooth scroll navigation
- SEO optimized with React Helmet
- Accessible UI components

## 🛠️ Tech Stack

- React 19
- Vite
- TailwindCSS
- DaisyUI
- React Router v6
- Recharts
- React Helmet Async
- React Scroll

## 🏗️ Installation & Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## 📝 Configuration

1. Update site configuration in `src/utils/siteConfig.js`:
   - Replace placeholder email, phone, and social media links
   - Update meta information and site URLs

2. Update project data in `src/data/projects.js`:
   - Add your own projects
   - Update screenshots and links

3. Modify skills data in `src/data/skills.js`:
   - Adjust skill categories and proficiency levels
   - Add or remove skills as needed

## 🎨 Customization

### Theme Colors
The theme colors are defined in `tailwind.config.js` and can be customized:
- `bg-dark`: #0f0b13 (Background)
- `surface`: #1a1430 (Surface/Cards)
- `primary`: #5b3e8a (Primary/Accent)
- `primary-muted`: #3f2a55 (Muted Purple)
- `accent`: #9b7fd3 (Secondary Accent)

### Typography
- The site uses Inter font by default
- Import different Google Fonts by updating `index.css`

## 📱 Responsive Design

The site is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌐 Deployment

### Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect Vite configuration
3. Deploy with default settings

### Netlify
1. Add a `netlify.toml` file:
   ```toml
   [build]
     publish = "dist"
     command = "npm run build"
   ```
2. Connect repository to Netlify
3. Deploy with build settings from `netlify.toml`

## 📋 Todo

- [ ] Implement EmailJS for contact form
- [ ] Add loading states for forms and data
- [ ] Enhance animations and transitions
- [ ] Add blog section (optional)
- [ ] Implement dark/light theme persistence
- [ ] Add tests
- [ ] Add CI/CD pipeline

## 🎯 Future Improvements

- Add a blog section
- Implement a CMS for easier content management
- Add more interactive elements and animations
- Implement a project filter system
- Add a newsletter subscription
- Enhance SEO and performance optimization

## 📄 License

MIT License - Feel free to use this template for your own portfolio!

## 🔍 Important Notes

1. Replace all placeholder content:
   - Profile image
   - Contact information
   - Social media links
   - Project details and screenshots
   - About section content

2. Before deployment:
   - Test contact form functionality
   - Verify all links work correctly
   - Check responsive design on various devices
   - Run lighthouse audit for performance
   - Update meta tags and SEO information
