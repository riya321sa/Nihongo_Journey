import React, { useState, useEffect, useRef } from "react";
import JapanMap from "@react-map/japan";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface Prefecture {
  name: string;
  image: string;
}

interface InteractiveJapanMapProps {
  onPrefectureClick?: (prefectureName: string) => void;
  prefectures: Prefecture[];
}

const InteractiveJapanMap: React.FC<InteractiveJapanMapProps> = ({
  onPrefectureClick,
  prefectures,
}) => {
  const [hoveredPrefecture, setHoveredPrefecture] = useState<Prefecture | null>(
    null
  );
  const [popoverPosition, setPopoverPosition] = useState({ top: 0, left: 0 });
  const mapRef = useRef<HTMLDivElement>(null);

  const handleSelect = (prefectureName: string) => {
    if (onPrefectureClick) {
      onPrefectureClick(prefectureName);
    }
  };

  useEffect(() => {
    const mapElement = mapRef.current;
    if (!mapElement) return;

    const paths = mapElement.querySelectorAll("path");

    const handleMouseEnter = (event: MouseEvent) => {
      const target = event.target as SVGPathElement;
      const prefectureName = target.getAttribute("data-name");
      if (prefectureName) {
        const prefecture = prefectures.find((p) => p.name === prefectureName);
        setHoveredPrefecture(prefecture || null);
        setPopoverPosition({ top: event.clientY, left: event.clientX });
      }
    };

    const handleMouseLeave = () => {
      setHoveredPrefecture(null);
    };

    paths.forEach((path) => {
      path.addEventListener("mouseenter", handleMouseEnter as EventListener);
      path.addEventListener("mouseleave", handleMouseLeave as EventListener);
    });

    return () => {
      paths.forEach((path) => {
        path.removeEventListener(
          "mouseenter",
          handleMouseEnter as EventListener
        );
        path.removeEventListener(
          "mouseleave",
          handleMouseLeave as EventListener
        );
      });
    };
  }, [prefectures]);

  return (
    <div
      className="w-full h-full flex items-center justify-center bg-blue-200 relative" // Added relative to parent for absolute positioning
      ref={mapRef}
    >
      <div className="absolute top-4 left-4 pointer-events-none">
<p className="text-gray-800 text-xs p-px sm:p-0.5 bg-white/30 backdrop-blur-md rounded-lg border border-white/20 shadow-lg"> Hover over the prefectures to know more </p>
      </div>
      <Popover open={!!hoveredPrefecture}>
        <PopoverTrigger asChild>
          <div className="relative w-full h-full max-w-full sm:max-w-[70%] md:max-w-md lg:max-w-lg xl:max-w-xl h-auto mx-auto sm:ml-0 sm:mr-auto lg:ml-auto lg:mr-18 japan-map-responsive">
            <JapanMap
              type="select-single"
              hoverColor="#FF6B6B"
              mapColor="#D1D5DB"
              strokeColor="#1F2D3D"
              onSelect={handleSelect}
              hints={!hoveredPrefecture}
            />
          </div>
        </PopoverTrigger>
        <PopoverContent
          className="w-48"
          style={{
            position: "fixed",
            top: popoverPosition.top + 10,
            left: popoverPosition.left + 10,
          }}
        >
          {hoveredPrefecture && (
            <div className="flex flex-col items-center">
              <img
                src={hoveredPrefecture.image}
                alt={hoveredPrefecture.name}
                className="w-full h-24 object-cover rounded-md mb-2"
              />
              <span className="font-semibold">{hoveredPrefecture.name}</span>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default InteractiveJapanMap;
