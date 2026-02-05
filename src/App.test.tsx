import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import App from "./App";

vi.mock("./api/applications", () => ({
  fetchApplications: vi.fn().mockResolvedValue({
    data: [],
    hasNext: false,
  }),
}));

test('renders "Application Portal" title', () => {
  render(<App />);
  expect(screen.getByText(/application portal/i)).toBeInTheDocument();
});
