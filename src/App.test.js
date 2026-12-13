import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./components/Particle", () => () => null);
jest.mock("./components/ScrollToTop", () => () => null);

test("shows the profile name and supplied portrait", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: "Ahmed Ridha Lazhari" })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("img", { name: "Portrait of Ahmed Ridha Lazhari" })
  ).toBeInTheDocument();
});
