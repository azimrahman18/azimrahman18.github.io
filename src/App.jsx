import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PageShell } from './components/layout/PageShell';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { WorkDesignPage } from './pages/WorkDesignPage';
import { WorkEnvironmentsPage } from './pages/WorkEnvironmentsPage';
import { WorkModelsPage } from './pages/WorkModelsPage';
import { WorkPage } from './pages/WorkPage';
import { WorkPanoramaPage } from './pages/WorkPanoramaPage';
import { WorkVisualizationPage } from './pages/WorkVisualizationPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageShell />}>
          <Route index element={<HomePage />} />
          <Route path="work" element={<WorkPage />} />
          <Route path="work/environments" element={<WorkEnvironmentsPage />} />
          <Route path="work/panorama" element={<WorkPanoramaPage />} />
          <Route path="work/models" element={<WorkModelsPage />} />
          <Route path="work/visualization" element={<WorkVisualizationPage />} />
          <Route path="work/design" element={<WorkDesignPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
