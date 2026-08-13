function login(username, password, findUser) {
  const user = findUser(username);

  if (!user) {
    return {
      success: false,
      message: "Username or password is incorrect.",
    };
  }

  if (user.password !== password) {
    return {
      success: false,
      message: "Username or password is incorrect.",
    };
  }

  return {
    success: true,
    message: "Login successful.",
    user,
  };
}

module.exports = {
  login,
};
