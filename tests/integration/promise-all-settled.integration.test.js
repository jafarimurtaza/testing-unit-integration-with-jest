// tests/integration/promise-all-settled.integration.test.js

const { getUser, getPosts, getNotifications } = require("../../src/api");

const { getDashboardData } = require("../../src/promise-all-settled");

describe("Dashboard Integration Test", () => {
  it("should combine data from all services", async () => {
    const result = await getDashboardData(getUser, getPosts, getNotifications);

    expect(result.user.status).toBe("fulfilled");
    expect(result.posts.status).toBe("fulfilled");
    expect(result.notifications.status).toBe("fulfilled");

    expect(result.user.value).toEqual({
      id: 1,
      name: "Ahmad",
    });

    expect(result.posts.value).toEqual(["Post 1", "Post 2"]);

    expect(result.notifications.value).toEqual(["Notification 1"]);
  });
});
