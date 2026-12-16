7. null + 5
- My prediction: NaN — object
- Actual result: 5 — number
- Why I was wrong: I misunderstood how JavaScript handles null in arithmetic. It converts null to 0, so the result is 5.
8. undefined + 5
- My prediction: undefined — undefined
- Actual result: NaN — number
- Why I was wrong: I assumed undefined would remain undefined. However, JavaScript converts it to NaN during numeric arithmetic.
18. Number("Hello")
- My predicted result: NaN
- Actual result: NaN
- Why I was wrong: My result was correct, but I incorrectly identified its type. NaN is a special value of the number type.
19. typeof null
- My predicted result: object
- Actual result: "object" — string
- Why I was wrong: I confused the returned value with its type. The typeof operator returns a string, even though its result here is "object".
20. typeof NaN
- My predicted result: number
- Actual result: "number" — string
- Why I was wrong: Again, I confused the returned value with its type. typeof NaN returns the string "number".