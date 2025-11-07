import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GoalForm from '../components/GoalForm';
import ProgressChart from '../components/ProgressChart';

const Dashboard = () => {
  const [goals, setGoals] = useState([]);
  const [filterCategory, setFilterCategory] = useState('');

  // Load goals from localStorage on component mount
  useEffect(() => {
    const savedGoals = localStorage.getItem('goals');
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals));
    }
  }, []);

  // Save goals to localStorage whenever goals change
  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(goals));
  }, [goals]);

  const addGoal = (newGoal) => {
    setGoals([...goals, newGoal]);
  };

  const updateGoal = (id, updates) => {
    setGoals(goals.map(goal =>
      goal.id === id ? { ...goal, ...updates } : goal
    ));
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const categories = [...new Set(goals.map(goal => goal.category).filter(Boolean))];

  return (
    <div className="app">
      <h1>Bloomlog</h1>

      <nav className="nav-bar">
        <Link to="/" className="nav-link">← Back to Goals</Link>
        <Link to="/progress" className="nav-link">View Progress Chart</Link>
      </nav>

      <div className="dashboard-fullpage">
        <div className="dashboard-hero">
          <h1>Welcome to Bloomlog</h1>
          <p>Your personal goal tracking companion</p>
          <div className="hero-stats">
            <div className="stat-card">
              <h3>{goals.length}</h3>
              <p>Total Goals</p>
            </div>
            <div className="stat-card">
              <h3>{goals.filter(g => g.progress === 100).length}</h3>
              <p>Completed</p>
            </div>
            <div className="stat-card">
              <h3>{Math.round(goals.reduce((acc, g) => acc + g.progress, 0) / Math.max(goals.length, 1))}%</h3>
              <p>Avg Progress</p>
            </div>
          </div>
        </div>

        <div className="dashboard-main">
          <div className="dashboard-left">
            <div className="quick-add-section">
              <h2>🚀 Quick Add Goal</h2>
              <GoalForm onAddGoal={addGoal} />
            </div>
          </div>

          <div className="dashboard-right">
            <div className="recent-activity-section">
              <h2>📊 Recent Activity</h2>
              <div className="activity-feed">
                {goals.slice(0, 5).map(goal => (
                  <div key={goal.id} className="activity-item">
                    <div className="activity-icon">🎯</div>
                    <div className="activity-content">
                      <h4>{goal.title}</h4>
                      <p>{goal.progress}% complete</p>
                      <div className="mini-progress">
                        <div
                          className="mini-progress-fill"
                          style={{ width: `${goal.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
                {goals.length === 0 && (
                  <div className="empty-state">
                    <div className="empty-icon">🌱</div>
                    <h3>Start Your Journey</h3>
                    <p>Add your first goal to begin tracking your progress!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;