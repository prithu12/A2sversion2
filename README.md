# AARNA Secure Services - React Website

A modern, responsive React.js website for AARNA Secure Services showcasing security, facility management, and infrastructure services.

## Features

- **Responsive Design**: Mobile-first approach with full responsiveness across all devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Sticky Header**: Navigation stays accessible while scrolling
- **Hero Slider**: Auto-playing image slider with smooth transitions
- **Service Sections**: Detailed presentation of all service categories
- **Gallery**: Interactive image gallery with lightbox
- **Client Showcase**: Animated carousel of client logos
- **Contact Modal**: User-friendly contact form with validation
- **Smooth Scrolling**: Navigate between sections seamlessly
- **SEO Friendly**: Optimized for search engines

## Technologies Used

- React 18
- React Icons
- CSS3 with modern features (Grid, Flexbox, Animations)
- JavaScript ES6+

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd d:\AARNA
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

## Project Structure

```
d:\AARNA\
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── Hero.js
│   │   ├── Hero.css
│   │   ├── Services.js
│   │   ├── Services.css
│   │   ├── WhyUs.js
│   │   ├── WhyUs.css
│   │   ├── Gallery.js
│   │   ├── Gallery.css
│   │   ├── Clients.js
│   │   ├── Clients.css
│   │   ├── Footer.js
│   │   ├── Footer.css
│   │   ├── ContactModal.js
│   │   └── ContactModal.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Components

### Header
- Sticky navigation bar
- Top bar with contact information
- Mobile-responsive menu
- Smooth scroll to sections

### Hero
- Auto-playing image slider
- Navigation arrows and dots
- Call-to-action buttons
- Fully responsive

### Services
- Three main service categories
- Icon-based cards
- Detailed service lists
- Hover effects

### WhyUs
- Six key features
- Icon-based layout
- Card hover animations
- Gradient accents

### Gallery
- Grid-based layout
- Lightbox functionality
- Hover effects
- Responsive columns

### Clients
- Auto-scrolling carousel
- 30+ client logos
- Infinite loop effect
- Pause on hover

### Footer
- Four-column layout
- Quick links
- Contact information
- Social media links
- Copyright information

### ContactModal
- Form validation
- Required fields
- Success message
- Mobile-friendly

## Customization

### Colors
Edit the CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #f2382c;
  --secondary-color: #dc2618;
  --dark-color: #25272d;
  --text-color: #565a61;
  --light-bg: #f7f7f8;
  --white: #ffffff;
  --accent-blue: #002061;
  --accent-red: #8a0000;
}
```

### Adding Images
Replace placeholder content in components with actual images:
- Hero slider images in `Hero.js`
- Gallery images in `Gallery.js`
- Client logos in `Clients.js`

### Contact Form
Update the form submission logic in `ContactModal.js` to integrate with your backend API.

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Deployment

The build can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static hosting service

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance Features

- Lazy loading ready
- Optimized animations
- Minimal re-renders
- CSS-based animations
- Efficient event handlers

## Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus indicators
- Screen reader friendly

## Responsive Breakpoints

- Mobile: < 480px
- Tablet: 481px - 768px
- Desktop: > 768px

## Future Enhancements

- [ ] Add actual images
- [ ] Integrate backend API for contact form
- [ ] Add blog section
- [ ] Implement testimonials
- [ ] Add search functionality
- [ ] Multi-language support
- [ ] Dark mode toggle

## Support

For questions or issues, contact:
- Email: info@a2sindia.in
- Phone: +91 123 456 7890

## License

© 2024 AARNA Secure Services. All Rights Reserved.

---

**Note**: Remember to add actual images and update placeholder content before deploying to production.
