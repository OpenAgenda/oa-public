import getTimingJSONLD from '../lib/timings/getSchemaJSONLD.js';
import deprecatedToEventSchema from '../lib/timings/toEventSchema.js';

describe('13 - schema.org', () => {
  const event = {
    title: 'Exposition Florentin Brigaud le monde animalier',
    permalink: 'https://openagenda.com/agendas/36668061/events/53601020',
    description:
      'Exposition temporaire dédiée aux oeuvres du sculpteur animalier Florentin Brigaud',
    registration: [
      {
        type: 'link',
        value: 'https://www.voulez-vous.fr/',
      },
      {
        type: 'email',
        value: 'contact@brigaud.fr',
      },
    ],
    image: {
      base: 'https://cdn.openagenda.com/main/',
      filename: '73a0e0e58db448ffbd6e21dee5151642.base.image.jpg',
    },
    location: {
      name: 'Château-musée de Gien',
      address: '5 Place du Château, 45500 Gien',
      city: 'Gien',
      region: 'Centre-Val de Loire',
      postalCode: '45500',
      countryCode: 'FR',
      latitude: 47.685759,
      longitude: 2.630589,
      timezone: 'Europe/Paris',
    },
    onlineAccessLink: 'https://openagenda.com',
    attendanceMode: 3,
    status: 5,
    timings: [
      {
        begin: '2019-06-15T06:30:00.000Z',
        end: '2019-06-15T07:30:00.000Z',
      },
    ],
  };

  const timing = event.timings[0];

  const parsedEventJSONLD = JSON.parse(getTimingJSONLD(event, timing));

  describe('schema.org/Event', () => {
    // https://schema.org/Event

    it('identifier is the event page permalink when no permalink is defined for timing', () => {
      expect(parsedEventJSONLD['@id']).toBe(
        'https://openagenda.com/agendas/36668061/events/53601020',
      );
    });

    it('url is the same as the identifier', () => {
      expect(parsedEventJSONLD.url).toBe(
        'https://openagenda.com/agendas/36668061/events/53601020',
      );
    });

    it('location country code is Alpha-2 code', () => {
      expect(parsedEventJSONLD.location.address.addressCountry).toBe('FR');
    });

    it('eventAttendanceMode is mixed', () => {
      expect(parsedEventJSONLD.eventAttendanceMode).toBe(
        'https://schema.org/MixedEventAttendanceMode',
      );
    });

    it('availability is sold out', () => {
      expect(parsedEventJSONLD.offers.availability).toBe(
        'https://schema.org/SoldOut',
      );
    });

    it('eventStatus is scheduled', () => {
      expect(parsedEventJSONLD.eventStatus).toBe(
        'https://schema.org/EventScheduled',
      );
    });
  });

  describe('Google guidelines', () => {
    // https://developers.google.com/search/docs/data-types/event

    describe('required properties', () => {
      it('location is a schema.org Place', () => {
        expect(parsedEventJSONLD.location['@type']).toBe('Place');
      });

      it('location.address is a schema.org PostalAddress', () => {
        expect(parsedEventJSONLD.location.address['@type']).toBe(
          'PostalAddress',
        );
      });

      it('location.address.streetAddress is the complete street address', () => {
        expect(parsedEventJSONLD.location.address.streetAddress).toBe(
          '5 Place du Château, 45500 Gien',
        );
      });

      it('name is a Text: the full title of the event', () => {
        expect(parsedEventJSONLD.name).toBe(event.title);
      });

      it('The start date and start time of the event in the local timezone in UTC zone using ISO-8601 format', () => {
        expect(parsedEventJSONLD.startDate).toBe('2019-06-15T08:30:00+02:00');
      });
    });

    describe('recommended properties', () => {
      it('description - clear and concise', () => {
        expect(parsedEventJSONLD.description).toBe(
          'Exposition temporaire dédiée aux oeuvres du sculpteur animalier Florentin Brigaud',
        );
      });

      it('endDate - The end date and end time of the event the local timezone in UTC zone using ISO-8601 format', () => {
        expect(parsedEventJSONLD.endDate).toBe('2019-06-15T09:30:00+02:00');
      });

      it('image is a repeated URL', () => {
        expect(parsedEventJSONLD.image).toEqual(
          `${event.image.base}${event.image.filename}`,
        );
      });

      it('location.name is the detailed name of the place or venue where the event is being held.', () => {
        expect(parsedEventJSONLD.location.name).toBe(event.location.name);
      });

      it('offers is a nested schema.org Offer', () => {
        expect(parsedEventJSONLD.offers['@type']).toBe('Offer');
      });

      it('offers.url - The URL of a page providing the ability to buy tickets', () => {
        expect(parsedEventJSONLD.offers.url).toBe(
          'https://www.voulez-vous.fr/',
        );
      });
    });
  });
  describe('an event with a ticketing catalogue', () => {
    // A date still to come: a past date claims no availability.
    const upcoming = {
      begin: '2099-06-15T18:00:00.000Z',
      end: '2099-06-15T20:00:00.000Z',
    };

    const ticketed = JSON.parse(
      getTimingJSONLD(
        {
          ...event,
          status: 1,
          offersAggregate: {
            availability: 'limited',
            pricing: 'paid',
            price: { minCents: 1150, maxCents: 2300, currency: 'EUR' },
            links: [
              { provider: 'billetweb', url: 'https://billetweb.fr/event/1' },
            ],
          },
        },
        upcoming,
      ),
    );

    it('offers.price is the lowest price, in major units, with its currency', () => {
      expect(ticketed.offers.price).toBe(11.5);
      expect(ticketed.offers.priceCurrency).toBe('EUR');
    });

    it('offers.url is the ticketing source, not the registration link', () => {
      expect(ticketed.offers.url).toBe('https://billetweb.fr/event/1');
    });

    it('a sold-out date says SoldOut even when another date still sells', () => {
      const soldOutDate = {
        ...upcoming,
        availability: [{ provider: 'billetweb', status: 'soldOut' }],
      };
      const parsed = JSON.parse(
        getTimingJSONLD(
          {
            ...event,
            status: 1,
            offersAggregate: {
              availability: 'available',
              price: null,
              links: null,
            },
          },
          soldOutDate,
        ),
      );

      expect(parsed.offers.availability).toBe('https://schema.org/SoldOut');
    });

    it('a date with no rows of its own claims nothing, whatever the event summary says', () => {
      expect(ticketed.offers.availability).toBeUndefined();
    });

    it("the event list's first-to-last span reads the event summary", () => {
      const parsed = JSON.parse(
        getTimingJSONLD(
          {
            ...event,
            status: 1,
            offersAggregate: {
              availability: 'limited',
              price: null,
              links: null,
            },
          },
          upcoming,
          'Europe/Paris',
          { wholeEvent: true },
        ),
      );

      expect(parsed.offers.availability).toBe('https://schema.org/InStock');
    });
  });

  // The old path's callers pass the event cut down to one date: it is read as
  // that date, not as an event whose summary speaks for its other dates.
  describe('the deprecated toEventSchema path', () => {
    const formatDate = (date) => new Date(date).toISOString();
    const cut = {
      ...event,
      status: 1,
      offersAggregate: {
        availability: 'available',
        pricing: 'paid',
        price: null,
        links: null,
      },
      timings: [
        {
          begin: '2099-06-15T06:30:00.000Z',
          end: '2099-06-15T07:30:00.000Z',
        },
      ],
    };

    it("reads a one-date event as that date, not the event's summary", () => {
      expect(
        deprecatedToEventSchema(cut, { formatDate }).offers,
      ).not.toHaveProperty('availability');
    });

    it('keeps an explicit null `timing`: the whole event', () => {
      expect(
        deprecatedToEventSchema(cut, { formatDate, timing: null }).offers
          .availability,
      ).toBe('https://schema.org/InStock');
    });

    it('reads an undefined `timing` as none given', () => {
      expect(
        deprecatedToEventSchema(cut, { formatDate, timing: undefined }).offers,
      ).not.toHaveProperty('availability');
    });

    it('keeps an explicit `timing`', () => {
      const soldOut = {
        ...cut.timings[0],
        availability: [{ provider: 'mapado', status: 'soldOut' }],
      };

      expect(
        deprecatedToEventSchema(cut, { formatDate, timing: soldOut }).offers
          .availability,
      ).toBe('https://schema.org/SoldOut');
    });
  });

  // The templates write it into an inline <script> (`{{{JSONLD}}}`).
  it('cannot close the script element it is written into', () => {
    const json = getTimingJSONLD(
      { ...event, title: 'Avant</script><script>alert(1)</script>' },
      timing,
    );

    expect(json).not.toContain('<');
    expect(JSON.parse(json).name).toBe(
      'Avant</script><script>alert(1)</script>',
    );
  });
});
