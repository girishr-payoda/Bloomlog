import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import GoalsView from './pages/GoalsView';
import ProgressView from './pages/ProgressView';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GoalsView />} />
        <Route path="/add-goal" element={<Dashboard />} />
        <Route path="/progress" element={<ProgressView />} />
      </Routes>
    </Router>
  );
}

export default App;
