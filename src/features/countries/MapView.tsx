import { useState } from "react";
import type { ComponentProps } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { FullViewDialog } from "../../shared/FullViewDialog";
import type { ContinentFilter } from "../game/gameSettings";
import { getContinentMap } from "./continentMaps";
import type { GeoPoint } from "./countries";
import type { MapViewport } from "./mapViewport";
import { WorldMap } from "./WorldMap";

type MapViewProps = Omit<ComponentProps<typeof WorldMap>, "onExpand" | "homeViewport" | "projection"> & {
  /** The map starts on this continent, and its reset button goes back to it. */
  continent?: ContinentFilter;
};

/** A world map that can also be opened as large as the screen allows, zoomable there even when it isn't here. */
export const MapView = ({ continent = "all", ...props }: MapViewProps): React.JSX.Element => {
  const { messages } = useLanguage();
  const { projection, viewport: homeViewport } = getContinentMap(continent);
  const [isExpanded, setIsExpanded] = useState(false);
  // The small and the large map show the same part of the world, so zooming in one carries over to the other.
  const [ownViewport, setOwnViewport] = useState<MapViewport>(homeViewport);
  const { onSelectPoint, viewport = ownViewport, onViewportChange = setOwnViewport } = props;

  // Picking a point in the large map closes it, so the next question or the toast comes into view.
  const handleSelectPointInDialog = onSelectPoint
    ? (point: GeoPoint): void => {
        setIsExpanded(false);
        onSelectPoint(point);
      }
    : undefined;

  return (
    <>
      <WorldMap
        {...props}
        projection={projection}
        homeViewport={homeViewport}
        viewport={viewport}
        onViewportChange={onViewportChange}
        onExpand={() => setIsExpanded(true)}
      />
      <FullViewDialog
        isOpen={isExpanded}
        onOpenChange={setIsExpanded}
        title={props.label}
        closeLabel={messages.game.close}
      >
        <div className="w-[min(94vw,1400px)]">
          <WorldMap
            {...props}
            projection={projection}
            homeViewport={homeViewport}
            viewport={viewport}
            onViewportChange={onViewportChange}
            isZoomable
            onSelectPoint={handleSelectPointInDialog}
          />
        </div>
      </FullViewDialog>
    </>
  );
};
