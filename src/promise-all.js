// promise-all.js

async function getDashboardData() {
  const [user, posts, notifications] = await Promise.all([
    getUser(),
    getPosts(),
    getNotifications(),
  ]);

  return {
    user,
    posts,
    notifications,
  };
}

module.exports = { getDashboardData };
