import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GoalList from '../components/GoalList';

const GoalsView = () => {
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
    <div className="goals-view">
      <nav className="nav-bar">
        <Link to="/add-goal" className="nav-link">Add New Goal</Link>
        <Link to="/progress" className="nav-link">View Progress Chart</Link>
      </nav>

      <h1>Bloomlog - My Goals</h1>

      <div className="filter-section">
        <label htmlFor="category-filter">Filter by Category:</label>
        <select
          id="category-filter"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <GoalList
        goals={goals}
        onUpdateGoal={updateGoal}
        onDeleteGoal={deleteGoal}
        filterCategory={filterCategory}
      />

      {goals.length === 0 && (
        <div className="no-goals-message">
          <p>No goals found. <Link to="/">Add some goals</Link> to get started.</p>
        </div>
      )}
    </div>
  );
};

export default GoalsView;