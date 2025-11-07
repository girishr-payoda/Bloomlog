import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProgressChart from '../components/ProgressChart';

const ProgressView = () => {
  const [goals, setGoals] = useState([]);

  // Load goals from localStorage on component mount
  useEffect(() => {
    const savedGoals = localStorage.getItem('goals');
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals));
    }
  }, []);

  return (
    <div className="progress-view">
      <nav className="nav-bar">
        <Link to="/" className="nav-link">← Back to Dashboard</Link>
      </nav>

      <h1>Bloomlog - Progress Overview</h1>

      {goals.length === 0 ? (
        <div className="no-goals-message">
          <p>No goals found. <Link to="/">Add some goals</Link> to see your progress chart.</p>
        </div>
      ) : (
        <div className="full-chart-container">
          <ProgressChart goals={goals} />
        </div>
      )}
    </div>
  );
};

export default ProgressView;