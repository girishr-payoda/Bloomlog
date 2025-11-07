import { useState } from 'react';

const GoalItem = ({ goal, onUpdateGoal, onDeleteGoal }) => {
  const [isEditingProgress, setIsEditingProgress] = useState(false);
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [editProgress, setEditProgress] = useState(goal.progress);
  const [editTitle, setEditTitle] = useState(goal.title);
  const [editDescription, setEditDescription] = useState(goal.description);
  const [editDeadline, setEditDeadline] = useState(goal.deadline);
  const [editCategory, setEditCategory] = useState(goal.category);

  const handleProgressUpdate = () => {
    const newProgress = Math.min(100, Math.max(0, editProgress));
    const today = new Date().toISOString().split('T')[0];
    const updatedHistory = [...goal.progressHistory];

    // Check if there's already an entry for today
    const todayEntry = updatedHistory.find(entry => entry.date === today);
    if (todayEntry) {
      todayEntry.progress = newProgress;
    } else {
      updatedHistory.push({ date: today, progress: newProgress });
    }

    onUpdateGoal(goal.id, { progress: newProgress, progressHistory: updatedHistory });
    setIsEditingProgress(false);
  };

  const handleGoalUpdate = () => {
    if (!editTitle.trim()) return;
    onUpdateGoal(goal.id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      deadline: editDeadline,
      category: editCategory.trim(),
    });
    setIsEditingGoal(false);
  };

  const getDaysUntilDeadline = () => {
    if (!goal.deadline) return null;
    const today = new Date();
    const deadline = new Date(goal.deadline);
    const diffTime = deadline - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDaysUntilDeadline();

  return (
    <div className="goal-item">
      {isEditingGoal ? (
        <div className="goal-edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Goal Title"
            required
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Description"
          />
          <input
            type="date"
            value={editDeadline}
            onChange={(e) => setEditDeadline(e.target.value)}
          />
          <input
            type="text"
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
            placeholder="Category"
          />
          <div className="edit-buttons">
            <button onClick={handleGoalUpdate}>Save Changes</button>
            <button onClick={() => setIsEditingGoal(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <h3>{goal.title}</h3>
          <p>{goal.description}</p>
          <div className="goal-meta">
            <span className="category">Category: {goal.category || 'None'}</span>
            {goal.deadline && (
              <span className={`deadline ${daysLeft < 0 ? 'overdue' : daysLeft <= 7 ? 'urgent' : ''}`}>
                Deadline: {new Date(goal.deadline).toLocaleDateString()}
                {daysLeft !== null && ` (${daysLeft < 0 ? `${Math.abs(daysLeft)} days overdue` : `${daysLeft} days left`})`}
              </span>
            )}
          </div>
          <div className="progress-section">
            <label>Progress: {goal.progress}%</label>
            {isEditingProgress ? (
              <div className="progress-edit">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={editProgress}
                  onChange={(e) => setEditProgress(Number(e.target.value))}
                />
                <button onClick={handleProgressUpdate}>Update</button>
                <button onClick={() => setIsEditingProgress(false)}>Cancel</button>
              </div>
            ) : (
              <div className="progress-display">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${goal.progress}%` }}
                  ></div>
                </div>
                <button onClick={() => setIsEditingProgress(true)}>Edit Progress</button>
              </div>
            )}
          </div>
          <div className="goal-actions">
            <button onClick={() => setIsEditingGoal(true)}>Edit Goal</button>
            <button onClick={() => onDeleteGoal(goal.id)} className="delete-btn">Delete Goal</button>
          </div>
        </>
      )}
    </div>
  );
};

export default GoalItem;