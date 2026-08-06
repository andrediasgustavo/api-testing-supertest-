const { request, ApiUrl, createBooking, createAuthToken, defaultBooking, authCookie } = require("./api.helpers");

describe("PUT Update Booking", () => {
  describe("Success", () => {
    it("Should update a booking using auth token", () => {
      const originalBooking = defaultBooking();
      const updatedBooking = defaultBooking({
        firstname: "James",
        lastname: "Doe",
        totalprice: 222,
        bookingdates: {
          checkin: "2027-01-01",
          checkout: "2027-01-02",
        },
        additionalneeds: "Lunch",
      });

      return createBooking(originalBooking)
        .expect(200)
        .then((createResponse) => {
          const bookingId = createResponse.body.bookingid;

          return createAuthToken().expect(200).then((authResponse) => {
            const token = authResponse.body.token;

            return request(ApiUrl)
              .put(`/booking/${bookingId}`)
              .set("Accept", "application/json")
              .set("Content-Type", "application/json")
              .set("Cookie", authCookie(token))
              .send(updatedBooking)
              .expect(200)
              .then((updateResponse) => {
                expect(updateResponse.body.firstname).toEqual(updatedBooking.firstname);
                expect(updateResponse.body.lastname).toEqual(updatedBooking.lastname);
                expect(updateResponse.body.totalprice).toEqual(updatedBooking.totalprice);
                expect(updateResponse.body.depositpaid).toEqual(updatedBooking.depositpaid);
                expect(updateResponse.body.bookingdates.checkin).toEqual(updatedBooking.bookingdates.checkin);
                expect(updateResponse.body.bookingdates.checkout).toEqual(updatedBooking.bookingdates.checkout);
                expect(updateResponse.body.additionalneeds).toEqual(updatedBooking.additionalneeds);
              });
          });
        });
    });
  });

  describe("Error", () => {
    it("Should return 403 when updating a booking without auth", () => {
      const originalBooking = defaultBooking();
      const updatedBooking = defaultBooking({ firstname: "James", lastname: "Doe" });

      return createBooking(originalBooking)
        .expect(200)
        .then((createResponse) => {
          const bookingId = createResponse.body.bookingid;

          return request(ApiUrl)
            .put(`/booking/${bookingId}`)
            .set("Accept", "application/json")
            .set("Content-Type", "application/json")
            .send(updatedBooking)
            .expect(403);
        });
    });

    it("Should return 405 when updating a non-existent booking id", () => {
      const updatedBooking = defaultBooking({ firstname: "James", lastname: "Doe" });

      return createAuthToken()
        .expect(200)
        .then((authResponse) => {
          const token = authResponse.body.token;

          return request(ApiUrl)
            .put('/booking/99999999')
            .set("Accept", "application/json")
            .set("Content-Type", "application/json")
            .set("Cookie", authCookie(token))
            .send(updatedBooking)
            .expect(405);
        });
    });
  });
});
