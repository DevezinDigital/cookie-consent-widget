/**
 * CookieProvider wraps the whole site. If it waits for the browser before
 * rendering its children, search engines and link previews get an empty page.
 */
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, it, expect, vi } from "vitest";
import { CookieProvider, useCookieConsent } from "../context/CookieProvider";

const config = {
  analyticsService: { initialize: vi.fn(), trackEvent: vi.fn() },
};

function Status() {
  const { initialized, hasConsent } = useCookieConsent();
  return createElement("p", null, `${initialized}/${hasConsent}`);
}

describe("CookieProvider on the server", () => {
  const html = renderToString(
    createElement(CookieProvider, {
      config,
      children: [
        createElement("h1", { key: "page" }, "Page content"),
        createElement(Status, { key: "status" }),
      ],
    }),
  );

  it("includes the page in the HTML", () => {
    expect(html).toContain("<h1>Page content</h1>");
  });

  it("reports that stored consent has not been read yet", () => {
    expect(html).toContain("false/false");
  });

  it("does not start analytics", () => {
    expect(config.analyticsService.initialize).not.toHaveBeenCalled();
  });
});
