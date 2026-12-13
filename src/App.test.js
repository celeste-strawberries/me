import { render, screen } from "@testing-library/react";
import App from "./App";

test("shows the profile name and supplied portrait", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: /ahmed ridha lazhari/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("img", { name: "Portrait of Ahmed Ridha Lazhari" })
  ).toBeInTheDocument();
});
