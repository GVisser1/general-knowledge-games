import { useState } from "react";
import type { ComponentProps } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { FullViewDialog } from "../../shared/FullViewDialog";
import type { GeoPoint } from "./countries";
import type { MapViewport } from "./mapViewport";
import { FULL_VIEWPORT } from "./mapViewport";
import { WorldMap } from "./WorldMap";

type MapViewProps = Omit<ComponentProps<typeof WorldMap>, "onExpand">;

/** A world map that can also be opened as large as the screen allows, zoomable there even when it isn't here. */
export const MapView = (props: MapViewProps): React.JSX.Element => {
  const { messages } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  // The small and the large map show the same part of the world, so zooming in one carries over to the other.
  const [ownViewport, setOwnViewport] = useState<MapViewport>(FULL_VIEWPORT);
  const { onSelectPoint, viewport = ownViewport, onViewportChange = setOwnViewport } = props;

  // Picking a point in the large map closes it, so the round's result underneath comes into view.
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
