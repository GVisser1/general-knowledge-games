import { describe, expect, it } from "vite-plus/test";
import { FULL_VIEWPORT, getZoom, panViewport, zoomViewport } from "../mapViewport";

describe("mapViewport", () => {
  it("keeps the point under the cursor in place when zooming", () => {
    const focus = { x: 250, y: 100 };

    const zoomed = zoomViewport(FULL_VIEWPORT, 2, focus);

    expect(getZoom(zoomed)).toBe(2);
    expect((focus.x - zoomed.x) / zoomed.width).toBeCloseTo(focus.x / FULL_VIEWPORT.width);
    expect((focus.y - zoomed.y) / zoomed.height).toBeCloseTo(focus.y / FULL_VIEWPORT.height);
  });

  it("can't zoom out further than the whole world", () => {
    expect(zoomViewport(FULL_VIEWPORT, 0.5, { x: 500, y: 200 })).toEqual(FULL_VIEWPORT);
  });

  it("stops at the deepest zoom", () => {
    expect(getZoom(zoomViewport(FULL_VIEWPORT, 100, { x: 500, y: 200 }))).toBe(12);
  });

  it("can't drag the map out of view", () => {
    const zoomed = zoomViewport(FULL_VIEWPORT, 2, { x: 0, y: 0 });

    expect(panViewport(zoomed, 300, 300)).toMatchObject({ x: 0, y: 0 });
    expect(panViewport(zoomed, -100, 0).x).toBe(100);
  });
});
