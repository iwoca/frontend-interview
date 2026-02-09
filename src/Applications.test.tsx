import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Applications from "./Applications";

vi.mock("./api/applications", () => ({
  fetchApplications: vi.fn(),
}));

import { fetchApplications } from "./api/applications";

const makeApp = (id: number) => ({
  id,
  loan_amount: 1000 + id,
  first_name: "First",
  last_name: `User${id}`,
  company: `Company ${id}`,
  email: `user${id}@example.com`,
  date_created: "2022-01-27T15:37:16.891Z",
  expiry_date: "2025-05-12T07:10:53.489Z",
});

describe("<Applications />", () => {
  it("loads first page then appends next page on Load more, and hides button when no next page", async () => {
    (fetchApplications as any)
      .mockResolvedValueOnce({
        data: [1, 2, 3, 4, 5].map(makeApp),
        hasNext: true,
      })
      .mockResolvedValueOnce({
        data: [6, 7, 8, 9, 10].map(makeApp),
        hasNext: false,
      });

    const user = userEvent.setup();
    render(<Applications />);

    expect(await screen.findByText("Company 1")).toBeInTheDocument();
    expect(screen.getByText("Company 5")).toBeInTheDocument();

    expect(fetchApplications).toHaveBeenNthCalledWith(1, 1);

    await user.click(screen.getByRole("button", { name: /load more/i }));

    expect(await screen.findByText("Company 10")).toBeInTheDocument();
    expect(fetchApplications).toHaveBeenNthCalledWith(2, 2);

    expect(
      screen.queryByRole("button", { name: /load more/i })
    ).not.toBeInTheDocument();
  });

  it("shows an error message when the initial load fails", async () => {
    (fetchApplications as any).mockRejectedValueOnce(new Error("boom"));

    render(<Applications />);

    expect(
      await screen.findByRole("alert")
    ).toHaveTextContent(/couldn’t load applications/i);
  });
});
