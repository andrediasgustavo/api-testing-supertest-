const request = require("supertest");
const ApiUrl = "https://restful-booker.herokuapp.com";
const adminCredentials = { username: "admin", password: "password123" };

function defaultBooking(overrides = {}) {
  return {
    firstname: "John",
    lastname: "Brown",
    totalprice: 111,
    depositpaid: true,
    bookingdates: {
      checkin: "2026-01-01",
      checkout: "2026-01-02"
    },
    additionalneeds: "Breakfast",
    ...overrides
  };
}

function createBooking(booking = defaultBooking()) {
  return request(ApiUrl)
    .post("/booking")
    .set("Accept", "application/json")
    .set("Content-Type", "application/json")
    .send(booking);
}

function createAuthToken() {
  return request(ApiUrl)
    .post("/auth")
    .set("Accept", "application/json")
    .set("Content-Type", "application/json")
    .send(adminCredentials);
}

function authCookie(token) {
  return `token=${token}`;
}

function authHeader() {
  return `Basic ${Buffer.from("admin:password123").toString("base64")}`;
}

module.exports = {
  request,
  ApiUrl,
  adminCredentials,
  defaultBooking,
  createBooking,
  createAuthToken,
  authCookie,
  authHeader,
};
