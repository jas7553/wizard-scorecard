import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { describe, expect, it } from "@jest/globals";
import { configureStore } from "@reduxjs/toolkit";
import "@testing-library/jest-dom/jest-globals";
import { render, screen } from "@testing-library/react";
import React from "react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";

import Home from "../components/Home";
import players, { addPlayer } from "../features/players";
import scorecard from "../features/scorecard";

const renderHome = (gameInProgress: boolean) => {
  const store = configureStore({ reducer: { players, scorecard } });
  if (gameInProgress) {
    store.dispatch(addPlayer({ id: "a", name: "A" }));
  }
  render(
    <Provider store={store}>
      <MemoryRouter>
        <ChakraProvider value={defaultSystem}>
          <Home />
        </ChakraProvider>
      </MemoryRouter>
    </Provider>,
  );
};

describe("Home", () => {
  it("offers to resume only when a game is in progress", () => {
    renderHome(false);
    expect(screen.queryByText("Resume Game")).not.toBeInTheDocument();
  });

  it("shows Resume Game when a dealer is set", () => {
    renderHome(true);
    expect(screen.getByText("Resume Game")).toBeInTheDocument();
  });
});
