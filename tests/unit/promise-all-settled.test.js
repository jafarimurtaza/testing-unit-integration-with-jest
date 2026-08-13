const { getDashboardData } = require("../../src/promise-all-settled");

describe("getDashboardData", () => {
  it("should return all fulfilled results", async () => {
    const result = await getDashboardData();
    expect(result.user.status).toBe("fulfilled");
    expect(result.posts.status).toBe("fulfilled");
    expect(result.notifications.status).toBe("fulfilled");

    expect(result.user.value).toEqual({
      id: 1,
      name: "Ahmad",
    });

    expect(result.posts.value).toEqual(["Post 1", "Post 2"]);
  });
});
