import clsx from "clsx";
import { isEqual, isNil } from "lodash-es";
import type { Dispatch, PointerEvent, ReactNode, SetStateAction } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { ExpandIcon, MinusIcon, PlusIcon, ResetIcon } from "../../shared/icons";
import type { Country, GeoPoint } from "./countries";
import type { MapViewport } from "./mapViewport";
import { FULL_VIEWPORT, getZoom, panViewport, toMapPoint, zoomViewport, zoomViewportAtCenter } from "./mapViewport";
import type { MapProjection } from "./worldGeography";
import { isSmallCountry, WORLD_MAP } from "./worldGeography";

const MARKER_RADIUS = 14;
const MARKER_DOT_RADIUS = 3;
const GUESS_DOT_RADIUS = 5;
const BUTTON_ZOOM_FACTOR = 2;
const WHEEL_ZOOM_SPEED = 0.002;
// A pointer that moves less than this many pixels between pressing and releasing clicked; further, it dragged.
const DRAG_THRESHOLD = 5;

type MapGuess = {
  point: GeoPoint;
  /** Where in the highlighted country the guess was closest to; a line connects the two. */
  nearestPoint: GeoPoint;
};

type WorldMapProps = {
  label: string;
  highlightedCountry?: Country;
  guess?: MapGuess;
  /** A country just found, lit up on top of the map while it fades away over `fadeMs`. */
  fadingCountry?: Country;
  fadeMs?: number;
  /** Earlier clicks that missed, marked on the map. */
  misses?: GeoPoint[];
  /** Makes the map clickable, reporting where on the globe the click was. */
  onSelectPoint?: (point: GeoPoint) => void;
  /** Lets the player zoom with the wheel, a pinch or the buttons, and move the map by dragging. */
  isZoomable?: boolean;
  /** Shows a button to see the map larger; a click on a map that isn't for picking a point does the same. */
  onExpand?: () => void;
  /** The part of the map in view, for keeping the zoom beyond this map's own life. The map keeps its own without it. */
  viewport?: MapViewport;
  onViewportChange?: Dispatch<SetStateAction<MapViewport>>;
  /** Where the reset button goes back to: the whole map, unless the game starts somewhere else. */
  homeViewport?: MapViewport;
  /** Which longitude is in the middle of the map; Europe and Africa by default. */
  projection?: MapProjection;
};

type PointerGesture = {
  pointers: Map<number, { x: number; y: number }>;
  hasMoved: boolean;
  start: { x: number; y: number };
};

type MapButtonProps = {
  label: string;
  onClick: () => void;
  children: ReactNode;
};

const MapButton = ({ label, onClick, children }: MapButtonProps): React.JSX.Element => (
  <button
    type="button"
    aria-label={label}
    title={label}
    onClick={onClick}
    className="cursor-pointer rounded-md border bg-surface p-1.5 shadow-sm hover:bg-surface-raised"
  >
    {children}
  </button>
);

const getDistance = (first: { x: number; y: number }, second: { x: number; y: number }): number =>
  Math.hypot(first.x - second.x, first.y - second.y);

