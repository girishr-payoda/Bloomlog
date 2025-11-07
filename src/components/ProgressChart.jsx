import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ProgressChart = ({ goals }) => {
  // Get the last 7 days
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const last7Days = getLast7Days();

  // Prepare data for the chart
  const chartData = last7Days.map(date => {
    const dayData = { date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }) };

    goals.forEach(goal => {
      const progressOnDate = goal.progressHistory.find(entry => entry.date === date);
      dayData[goal.title] = progressOnDate ? progressOnDate.progress : 0;
    });

    return dayData;
  });

  const colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff00', '#ff0000', '#0000ff'];

  const isFullSize = window.location.pathname === '/progress';

  return (
    <div className="progress-chart">
      <h2>Weekly Progress Overview</h2>
      <ResponsiveContainer width="100%" height={isFullSize ? 500 : 300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          {goals.map((goal, index) => (
            <Bar
              key={goal.id}
              dataKey={goal.title}
              fill={colors[index % colors.length]}
              stackId="a"
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;