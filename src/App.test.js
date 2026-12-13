import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "./App";
import portfolio from "./data/portfolio.json";
import generateCv from "./utils/generateCv";
import { PDFDocument } from "pdf-lib";

jest.mock("./components/Particle", () => () => null);
jest.mock("./components/ScrollToTop", () => () => null);

beforeAll(() => {
  URL.createObjectURL = jest.fn(() => "blob:portfolio-test");
  URL.revokeObjectURL = jest.fn();
});

beforeEach(() => {
  window.location.hash = "#/";
});

test("shows profile content from the portfolio data", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: portfolio.profile.name })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("img", { name: portfolio.profile.portraitAlt })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: portfolio.cv.buttonLabel })
  ).toBeInTheDocument();
});

test("renders the configured projects", async () => {
  render(<App />);
  const projectNavigation = portfolio.navigation.items.find(
    (item) => item.icon === "projects"
  );
  fireEvent.click(
    screen.getByRole("link", { name: projectNavigation.label })
  );

  expect(
    await screen.findByRole("heading", { name: portfolio.projects.heading })
  ).toBeInTheDocument();
  portfolio.projects.items.forEach((project) => {
    expect(
      screen.getByRole("heading", { name: project.title })
    ).toBeInTheDocument();
  });
});

test("generates a PDF using the current JSON metadata", async () => {
  const updatedPortfolio = {
    ...portfolio,
    site: {
      ...portfolio.site,
      title: "Updated Portfolio CV",
    },
  };
  const bytes = await generateCv(updatedPortfolio);
  const document = await PDFDocument.load(bytes);

  expect(document.getTitle()).toBe(updatedPortfolio.site.title);
  expect(document.getPageCount()).toBeGreaterThan(0);
});

test("downloads a newly generated CV PDF", async () => {
  const anchorClick = jest
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(() => {});
  render(<App />);

  fireEvent.click(
    screen.getByRole("button", { name: portfolio.cv.buttonLabel })
  );
  await waitFor(() => expect(anchorClick).toHaveBeenCalledTimes(1));

  const lastCreatedFile =
    URL.createObjectURL.mock.calls[URL.createObjectURL.mock.calls.length - 1][0];
  expect(lastCreatedFile.type).toBe("application/pdf");
  anchorClick.mockRestore();
});
