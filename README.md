# Anilvarma Garrepelli - DevOps Engineer Portfolio

A modern, responsive portfolio website showcasing my skills, projects, and experience as a DevOps Engineer.

## 🚀 Features

- **Modern Design**: Clean, professional, and responsive UI
- **Sections**: 
  - Hero section with contact information
  - Professional summary
  - Education history
  - Technical skills showcase
  - Project portfolio
  - Soft skills and achievements
  - Contact footer
- **Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Performance Optimized**: Fast loading and SEO-friendly

## 🛠️ Technologies Used

- React 19.2.0
- HTML5 & CSS3
- Modern JavaScript (ES6+)
- Responsive Design

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd anilavarma-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## ☁️ AWS Deployment

This portfolio is designed to be deployed on AWS. See [AWS_DEPLOYMENT_GUIDE.md](./AWS_DEPLOYMENT_GUIDE.md) for detailed deployment instructions.

### Quick Deployment Options:

1. **AWS S3 + CloudFront** (Recommended - Static Hosting)
2. **AWS Amplify** (Easiest - Automated CI/CD)
3. **AWS EC2 + Nginx** (Full Control)
4. **AWS Elastic Beanstalk** (Container-based)

## 📁 Project Structure

```
anilavarma-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Education.js
│   │   ├── Skills.js
│   │   ├── Projects.js
│   │   ├── Achievements.js
│   │   └── Footer.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── .github/
│   └── workflows/
│       └── deploy.yml
├── AWS_DEPLOYMENT_GUIDE.md
└── package.json
```

## 🎨 Customization

### Update Personal Information

Edit the following files to update your information:
- `src/components/Hero.js` - Contact information
- `src/components/About.js` - Professional summary
- `src/components/Education.js` - Education details
- `src/components/Skills.js` - Technical skills
- `src/components/Projects.js` - Project portfolio
- `src/components/Achievements.js` - Soft skills and achievements

### Change Color Scheme

Edit CSS files in `src/components/` to customize colors:
- Primary color: `#2563eb` (Blue)
- Gradient: `#667eea` to `#764ba2`

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Anilvarma Garrepelli**

- Email: garrepellianilvarma@gmail.com
- Phone: +91-9849416737
- LinkedIn: [anil-varma-garrepelli-611604274](https://www.linkedin.com/in/anil-varma-garrepelli-611604274/)
- Location: Hyderabad, India

## 🙏 Acknowledgments

- Built with [Create React App](https://github.com/facebook/create-react-app)
- Deployed on AWS Cloud Platform

---

**Note**: For detailed AWS deployment instructions, please refer to [AWS_DEPLOYMENT_GUIDE.md](./AWS_DEPLOYMENT_GUIDE.md)
