import GoalItem from './GoalItem';

const GoalList = ({ goals, onUpdateGoal, onDeleteGoal, filterCategory }) => {
  const filteredGoals = filterCategory
    ? goals.filter(goal => goal.category.toLowerCase().includes(filterCategory.toLowerCase()))
    : goals;

  if (filteredGoals.length === 0) {
    return <p>No goals found. Add your first goal above!</p>;
  }

  return (
    <div className="goal-list">
      {filteredGoals.map(goal => (
        <GoalItem
          key={goal.id}
          goal={goal}
          onUpdateGoal={onUpdateGoal}
          onDeleteGoal={onDeleteGoal}
        />
      ))}
    </div>
  );
};

export default GoalList;