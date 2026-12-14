import { lazy, Suspense } from "react";
import type { ComponentProps } from "react";

// The map's shapes and projection code are 150 KB, so games that only show it after a round load it when needed.
const MapView = lazy(async () => ({ default: (await import("./MapView")).MapView }));

export const LazyWorldMap = (props: ComponentProps<typeof MapView>): React.JSX.Element => (
  <Suspense fallback={<div className="aspect-1000/436 w-full rounded-lg border bg-map-water" />}>
    <MapView {...props} />
  </Suspense>
);
