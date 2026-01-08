# High Fashion Agency Website

A modern, minimal, high-fashion agency website inspired by The Society Management, featuring clean design, responsive layouts, and MediaSlide integration for talent galleries.

## Features

- **Modern Design**: Minimalist, luxury aesthetic with elegant typography
- **Responsive**: Fully responsive design for desktop, tablet, and mobile
- **Performance**: Optimized for fast loading and smooth interactions
- **MediaSlide Integration**: Ready for MediaSlide API integration for galleries
- **SEO-Friendly**: Semantic HTML structure and proper meta tags
- **Accessible**: ARIA labels and keyboard navigation support

## Pages

- **Home** (`index.html`): Hero section with featured profiles and categories
- **Profiles** (`profiles.html`): Grid layout of talent with MediaSlide galleries
- **About** (`about.html`): Editorial layout with agency story and team
- **Contact** (`contact.html`): Contact form and agency information
- **Get Scouted** (`get-scouted.html`): Model submission form with file upload

## Technology Stack

- **HTML5**: Semantic markup
- **Tailwind CSS**: Utility-first styling
- **Vanilla JavaScript**: No frameworks, pure JS interactions
- **MediaSlide API**: Gallery integration (ready for credentials)

## Project Structure

```
High-Fashion-Agency/
├── assets/
│   ├── images/
│   ├── js/
│   │   ├── main.js
│   │   ├── profiles.js
│   │   ├── contact.js
│   │   ├── scouted.js
│   │   └── mediaslide.js
│   └── css/
├── index.html
├── profiles.html
├── about.html
├── contact.html
└── get-scouted.html
```

## MediaSlide Integration

The website is ready for MediaSlide integration with the following features:

- **Gallery Loading**: Dynamic gallery loading via JavaScript
- **Responsive Design**: Mobile-optimized galleries
- **Fullscreen Support**: Lightbox and fullscreen viewing
- **Touch Navigation**: Swipe gestures for mobile
- **Keyboard Navigation**: Arrow keys and escape support
- **Caching**: Performance optimization with data caching

### Setup MediaSlide

1. Add your MediaSlide API credentials to `assets/js/mediaslide.js`:
```javascript
mediaSlideIntegration.initialize('your-api-key', 'your-agency-id');
```

2. Update profile data in `assets/js/profiles.js` with actual MediaSlide IDs

3. The galleries will automatically load with your MediaSlide content

## Customization

### Colors and Typography

- Update Tailwind config in each HTML file
- Modify font families in the `<head>` section
- Adjust color schemes using Tailwind utilities

### Content

- Replace placeholder images with actual model photos
- Update agency information in About page
- Modify contact details and form submissions
- Add/remove profiles as needed

### Styling

- All styling uses Tailwind CSS utilities
- Custom styles can be added in the `<style>` tags
- Responsive breakpoints are already configured

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized images with lazy loading
- Minimal JavaScript for fast loading
- Efficient CSS with Tailwind utilities
- Smooth animations and transitions

## Development

To modify or extend the website:

1. Edit HTML files directly
2. Update JavaScript modules in `/assets/js/`
3. Add new styles using Tailwind classes
4. Test responsiveness across devices

## Deployment

The website is ready for static hosting:

1. Upload all files to your web server
2. Ensure proper file permissions
3. Configure MediaSlide API credentials
4. Test all functionality

## Support

For questions or support regarding:
- MediaSlide integration
- Custom development
- Design modifications
- Performance optimization

Please refer to the documentation or contact the development team.