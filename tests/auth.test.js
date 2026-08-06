const { request, ApiUrl, createAuthToken } = require("./api.helpers");

describe("POST Auth", () => {
  describe("Success", () => {
    it("Should create an auth token", () => {
      return createAuthToken()
        .expect(200)
        .then((response) => {
          expect(response.body).toHaveProperty("token");
          expect(typeof response.body.token).toBe("string");
          expect(response.body.token).not.toHaveLength(0);
        });
    });
  });

  describe("Error", () => {
    it("Should return bad credentials for invalid auth", () => {
      return request(ApiUrl)
        .post("/auth")
        .set("Accept", "application/json")
        .set("Content-Type", "application/json")
        .send({ username: "admin", password: "wrong" })
        .expect(200)
        .then((response) => {
          expect(response.body).toEqual({ reason: "Bad credentials" });
        });
    });

    it("Should return bad credentials when auth credentials are missing", () => {
      return request(ApiUrl)
        .post("/auth")
        .set("Accept", "application/json")
        .set("Content-Type", "application/json")
        .send({})
        .expect(200)
        .then((response) => {
          expect(response.body).toEqual({ reason: "Bad credentials" });
        });
    });
  });
});
