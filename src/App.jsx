import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ProfileProvider } from './context/ProfileContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PersonalInfo from './pages/PersonalInfo';
import About from './pages/About';
import GithubStats from './pages/GithubStats';
import SocialLinks from './pages/SocialLinks';
import Technologies from './pages/Technologies';
import Projects from './pages/Projects';
import Preview from './pages/Preview';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <ProfileProvider>
      <BrowserRouter>
        <div
          className="flex min-h-screen flex-col"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            color: 'var(--text-primary)',
          }}
        >
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/personal-info" element={<PersonalInfo />} />
            <Route path="/about" element={<About />} />
            <Route path="/github-stats" element={<GithubStats />} />
            <Route path="/social-links" element={<SocialLinks />} />
            <Route path="/technologies" element={<Technologies />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/preview" element={<Preview />} />
            <Route path="*" element={<NotFound />} />
          </Routes>

          <Footer />

          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-default)',
                fontSize: '0.875rem',
              },
              success: {
                iconTheme: {
                  primary: 'var(--success)',
                  secondary: 'var(--bg-surface)',
                },
              },
              error: {
                iconTheme: {
                  primary: 'var(--danger)',
                  secondary: 'var(--bg-surface)',
                },
              },
            }}
          />
        </div>
      </BrowserRouter>
    </ProfileProvider>
  );
}
