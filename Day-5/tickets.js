const tickets =
[
  {
    "id": 1,
    "customer": "Hamza Javed",
    "category": "account",
    "status": "resolved",
    "createdAt": "2026-12-05T15:00:00Z",
    "resolvedAt": "2026-12-07T15:00:00Z",
    "agent": "Ahmed"
  },
  {
    "id": 2,
    "customer": "Ali Raza",
    "category": "technical",
    "status": "resolved",
    "createdAt": "2026-12-02T10:45:00Z",
    "resolvedAt": "2026-12-03T00:15:00Z",
    "agent": "Sana"
  },
  {
    "id": 3,
    "customer": "Bilal Ahmed",
    "category": "Billing",
    "status": "resolved",
    "createdAt": "2026-12-08T09:45:00Z",
    "resolvedAt": "2026-12-08T16:45:00Z",
    "agent": "Sana"
  },
  {
    "id": 4,
    "customer": "Sara Khan",
    "category": "delivery",
    "status": "Resolved",
    "createdAt": "2026-12-05T17:00:00Z",
    "resolvedAt": null,
    "agent": null
  },
  {
    "id": 5,
    "customer": "Zainab Iqbal",
    "category": "technical",
    "status": "open",
    "createdAt": "2026-12-12T10:00:00Z",
    "resolvedAt": null,
    "agent": null
  },
  {
    "id": 6,
    "customer": "Sara Khan",
    "category": "TECHNICAL",
    "status": "resolved",
    "createdAt": "2026-12-11T16:45:00Z",
    "resolvedAt": "2026-12-12T17:45:00Z",
    "agent": "Sana"
  },
  {
    "id": 7,
    "customer": "Fatima Noor",
    "category": "account",
    "status": "open",
    "createdAt": null,
    "resolvedAt": null,
    "agent": null
  },
  {
    "id": 8,
    "customer": "Zainab Iqbal",
    "category": "billing",
    "status": "open",
    "createdAt": "2026-12-17T15:15:00Z",
    "resolvedAt": null,
    "agent": "Sana"
  },
  {
    "id": 9,
    "customer": "Fatima Noor",
    "category": "billing",
    "status": "open",
    "createdAt": "2026-12-18T14:30:00Z",
    "resolvedAt": null,
    "agent": null
  },
  {
    "id": 10,
    "customer": "Ali Raza",
    "category": " account ",
    "status": "open",
    "createdAt": "2026-12-03T13:45:00Z",
    "resolvedAt": null,
    "agent": null
  },
  {
    "id": 11,
    "customer": "Ali Raza",
    "category": "account",
    "status": "open",
    "createdAt": "2026-12-19T16:30:00Z",
    "resolvedAt": null,
    "agent": null
  },
  {
    "id": 12,
    "customer": "Omar Farooq",
    "category": "account",
    "status": "OPEN",
    "createdAt": "2026-12-06T10:45:00Z",
    "resolvedAt": "2026-12-07T04:45:00Z",
    "agent": "Kamran"
  },
  {
    "id": 13,
    "customer": "Hamza Javed",
    "category": "delivery",
    "status": "resolved",
    "createdAt": "2026-12-16T10:15:00Z",
    "resolvedAt": "2026-12-17T05:45:00Z",
    "agent": "Kamran"
  },
  {
    "id": 14,
    "customer": "Sara Khan",
    "category": "account",
    "status": "in-progress",
    "createdAt": "2026-12-14T14:45:00Z",
    "resolvedAt": null,
    "agent": "Sana"
  },
  {
    "id": 15,
    "customer": "Ali Raza",
    "category": "Delivery",
    "status": "resolved",
    "createdAt": "2026-12-05T12:15:00Z",
    "resolvedAt": "2026-12-06T23:45:00Z",
    "agent": "Sana"
  },
  {
    "id": 16,
    "customer": "Usman Tariq",
    "category": "technical",
    "status": "open",
    "createdAt": "2026-12-14T17:30:00Z",
    "resolvedAt": null,
    "agent": null
  },
  {
    "id": 17,
    "customer": "Danish Ali",
    "category": "billing",
    "status": "resolved",
    "createdAt": "2026-12-15T17:45:00Z",
    "resolvedAt": "2026-12-16T09:15:00Z",
    "agent": "Nida"
  },
  {
    "id": 18,
    "customer": "Usman Tariq",
    "category": "delivery",
    "status": "in-progress",
    "resolvedAt": null,
    "agent": "Nida"
  },
  {
    "id": 19,
    "customer": "Hina Shah",
    "category": "billing",
    "status": "resolved",
    "createdAt": "2026-12-11T09:00:00Z",
    "resolvedAt": "2026-12-14T07:00:00Z",
    "agent": "Sana"
  },
  {
    "id": 20,
    "customer": "Zainab Iqbal",
    "category": "billing",
    "status": "resolved",
    "createdAt": "2026-12-03T12:45:00Z",
    "resolvedAt": "2026-12-05T11:15:00Z",
    "agent": "Kamran"
  },
  {
    "id": 21,
    "customer": "Sara Khan",
    "category": "billing",
    "status": "resolved",
    "createdAt": "2026-12-04T16:45:00Z",
    "resolvedAt": "2026-12-05T04:45:00Z",
    "agent": "Kamran"
  },
  {
    "id": 22,
    "customer": "Usman Tariq",
    "category": "account",
    "status": "resolved",
    "createdAt": "not-a-date",
    "resolvedAt": "2026-12-12T13:45:00Z",
    "agent": "Sana"
  },
  {
    "id": 23,
    "customer": "Hamza Javed",
    "category": "billing",
    "status": "open",
    "createdAt": "2026-12-17T13:00:00Z",
    "resolvedAt": null,
    "agent": "Kamran"
  },
  {
    "id": 24,
    "customer": "Ayesha Malik",
    "category": "technical",
    "status": "open",
    "createdAt": "2026-12-12T12:30:00Z",
    "resolvedAt": null,
    "agent": null
  },
  {
    "id": 25,
    "customer": "Zainab Iqbal",
    "category": "technical",
    "status": "resolved",
    "createdAt": "2026-12-07T17:45:00Z",
    "resolvedAt": "2026-12-07T23:15:00Z",
    "agent": "Ahmed"
  },
  {
    "id": 26,
    "customer": "Hina Shah",
    "category": "",
    "status": "open",
    "createdAt": "2026-12-07T14:45:00Z",
    "resolvedAt": null,
    "agent": "Kamran"
  },
  {
    "id": 27,
    "customer": "Zainab Iqbal",
    "category": "billing",
    "status": "resolved",
    "createdAt": "2026-12-08T16:15:00Z",
    "resolvedAt": "2026-12-12T01:15:00Z",
    "agent": "Nida"
  },
  {
    "id": 28,
    "customer": "Zainab Iqbal",
    "category": "account",
    "status": "open",
    "createdAt": "2026-12-03T10:45:00Z",
    "resolvedAt": null,
    "agent": null
  },
  {
    "id": 29,
    "customer": "Usman Tariq",
    "category": "delivery",
    "status": "resolved",
    "createdAt": "2026-12-11T10:45:00Z",
    "resolvedAt": "2026-12-15T08:45:00Z",
    "agent": ""
  },
  {
    "id": 30,
    "customer": "Fatima Noor",
    "category": "technical",
    "status": "open",
    "createdAt": "2026-12-01T11:45:00Z",
    "resolvedAt": null,
    "agent": null
  },
  {
    "id": 31,
    "customer": "Omar Farooq",
    "category": "delivery",
    "status": "resolved",
    "createdAt": "2026-12-12T11:15:00Z",
    "resolvedAt": null,
    "agent": "Sana"
  },
  {
    "id": 32,
    "customer": "Bilal Ahmed",
    "category": "technical",
    "status": "resolved",
    "createdAt": "2026-12-07T09:30:00Z",
    "resolvedAt": "2026-12-10T15:00:00Z",
    "agent": "Sana"
  },
  {
    "id": 33,
    "customer": "Hamza Javed",
    "category": "delivery",
    "status": "in-progress",
    "createdAt": "2026-12-05T09:30:00Z",
    "resolvedAt": null,
    "agent": "Nida"
  },
  {
    "id": 34,
    "customer": "Fatima Noor",
    "category": "technical",
    "status": "resolved",
    "createdAt": "2026-12-10T10:00:00Z",
    "resolvedAt": "2026-12-09T15:00:00Z",
    "agent": "Kamran"
  },
  {
    "id": 35,
    "customer": "Hina Shah",
    "category": "billing",
    "status": "resolved",
    "createdAt": "2026-12-05T11:15:00Z",
    "resolvedAt": "2026-12-08T12:15:00Z",
    "agent": "Ahmed"
  },
  {
    "id": 36,
    "customer": "Hamza Javed",
    "category": "delivery",
    "status": "resolved",
    "createdAt": "2026-12-04T17:00:00Z",
    "resolvedAt": "2026-12-05T00:00:00Z",
    "agent": "Kamran"
  },
  {
    "id": 37,
    "customer": "Zainab Iqbal",
    "category": "delivery",
    "status": "resolved",
    "createdAt": "2026-12-18T09:00:00Z",
    "resolvedAt": "2026-12-22T03:30:00Z",
    "agent": "Sana"
  },
  {
    "id": 38,
    "customer": "Zainab Iqbal",
    "category": "delivery",
    "status": "in-progress",
    "createdAt": "2026-12-17T12:30:00Z",
    "resolvedAt": null,
    "agent": "Sana"
  },
  {
    "id": 39,
    "customer": "Omar Farooq",
    "category": "technical",
    "status": "resolved",
    "createdAt": "2026-12-14T10:45:00Z",
    "resolvedAt": "2026-12-18T01:45:00Z",
    "agent": "Ahmed"
  },
  {
    "id": 40,
    "customer": "Maryam Butt",
    "category": "billing",
    "status": "in-progress",
    "createdAt": "2026-12-07T13:00:00Z",
    "resolvedAt": null,
    "agent": "Sana"
  }
]

module.exports = tickets;