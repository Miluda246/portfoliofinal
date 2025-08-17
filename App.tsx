import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Background3D from './components/Background3D';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Education from './pages/Education';
import Activities from './pages/Activities';
import TechnicalExperience from './pages/TechnicalExperience';
import Skills from './pages/Skills';
import Contact from './pages/Contact';
import CV from './pages/CV';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative">
        <Background3D />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profil" element={<Profile />} />
            <Route path="/education" element={<Education />} />
            <Route path="/activites" element={<Activities />} />
            <Route path="/experience-technique" element={<TechnicalExperience />} />
            <Route path="/competences" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cv" element={<CV />} />
          </Routes>
        </motion.div>
      </div>
    </Router>
  );
}

export default App;