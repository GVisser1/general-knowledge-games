import type { MapPoint } from "./worldGeography";
import { MAP_HEIGHT, MAP_WIDTH } from "./worldGeography";

/** The part of the map in view, in the map's own coordinates: an SVG viewBox. */
export type MapViewport = {
  x: number;
  y: number;
  width: number;
  height: number;
};

const MAX_ZOOM = 12;

export const FULL_VIEWPORT: MapViewport = { x: 0, y: 0, width: MAP_WIDTH, height: MAP_HEIGHT };

export const getZoom = (viewport: MapViewport): number => MAP_WIDTH / viewport.width;

/** Keeps the viewport between fully zoomed out and the deepest zoom, and inside the map. */
const clampViewport = (viewport: MapViewport): MapViewport => {
  const width = Math.min(MAP_WIDTH, Math.max(MAP_WIDTH / MAX_ZOOM, viewport.width));
  const height = (width / MAP_WIDTH) * MAP_HEIGHT;
  return {
    x: Math.min(MAP_WIDTH - width, Math.max(0, viewport.x)),
    y: Math.min(MAP_HEIGHT - height, Math.max(0, viewport.y)),
    width,
    height,
  };
};

/**
 * The smallest view, at the map's shape, that holds the box from `topLeft` to `bottomRight` in the middle; moved back
 * inside the map where the box is near its edge.
 */
export const getViewportAround = (topLeft: MapPoint, bottomRight: MapPoint): MapViewport => {
  const boxWidth = bottomRight.x - topLeft.x;
  const boxHeight = bottomRight.y - topLeft.y;
  const width = Math.max(boxWidth, (boxHeight / MAP_HEIGHT) * MAP_WIDTH);
  const height = (width / MAP_WIDTH) * MAP_HEIGHT;
  return clampViewport({
    x: topLeft.x - (width - boxWidth) / 2,
    y: topLeft.y - (height - boxHeight) / 2,
    width,
    height,
  });
};

/** Zooms in (factor above 1) or out, keeping `focus` at the same spot on screen. */
export const zoomViewport = (viewport: MapViewport, factor: number, focus: MapPoint): MapViewport => {
  const width = viewport.width / factor;
  const scale = width / viewport.width;
  return clampViewport({
    x: focus.x - (focus.x - viewport.x) * scale,
    y: focus.y - (focus.y - viewport.y) * scale,
    width,
    height: viewport.height * scale,
  });
};

export const zoomViewportAtCenter = (viewport: MapViewport, factor: number): MapViewport =>
  zoomViewport(viewport, factor, { x: viewport.x + viewport.width / 2, y: viewport.y + viewport.height / 2 });

/** Moves the view by a distance in map coordinates, the way dragging the map moves it. */
export const panViewport = (viewport: MapViewport, deltaX: number, deltaY: number): MapViewport =>
  clampViewport({ ...viewport, x: viewport.x - deltaX, y: viewport.y - deltaY });

/** Converts a point on screen to the map's coordinates, for a map element showing `viewport`. */
export const toMapPoint = (viewport: MapViewport, bounds: DOMRect, clientX: number, clientY: number): MapPoint => ({
  x: viewport.x + ((clientX - bounds.left) / bounds.width) * viewport.width,
  y: viewport.y + ((clientY - bounds.top) / bounds.height) * viewport.height,
});
