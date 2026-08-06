const { createBooking, ApiUrl, defaultBooking, request } = require("./api.helpers");

describe("GET Bookings", () => {
  describe("Success", () => {
    it("Should return 200 on get bookings", () => {
      return createBooking()
        .expect(200)
        .then(() => {
          return request(ApiUrl)
            .get("/booking")
            .expect(200)
            .then((response) => {
              expect(Array.isArray(response.body)).toBe(true);
            });
        });
    });

    it("Should return 200 on get booking with id after creating one", () => {
      const bookingPayload = defaultBooking();

      return createBooking(bookingPayload)
        .expect(200)
        .then((createResponse) => {
          const bookingId = createResponse.body.bookingid;

          return request(ApiUrl)
            .get(`/booking/${bookingId}`)
            .set("Accept", "application/json")
            .expect(200)
            .then((response) => {
              expect(response.body.firstname).toEqual(bookingPayload.firstname);
              expect(response.body.lastname).toEqual(bookingPayload.lastname);
              expect(response.body.totalprice).toEqual(bookingPayload.totalprice);
              expect(response.body.depositpaid).toEqual(bookingPayload.depositpaid);
              expect(response.body.bookingdates.checkin).toEqual(bookingPayload.bookingdates.checkin);
              expect(response.body.bookingdates.checkout).toEqual(bookingPayload.bookingdates.checkout);
            });
        });
    });
  });

  describe("Error", () => {
    it("Should return 404 for a non-existent booking id", () => {
      return request(ApiUrl)
        .get("/booking/99999999")
        .set("Accept", "application/json")
        .expect(404);
    });

    it("Should return 404 for an invalid booking id format", () => {
      return request(ApiUrl)
        .get("/booking/invalid-id")
        .set("Accept", "application/json")
        .expect(404);
    });
  });
});
