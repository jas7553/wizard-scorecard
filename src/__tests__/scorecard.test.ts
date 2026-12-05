import { describe, expect, it } from "@jest/globals";

import reducer, {
  confirmBets,
  confirmTricks,
  freshScorecard,
} from "../features/scorecard";

const players = {
  a: { id: "a", name: "A" },
  b: { id: "b", name: "B" },
  c: { id: "c", name: "C" },
};

describe("scorecard", () => {
  it("scores 20 + 10 per trick for a hit bet and -10 per trick of error", () => {
    let state = reducer(undefined, freshScorecard(players));
    state = reducer(state, confirmBets({ a: 0, b: 2, c: 1 }));
    state = reducer(state, confirmTricks({ a: 0, b: 2, c: 3 }));

    const round = state.rounds[0];
    expect(round.a.score).toBe(20);
    expect(round.b.score).toBe(40);
    expect(round.c.score).toBe(-20);
  });
});
