import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Tabs from './components/Tabs';
import HomePage from './pages/HomePage';
import AlertsPage from './pages/AlertsPage';
import TrendsPage from './pages/TrendsPage';
import NewsPage from './pages/NewsPage';

function App() {
  return (
    <Router>
      <div className="dashboard">
        <Header />
        <Tabs />
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/trends" element={<TrendsPage />} />
          <Route path="/news" element={<NewsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;