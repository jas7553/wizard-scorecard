import { describe, expect, it } from "@jest/globals";

import reducer, {
  addPlayer,
  advanceDealer,
  removeDealer,
  unadvanceDealer,
} from "../features/players";

const withPlayers = (...ids: string[]) =>
  ids.reduce(
    (state, id) => reducer(state, addPlayer({ id, name: id })),
    reducer(undefined, { type: "init" }),
  );

describe("players", () => {
  it("makes the first player added the dealer", () => {
    expect(withPlayers("a", "b", "c").dealerId).toBe("a");
  });

  it("advances the dealer and wraps to the first player", () => {
    let state = withPlayers("a", "b", "c");
    state = reducer(state, advanceDealer());
    expect(state.dealerId).toBe("b");
    state = reducer(reducer(state, advanceDealer()), advanceDealer());
    expect(state.dealerId).toBe("a");
  });

  it("unadvances the dealer and wraps to the last player", () => {
    const state = reducer(withPlayers("a", "b", "c"), unadvanceDealer());
    expect(state.dealerId).toBe("c");
  });

  it("leaves a missing dealer unset when rotating", () => {
    const state = reducer(withPlayers("a", "b"), removeDealer());
    expect(reducer(state, advanceDealer()).dealerId).toBeNull();
  });
});
