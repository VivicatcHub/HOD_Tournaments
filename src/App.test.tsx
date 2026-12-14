import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import App from "./App";

const rows = [
  { NOM: "Alice", VICTOIRES: 2, PARTIES: 5 },
  { NOM: "Bob", VICTOIRES: 5, PARTIES: 6 },
  { NOM: "Chloé", VICTOIRES: 5, PARTIES: 3 },
];

function mockFetch(response: Promise<Response>) {
  const fetchMock = vi.fn(() => response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("App", () => {
  it("shows a loading message, then the sorted ranking", async () => {
    mockFetch(Promise.resolve(new Response(JSON.stringify({ rows }))));
    render(<App />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Chargement du classement",
    );

    // config.json sorts by the 2nd column descending, then the 3rd ascending
    await screen.findByText("Chloé");
    const names = screen
      .getAllByRole("row")
      .slice(1)
      .map((row) => within(row).getAllByRole("cell")[1].textContent);
    expect(names).toEqual(["Chloé", "Bob", "Alice"]);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("shows extra columns only when asked", async () => {
    mockFetch(Promise.resolve(new Response(JSON.stringify({ rows }))));
    render(<App />);
    await screen.findByText("Chloé");

    expect(
      screen.queryByRole("columnheader", { name: "PARTIES" }),
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Afficher colonnes/ }));
    expect(
      screen.getByRole("columnheader", { name: "PARTIES" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("row")[1].children).toHaveLength(4);
  });

  it("shows an error when the sheet cannot be loaded", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    mockFetch(Promise.resolve(new Response("Too many requests", { status: 429 })));
    render(<App />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Impossible de charger le classement",
    );
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });
});
