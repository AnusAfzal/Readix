# Readix

### Your Profile. Your Story. Your README.

Readix is a free, easy-to-use GitHub Profile README Builder that helps developers create professional and personalized GitHub profile READMEs without writing Markdown manually.

Build your developer identity by adding personal information, GitHub statistics, social links, technologies, and featured projects. Preview your README in real time and export it as a `README.md` file, ready to use on your GitHub profile.

---

## Overview

Creating an attractive GitHub profile README can be time-consuming, especially for developers who are not familiar with Markdown syntax.

Readix simplifies this process with a step-by-step builder that allows you to customize your profile and generate clean Markdown automatically.

## Features

- **Personal Information:** Add your name, GitHub username, profile picture, and location.
- **About Me:** Introduce yourself, your interests, current work, and learning goals.
- **GitHub Statistics:** Add GitHub stats, streaks, top languages, contribution graphs, and trophies.
- **Social Links:** Display your social media profiles and personal website.
- **Technology Stack:** Showcase programming languages, frameworks, databases, and developer tools.
- **Featured Projects:** Highlight your projects with descriptions, repository links, and live demos.
- **Live Preview:** Preview your README before exporting it.
- **Markdown Export:** Copy generated Markdown or download it as a `README.md` file.
- **Responsive Design:** Use the builder across desktop, tablet, and mobile devices.
- **Local Data Persistence:** Keep your progress when navigating between builder steps or refreshing the browser.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive UI |
| React Router DOM | Page navigation |
| React Context API | Application state management |
| LocalStorage | Local data persistence |
| React Markdown | Markdown preview |
| Lucide React | Interface icons |
| React Icons | Technology and social icons |
| React Hot Toast | Notifications |

## Getting Started

Follow these instructions to run Readix locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/AnusAfzal/readix.git
```

**2. Navigate to the project directory**

```bash
cd readix
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the local URL shown in your terminal, usually:

```text
http://localhost:5173
```

### Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## How to Use

1. Open Readix.
2. Enter your personal information.
3. Write your introduction and developer interests.
4. Select the GitHub statistics you want to display.
5. Add your social media links.
6. Select your technologies and tools.
7. Add your featured projects.
8. Preview your generated README.
9. Copy the Markdown or download `README.md`.
10. Upload the generated file to your GitHub profile repository.

**Tip:** Your GitHub profile README appears when you create a public repository with exactly the same name as your GitHub username and add a `README.md` file to its root.

## Project Structure

```text

readix/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   └── utils/
├── dist/              # Production build output
├── node_modules/      # Installed dependencies
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md

```

*Note: This is an overview of the intended structure. Your actual project may contain additional files and folders.*

## Deployment

Readix can be deployed using [Vercel](https://readix-builder.vercel.app/).

Recommended deployment settings:

- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

## Privacy

Readix uses browser LocalStorage to preserve builder data locally.

The initial version does not require users to create an account or provide API credentials. Avoid entering sensitive personal information into the builder.

## Future Improvements

Potential improvements include:

- Additional README themes and templates.
- More customization options.
- Additional GitHub statistics integrations.
- Cloud-based profile saving.
- More technology badges and layouts.

## Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Commit your changes.
5. Open a Pull Request.

## License

This project is currently not distributed under an explicit open-source license. All rights are reserved by the project owner unless a license is added to the repository.

---

**Built for developers who want their GitHub profile to stand out.**

**Readix | Your Profile. Your Story. Your README.**