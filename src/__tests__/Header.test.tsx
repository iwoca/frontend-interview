import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Header from "../Header";

describe("Header", () => {
  it("should render the title", () => {
    render(<Header />);
    expect(screen.getByText("Application Portal")).toBeInTheDocument();
  });

  it("should render the logo", () => {
    const { container } = render(<Header />);
    const logo = container.querySelector("[class*='logo']");
    expect(logo).toBeTruthy();
  });

  it("should render as h1 element", () => {
    render(<Header />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Application Portal");
  });
});
