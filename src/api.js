async function getUser() {
  return { id: 1, name: "Ahmad" };
}

async function getPosts() {
  return ["Post 1", "Post 2"];
}

async function getNotifications() {
  return ["Notification 1"];
}

module.exports = {
  getUser,
  getPosts,
  getNotifications,
};
