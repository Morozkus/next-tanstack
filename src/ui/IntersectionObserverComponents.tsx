"use client";

import { useRef, useEffect, FC } from "react";

export const EntryWindowPageComponents: FC<{ onEntryWindow?: () => void }> = ({
  onEntryWindow,
}) => {
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onEntryWindow?.();
        }
      },
      { threshold: 0.1 },
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [onEntryWindow]);

  return (
    <div
      ref={loaderRef}
      style={{
        position: "absolute",
        bottom: 0,
        width: 10,
        height: 10,
        backgroundColor: "transparent",
        zIndex: -1,
      }}
    />
  );
};
