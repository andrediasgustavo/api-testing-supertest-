const { request, ApiUrl, createBooking, createAuthToken, defaultBooking, authCookie } = require("./api.helpers");

describe("PATCH Update Booking", () => {
  describe("Success", () => {
    it("Should patch a booking using auth token", () => {
      const originalBooking = defaultBooking();
      const patchPayload = {
        firstname: "James",
        lastname: "Brown",
      };

      return createBooking(originalBooking)
        .expect(200)
        .then((createResponse) => {
          const bookingId = createResponse.body.bookingid;

          return createAuthToken().expect(200).then((authResponse) => {
            const token = authResponse.body.token;

            return request(ApiUrl)
              .patch(`/booking/${bookingId}`)
              .set("Accept", "application/json")
              .set("Content-Type", "application/json")
              .set("Cookie", authCookie(token))
              .send(patchPayload)
              .expect(200)
              .then((patchResponse) => {
                expect(patchResponse.body.firstname).toEqual(patchPayload.firstname);
                expect(patchResponse.body.lastname).toEqual(patchPayload.lastname);
                expect(patchResponse.body).toHaveProperty("totalprice");
                expect(patchResponse.body).toHaveProperty("bookingdates");
              });
          });
        });
    });
  });

  describe("Error", () => {
    it("Should return 403 when patching a booking without auth", () => {
      const originalBooking = defaultBooking();
      const patchPayload = {
        firstname: "James"
      };

      return createBooking(originalBooking)
        .expect(200)
        .then((createResponse) => {
          const bookingId = createResponse.body.bookingid;

          return request(ApiUrl)
            .patch(`/booking/${bookingId}`)
            .set("Accept", "application/json")
            .set("Content-Type", "application/json")
            .send(patchPayload)
            .expect(403);
        });
    });

    it("Should return 405 when patching a non-existent booking id", () => {
      const patchPayload = {
        firstname: "James"
      };

      return createAuthToken()
        .expect(200)
        .then((authResponse) => {
          const token = authResponse.body.token;

          return request(ApiUrl)
            .patch('/booking/99999999')
            .set("Accept", "application/json")
            .set("Content-Type", "application/json")
            .set("Cookie", authCookie(token))
            .send(patchPayload)
            .expect(405);
        });
    });
  });
});
