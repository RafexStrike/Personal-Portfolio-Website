import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ThemeToggle } from './components/layout/ThemeToggle';
import { Home } from './pages/Home';
import { ProjectPage } from './pages/ProjectPage';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
          </Routes>
          <ThemeToggle />
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
