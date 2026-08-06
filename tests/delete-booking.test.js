const { request, ApiUrl, createBooking, createAuthToken, defaultBooking, authCookie } = require("./api.helpers");

describe("DELETE Booking", () => {
  describe("Success", () => {
    it("Should delete a booking using auth token", () => {
      const booking = defaultBooking();

      return createBooking(booking)
        .expect(200)
        .then((createResponse) => {
          const bookingId = createResponse.body.bookingid;

          return createAuthToken().expect(200).then((authResponse) => {
            const token = authResponse.body.token;

            return request(ApiUrl)
              .delete(`/booking/${bookingId}`)
              .set("Content-Type", "application/json")
              .set("Cookie", authCookie(token))
              .expect((response) => {
                expect([200, 201]).toContain(response.status);
              })
          });
        });
    });
  });

  describe("Error", () => {
    it("Should return 403 when deleting a booking without auth", () => {
      const booking = defaultBooking();

      return createBooking(booking)
        .expect(200)
        .then((createResponse) => {
          const bookingId = createResponse.body.bookingid;

          return request(ApiUrl)
            .delete(`/booking/${bookingId}`)
            .set("Content-Type", "application/json")
            .expect(403);
        });
    });

    it("Should return 405 when deleting a non-existent booking id", () => {
      return createAuthToken()
        .expect(200)
        .then((authResponse) => {
          const token = authResponse.body.token;

          return request(ApiUrl)
            .delete('/booking/99999999')
            .set("Content-Type", "application/json")
            .set("Cookie", authCookie(token))
            .expect(405);
        });
    });
  });
});
