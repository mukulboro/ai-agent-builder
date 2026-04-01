import { useRef, useState, useCallback } from "react";
import type { DragItem, DragOverZone } from "../types";

export function useDragDrop() {
  const dragItemRef = useRef<DragItem | null>(null);
  const [dragOver, setDragOver] = useState<DragOverZone>(null);

  const handleDragStart = useCallback((item: DragItem) => {
    dragItemRef.current = item;
  }, []);

  const handleDragOverSkills = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver("skills");
  }, []);

  const handleDragOverLayers = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver("layers");
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOver(null);
  }, []);

  const handleDropSkills = useCallback(() => {
    const item = dragItemRef.current;
    dragItemRef.current = null;
    setDragOver(null);
    return item?.kind === "skill" ? item.id : null;
  }, []);

  const handleDropLayers = useCallback(() => {
    const item = dragItemRef.current;
    dragItemRef.current = null;
    setDragOver(null);
    return item?.kind === "layer" ? item.id : null;
  }, []);

  return {
    dragOver,
    handleDragStart,
    handleDragOverSkills,
    handleDragOverLayers,
    handleDragLeave,
    handleDropSkills,
    handleDropLayers,
  };
}
