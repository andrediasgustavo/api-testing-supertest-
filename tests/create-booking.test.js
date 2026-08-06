const { request, ApiUrl } = require("./api.helpers");

describe("POST Create Booking", () => {
  describe("Success", () => {
    it("Should create a booking", () => {
      const newBooking = {
        firstname: "John",
        lastname: "Brown",
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
          checkin: "2026-01-01",
          checkout: "2026-01-01"
        },
        additionalneeds: "Breakfast"
      };

      return request(ApiUrl)
        .post('/booking/')
        .set('Accept', 'application/json')
        .set('Content-Type', 'application/json')
        .send(newBooking)
        .expect(200)
        .then(response => {
          expect(response.body.booking.firstname).toEqual("John");
          expect(response.body.booking.lastname).toEqual("Brown");
          expect(response.body.booking.totalprice).toEqual(111);
          expect(response.body.booking.depositpaid).toBeTruthy();
          expect(response.body.booking.bookingdates.checkin).toEqual("2026-01-01");
          expect(response.body.booking.bookingdates.checkout).toEqual("2026-01-01");
          expect(response.body.booking.additionalneeds).toEqual("Breakfast");
        });
    });
  });

  describe("Error", () => {
    it("Should return an error when required booking fields are missing", () => {
      const invalidBooking = {
        lastname: "Brown"
      };

      return request(ApiUrl)
        .post('/booking/')
        .set('Accept', 'application/json')
        .set('Content-Type', 'application/json')
        .send(invalidBooking)
        .expect(500)
        .then((response) => {
          expect(response.text).toContain('Internal Server Error');
        });
    });

    it("Should return an error when booking request body is empty", () => {
      return request(ApiUrl)
        .post('/booking/')
        .set('Accept', 'application/json')
        .set('Content-Type', 'application/json')
        .send({})
        .expect(500)
        .then((response) => {
          expect(response.text).toContain('Internal Server Error');
        });
    });
  });
});
