import { describe, expect, it } from "vitest";
import { isLegacyOperationalPath, isRetiredWebPath } from "../podcastRoutes";

describe("old booking URLs on the web", () => {
  it("retires the booking and helper pages", () => {
    for (const p of ["/find", "/helpers", "/helper/abc", "/join", "/track/1", "/bookings", "/household-admin", "/home"]) {
      expect(isRetiredWebPath(p)).toBe(true);
    }
  });
  it("keeps the legal pages and the sign-in return", () => {
    for (const p of ["/privacy", "/terms", "/safety", "/cover", "/helper-terms", "/auth"]) {
      expect(isRetiredWebPath(p)).toBe(false);
      expect(isLegacyOperationalPath(p)).toBe(true);
    }
  });
  it("leaves podcast pages alone", () => {
    for (const p of ["/", "/episodes", "/episodes/ep-6", "/about", "/contact"]) {
      expect(isRetiredWebPath(p)).toBe(false);
    }
  });
});
