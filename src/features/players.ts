import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { Player } from "../types";

interface PlayerState {
  dealerId: string | null;
  players: Record<string, Player>;
}

export const createPlayer = (name: string): Player => {
  return {
    name,
    id: crypto.randomUUID(),
  };
};

const initialState: PlayerState = {
  dealerId: null,
  players: {},
};

const rotateDealer = (state: PlayerState, step: 1 | -1): string | null => {
  const playerIds = Object.keys(state.players);
  if (state.dealerId === null || playerIds.length === 0) {
    return state.dealerId;
  }
  const n = playerIds.length;
  return playerIds[(playerIds.indexOf(state.dealerId) + step + n) % n];
};

const slice = createSlice({
  name: "players",
  initialState,
  reducers: {
    setDealerId: (state, action: PayloadAction<string>) => {
      state.dealerId = action.payload;
    },
    removeDealer: (state) => {
      state.dealerId = null;
    },
    advanceDealer: (state) => {
      state.dealerId = rotateDealer(state, 1);
    },
    unadvanceDealer: (state) => {
      state.dealerId = rotateDealer(state, -1);
    },
    setPlayers: (state, action: PayloadAction<Record<string, Player>>) => {
      state.players = action.payload;
    },
    addPlayer: (state, action: PayloadAction<Player>) => {
      state.players[action.payload.id] = action.payload;

      if (Object.values(state.players).length === 1) {
        state.dealerId = action.payload.id;
      }
    },
    removePlayer: (state, action: PayloadAction<string>) => {
      delete state.players[action.payload];
    },
  },
});

export const {
  setDealerId,
  removeDealer,
  advanceDealer,
  unadvanceDealer,
  setPlayers,
  addPlayer,
  removePlayer,
} = slice.actions;

export default slice.reducer;
