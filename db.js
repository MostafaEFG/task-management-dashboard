module.exports = () => {
  const data = {
    tasks: require('../data-fetching/tasks.json').tasks,
    statistics: require('../data-fetching/statistics.json')
  };
  return data;
};
