import { afterEach, expect, test } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

afterEach(cleanup);

function openPage(path) {
  window.history.replaceState(null, "", `/Gyk-React-App/${path}`);
  render(<App />);
}

test("keeps navigation and nested routes under the GitHub Pages base", async () => {
  openPage("");
  expect(screen.getByRole("heading", { name: "GYK Hukuk Sizlerle" })).toBeVisible();
  const about = screen.getByRole("link", { name: "About" });
  expect(about).toHaveAttribute("href", "/Gyk-React-App/about");
  fireEvent.click(about);
  for (const section of ["Vision", "Mission", "Vision"]) {
    const link = await screen.findByRole("link", { name: section });
    const path = `/Gyk-React-App/about/${section.toLowerCase()}`;
    expect(link).toHaveAttribute("href", path);
    fireEvent.click(link);
    expect(await screen.findByRole("heading", { name: `Our ${section}` })).toBeVisible();
    expect(window.location.pathname).toBe(path);
  }
});

test("matches a blog detail route", () => {
  openPage("blog/1");
  expect(screen.getByRole("heading", { name: "Blog Title" })).toBeVisible();
});

test("renders the fallback for an unknown route", () => {
  openPage("missing-page");
  expect(screen.getByRole("heading", { name: "Site on progress.." })).toBeVisible();
});
