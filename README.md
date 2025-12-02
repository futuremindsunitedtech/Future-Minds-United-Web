# Future Minds United Website

A modern, responsive website for Future Minds United - a global community empowering young tech minds worldwide.

## 🚀 Features

### Special Launch Ceremony Page
- Interactive countdown timer (5-4-3-2-1)
- Chief guest profiles with bios
- Confetti celebration animation
- Automatic redirect to home page after launch
- "Skip to Website" option

### Complete Website Structure
- **Home**: Hero section, features, stats, events, projects
- **About**: Vision, mission, roadmap, values, sustainability
- **Team**: Founders, executives, SIG leads, community managers
- **SIGs**: 12 Special Interest Groups with details
- **Projects**: Filterable project showcase with contribution guide
- **Resources**: Tabbed knowledge hub with career guidance
- **Join**: Membership application with code of conduct
- **Events**: Upcoming and past events
- **Recognition**: Badges, leaderboard, points system
- **Collaborations**: Partner showcase
- **Sponsors**: Funding model and sponsorship packages
- **Blog**: News and community stories
- **Contact**: Contact form and social media links

### Design Features
- Dark blue/green gradient theme
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Interactive components (forms, filters, tabs)
- Animated counters for statistics
- Professional card layouts with hover effects

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3
- **Routing**: React Router DOM 6
- **Icons**: Lucide React
- **Animations**: React Confetti

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Development

The development server runs on `http://localhost:3000/`

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Input.jsx
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── SectionHeader.jsx
│   ├── AnimatedCounter.jsx
│   ├── EventCard.jsx
│   ├── ProjectCard.jsx
│   ├── TeamMemberCard.jsx
│   └── SIGCard.jsx
├── pages/              # Page components
│   ├── LaunchPage.jsx
│   ├── HomePage.jsx
│   ├── AboutPage.jsx
│   ├── TeamPage.jsx
│   ├── SIGsPage.jsx
│   ├── ProjectsPage.jsx
│   ├── ResourcesPage.jsx
│   ├── JoinPage.jsx
│   ├── EventsPage.jsx
│   ├── RecognitionPage.jsx
│   ├── CollaborationsPage.jsx
│   ├── SponsorsPage.jsx
│   ├── BlogPage.jsx
│   └── ContactPage.jsx
├── App.jsx             # Main app component with routing
├── main.jsx            # Application entry point
└── index.css           # Global styles and Tailwind directives
```

## 🎨 Customization

### Colors
The color scheme is defined in `tailwind.config.js`:
- **Primary (Navy Blue)**: #0A2540 - Headers, primary text, main UI elements
- **Secondary (Bright Green)**: #00FF88 - CTAs, highlights, hover states, interactive elements
- **Accent**: Same as secondary (#00FF88) for maximum brand consistency

### Fonts
- **Headings**: Poppins
- **Body**: Inter

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deployment Options
- **Vercel**: Connect your GitHub repo for automatic deployments
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use `gh-pages` package
- **Any static hosting**: Upload the `dist` folder

## 📝 License

© 2025 Future Minds United. All rights reserved.

## 🤝 Contributing

We welcome contributions! Please feel free to submit issues and pull requests.

## 📧 Contact

- Email: info@futuremindsunited.org
- Website: [futuremindsunited.org](https://futuremindsunited.org)

---

Built with ❤️ by the Future Minds United team
