import React, { useEffect, useRef } from "react";

const CherryBlossomsEffect: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const MAX_FLOWERS = 200; // Define a constant for the maximum number of flowers/petals

  useEffect(() => {
    const currentContainer = containerRef.current;
    if (!currentContainer) return;

    const animateFlower = (flower: HTMLDivElement) => {
      // Reset position and animation properties
      flower.style.left = `${Math.random() * 40}vw`;
      flower.style.top = `${Math.random() * -100}vh`; // Start at random vertical positions above the viewport
      flower.style.animationDuration = `${Math.random() * 7 + 8}s`; // 8-15 seconds
      flower.style.animationDelay = `${Math.random() * 0.1}s`; // 0-0.1 seconds delay for instant start
      flower.style.setProperty(
        "--random-rotation",
        `${Math.random() * 720 + 360}`
      ); // Set CSS variable for dynamic rotation

      // Clear existing petal details
      flower.innerHTML = "";

      // Decide whether to create a flower or a single petal
      const isFlower = Math.random() > 0.7; // 30% chance for a flower, 70% for a single petal
      const numberOfPetals = isFlower ? 5 : 1; // Always 5 for flower, 1 for petal

      for (let i = 0; i < numberOfPetals; i++) {
        const petalDetail = document.createElement("div");
        petalDetail.className = "cherry-petal-detail";
        if (isFlower) {
          petalDetail.style.transform = `rotate(${
            i * (360 / numberOfPetals)
          }deg) translate(4px)`; // Position petals in a circle for flowers
        }
        flower.appendChild(petalDetail);
      }

      // Restart animation
      flower.style.animationName = "none"; // Temporarily remove animation name
      void flower.offsetWidth; // Trigger reflow
      flower.style.animationName = "fall"; // Reapply animation name
    };

    // Initial creation of MAX_FLOWERS elements
    for (let i = 0; i < MAX_FLOWERS; i++) {
      const flower = document.createElement("div");
      flower.className = "cherry-flower";
      currentContainer.appendChild(flower);

      // When animation ends, recycle the flower
      flower.addEventListener("animationend", () => animateFlower(flower));

      // Initial animation for each flower
      animateFlower(flower);
    }

    return () => {
      // No interval to clear, but still clean up on unmount
      if (currentContainer) {
        currentContainer.innerHTML = "";
      }
    };
  }, []);

  return <div ref={containerRef} className="cherry-blossoms-container"></div>;
};

export default CherryBlossomsEffect;
