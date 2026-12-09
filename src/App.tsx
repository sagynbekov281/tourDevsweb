import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ServicesPage from './pages/Services';
import AboutPage from './pages/About';
import ProjectsPage from './pages/Projects';
import WhyPage from './pages/Why';
import PricingPage from './pages/Pricing';
import ContactsPage from './pages/Contacts';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="why" element={<WhyPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="contacts" element={<ContactsPage />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
