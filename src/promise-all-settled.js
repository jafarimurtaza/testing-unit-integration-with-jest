const { getUser, getPosts, getNotifications } = require("./api");

async function getDashboardData() {
  const results = await Promise.allSettled([
    getUser(),
    getPosts(),
    getNotifications(),
  ]);

  return {
    user: results[0],
    posts: results[1],
    notifications: results[2],
  };
}

module.exports = { getDashboardData };
