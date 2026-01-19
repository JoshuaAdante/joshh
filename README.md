# Joshua Adante - Full Stack Developer Portfolio

A modern, responsive portfolio website for Joshua Adante built with React, Vite, and modern web technologies.

## Features

✨ **Modern Design**
- Dark mode with blue/purple gradient theme
- Smooth animations and transitions
- Fully responsive design

📱 **Sections**
- **Hero**: Eye-catching introduction with call-to-action buttons
- **Projects**: Showcase of 3 featured projects with filtering by expertise level
  - E-commerce Platform (React, Node.js, MongoDB)
  - Real-time Chat App (Socket.io, Express)
  - AI Content Generator (Next.js, OpenAI API)
- **Skills**: Organized skill visualization with three categories
  - Expertise: Production-ready skills
  - Currently Learning: Active development areas
  - Aspiration: Future focus areas
- **Contact**: Professional contact form with validation

🎨 **Design Features**
- Gradient text and backgrounds
- Animated gradient orbs
- Smooth hover effects
- Mobile-optimized UI

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: CSS3 with custom properties
- **Icons**: React Icons
- **Deployment**: Vercel

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd joshua-adante-portfolio
```

2. Install dependencies
```bash
npm install
```

3. Run development server
```bash
npm run dev
```

The application will start at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Project Structure

```
src/
├── components/
│   ├── Contact.jsx
│   ├── Contact.css
│   ├── Hero.jsx
│   ├── Hero.css
│   ├── Navigation.jsx
│   ├── Navigation.css
│   ├── Projects.jsx
│   ├── Projects.css
│   ├── Skills.jsx
│   └── Skills.css
├── App.jsx
├── App.css
├── main.jsx
├── index.css
├── vite.config.js
└── index.html
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Visit [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "New Project"
4. Import your repository
5. Vercel will auto-detect Vite configuration
6. Deploy!

For auto-deployment:
- Every push to main branch will trigger automatic deployment
- Preview deployments for pull requests

## Customization

### Update Contact Information
Edit `src/components/Contact.jsx`:
- Change email in the mailto link
- Update phone number
- Add social media links

### Add Projects
Edit `src/components/Projects.jsx`:
- Add new project objects to the `projects` array
- Update project details and technologies

### Update Skills
Edit `src/components/Skills.jsx`:
- Modify skill categories and items
- Adjust icons and colors

### Modify Colors
Edit `src/index.css` root variables:
```css
:root {
  --primary-dark: #0f172a;
  --accent-blue: #3b82f6;
  --accent-purple: #8b5cf6;
}
```

## Performance

- ⚡ Optimized with Vite for fast builds
- 📦 Minimal bundle size
- 🚀 Fast page load times
- 🎯 SEO friendly structure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Feel free to use this portfolio as a template

## Contact

For questions or suggestions, reach out to Joshua Adante at joshua@example.com

---

Built with ❤️ by Joshua Adante