export const WorldMap = ({
  label,
  highlightedCountry,
  guess,
  misses = [],
  fadingCountry,
  fadeMs,
  onSelectPoint,
  isZoomable = false,
  onExpand,
  viewport: controlledViewport,
  onViewportChange,
  homeViewport = FULL_VIEWPORT,
  projection = WORLD_MAP,
}: WorldMapProps): React.JSX.Element => {
  const { messages } = useLanguage();
  const svgRef = useRef<SVGSVGElement>(null);
  const gestureRef = useRef<PointerGesture>({ pointers: new Map(), hasMoved: false, start: { x: 0, y: 0 } });
  const [ownViewport, setOwnViewport] = useState<MapViewport>(FULL_VIEWPORT);
  const viewport = controlledViewport ?? ownViewport;
  const setViewport = onViewportChange ?? setOwnViewport;
  const zoom = getZoom(viewport);

  // React's wheel listener is passive, so it can't stop the page from scrolling while the wheel zooms the map.
  useEffect(() => {
    const svg = svgRef.current;
    if (!isZoomable || isNil(svg)) {
      return undefined;
    }
    const handleWheel = (event: WheelEvent): void => {
      event.preventDefault();
      const bounds = svg.getBoundingClientRect();
      setViewport((current) =>
        zoomViewport(
          current,
          Math.exp(-event.deltaY * WHEEL_ZOOM_SPEED),
          toMapPoint(current, bounds, event.clientX, event.clientY),
        ),
      );
    };
    svg.addEventListener("wheel", handleWheel, { passive: false });
    return (): void => svg.removeEventListener("wheel", handleWheel);
  }, [isZoomable, setViewport]);

  const handlePointerDown = (event: PointerEvent<SVGSVGElement>): void => {
    const gesture = gestureRef.current;
    if (gesture.pointers.size === 0) {
      gesture.hasMoved = false;
      gesture.start = { x: event.clientX, y: event.clientY };
    }
    gesture.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    // Keeps the drag going when the pointer leaves the map. jsdom, which the tests run in, doesn't have it.
    if ("setPointerCapture" in event.currentTarget) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerMove = (event: PointerEvent<SVGSVGElement>): void => {
    const gesture = gestureRef.current;
    const previous = gesture.pointers.get(event.pointerId);
    if (isNil(previous)) {
      return;
    }
    const otherPointer = [...gesture.pointers.entries()].find(([pointerId]) => pointerId !== event.pointerId)?.[1];
    const current = { x: event.clientX, y: event.clientY };
    gesture.pointers.set(event.pointerId, current);
    if (getDistance(current, gesture.start) > DRAG_THRESHOLD) {
      gesture.hasMoved = true;
    }
    if (!isZoomable || !gesture.hasMoved) {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    if (otherPointer) {
      const middle = { x: (current.x + otherPointer.x) / 2, y: (current.y + otherPointer.y) / 2 };
      const factor = getDistance(current, otherPointer) / getDistance(previous, otherPointer);
      setViewport((view) => zoomViewport(view, factor, toMapPoint(view, bounds, middle.x, middle.y)));
      return;
    }
    setViewport((view) =>
      panViewport(
        view,
        ((current.x - previous.x) / bounds.width) * view.width,
        ((current.y - previous.y) / bounds.height) * view.height,
      ),
    );
  };

  const getCursorClassName = (): string | undefined => {
    if (onSelectPoint) {
      return "cursor-crosshair";
    }
    if (isZoomable) {
      return "cursor-grab active:cursor-grabbing";
    }
    return onExpand && "cursor-zoom-in";
  };

  const handlePointerUp = (event: PointerEvent<SVGSVGElement>): void => {
    const gesture = gestureRef.current;
    const wasClick = gesture.pointers.size === 1 && !gesture.hasMoved;
    gesture.pointers.delete(event.pointerId);
    if (!wasClick) {
      return;
    }
    if (isNil(onSelectPoint)) {
      // On a map that can be zoomed, a click is part of moving around it, so it doesn't open the larger view.
      if (!isZoomable) {
        onExpand?.();
      }
      return;
    }
    const point = projection.unproject(
      toMapPoint(viewport, event.currentTarget.getBoundingClientRect(), event.clientX, event.clientY),
    );
    if (point) {
      onSelectPoint(point);
    }
  };

  const handlePointerCancel = (event: PointerEvent<SVGSVGElement>): void => {
    gestureRef.current.pointers.delete(event.pointerId);
  };

  const highlightedId = highlightedCountry?.numericCode;
  const land = useMemo(
    () => (
      <g className="fill-map-land stroke-map-water stroke-[0.5]">
        {projection.shapes.map((shape) => (
          <path
            key={shape.key}
            d={shape.path}
            vectorEffect="non-scaling-stroke"
            className={clsx(!isNil(highlightedId) && shape.id === highlightedId && "fill-map-highlight")}
          />
        ))}
      </g>
    ),
    [highlightedId, projection],
  );

  const fadingMarker =
    fadingCountry && isSmallCountry(fadingCountry) ? projection.project(fadingCountry.location) : undefined;
  const marker =
    highlightedCountry && isSmallCountry(highlightedCountry)
      ? projection.project(highlightedCountry.location)
      : undefined;
  const guessPoint = guess ? projection.project(guess.point) : undefined;

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`${viewport.x} ${viewport.y} ${viewport.width} ${viewport.height}`}
        role="img"
        aria-label={label}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className={clsx(
          "block w-full rounded-lg border bg-map-water select-none",
          // Zoomed out, a swipe over the map still scrolls the page on a phone; zoomed in, it moves the map.
          isZoomable && (zoom > 1 ? "touch-none" : "touch-pan-x touch-pan-y"),
          getCursorClassName(),
        )}
      >
        {land}
        {fadingCountry && (
          <g
            key={fadingCountry.code}
            style={{ animationDuration: `${fadeMs}ms` }}
            className="pointer-events-none fill-success stroke-success motion-safe:animate-fade-out"
          >
            {projection.shapes
              .filter((shape) => shape.id === fadingCountry.numericCode)
              .map((shape) => (
                <path key={shape.key} d={shape.path} vectorEffect="non-scaling-stroke" className="stroke-[0.5]" />
              ))}
            {fadingMarker && (
              <circle
                cx={fadingMarker.x}
                cy={fadingMarker.y}
                r={MARKER_RADIUS / zoom}
                vectorEffect="non-scaling-stroke"
                className="fill-none stroke-3"
              />
            )}
          </g>
        )}
        {marker && (
          <g className="fill-map-highlight stroke-map-highlight">
            <circle
              cx={marker.x}
              cy={marker.y}
              r={MARKER_RADIUS / zoom}
              vectorEffect="non-scaling-stroke"
              className="fill-none stroke-3"
            />
            <circle cx={marker.x} cy={marker.y} r={MARKER_DOT_RADIUS / zoom} />
          </g>
        )}
        {misses.map((miss, index) => {
          const missPoint = projection.project(miss);
          return (
            missPoint && (
              <circle
                key={index}
                cx={missPoint.x}
                cy={missPoint.y}
                r={GUESS_DOT_RADIUS / zoom}
                vectorEffect="non-scaling-stroke"
                className="fill-danger stroke-map-water stroke-2"
              />
            )
          );
        })}
        {guess && guessPoint && (
          <g className="fill-foreground stroke-foreground">
            <path
              d={projection.getRoutePath(guess.point, guess.nearestPoint)}
              vectorEffect="non-scaling-stroke"
              className="fill-none stroke-2 [stroke-dasharray:6_4]"
            />
            <circle
              cx={guessPoint.x}
              cy={guessPoint.y}
              r={GUESS_DOT_RADIUS / zoom}
              vectorEffect="non-scaling-stroke"
              className="stroke-map-water stroke-2"
            />
          </g>
        )}
      </svg>
      <div className="absolute top-2 right-2 flex gap-1">
        {isZoomable && (
          <>
            <MapButton
              label={messages.game.zoomIn}
              onClick={() => setViewport(zoomViewportAtCenter(viewport, BUTTON_ZOOM_FACTOR))}
            >
              <PlusIcon />
            </MapButton>
            <MapButton
              label={messages.game.zoomOut}
              onClick={() => setViewport(zoomViewportAtCenter(viewport, 1 / BUTTON_ZOOM_FACTOR))}
            >
              <MinusIcon />
            </MapButton>
            {!isEqual(viewport, homeViewport) && (
              <MapButton label={messages.game.resetZoom} onClick={() => setViewport(homeViewport)}>
                <ResetIcon />
              </MapButton>
            )}
          </>
        )}
        {onExpand && (
          <MapButton label={messages.game.viewLarger} onClick={onExpand}>
            <ExpandIcon />
          </MapButton>
        )}
      </div>
    </div>
  );
};
