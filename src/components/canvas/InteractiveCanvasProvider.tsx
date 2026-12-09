import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion";

interface CanvasContextType {
  isInspectMode: boolean;
  setIsInspectMode: (val: boolean) => void;
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  deletedIds: string[];
  deleteElement: (id: string, coords?: { x: number; y: number }) => void;
  restoreAll: () => void;
  resetAll: () => void;
  resetVersion: number;
  hasModifications: boolean;
  notifyChange: () => void;
}

const CanvasContext = createContext<CanvasContextType>({
  isInspectMode: false,
  setIsInspectMode: () => {},
  selectedId: null,
  setSelectedId: () => {},
  deletedIds: [],
  deleteElement: () => {},
  restoreAll: () => {},
  resetAll: () => {},
  resetVersion: 0,
  hasModifications: false,
  notifyChange: () => {},
});

export const useCanvasInteract = () => useContext(CanvasContext);

interface PoofParticle {
  id: number;
  x: number;
  y: number;
}

export const InteractiveCanvasProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isInspectMode, setIsInspectMode] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [deletedIds, setDeletedIds] = useState<string[]>([]);
  const [poofs, setPoofs] = useState<PoofParticle[]>([]);
  const [resetVersion, setResetVersion] = useState<number>(0);
  const [hasModifications, setHasModifications] = useState<boolean>(false);

  const autoResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleAutoReset = () => {
    setHasModifications(true);
    if (autoResetTimerRef.current) {
      clearTimeout(autoResetTimerRef.current);
    }
    autoResetTimerRef.current = setTimeout(() => {
      resetAll();
    }, 10000);
  };

  const notifyChange = () => {
    scheduleAutoReset();
  };

  const deleteElement = (id: string, coords?: { x: number; y: number }) => {
    if (!deletedIds.includes(id)) {
      setDeletedIds((prev) => [...prev, id]);
    }
    if (selectedId === id) setSelectedId(null);
    scheduleAutoReset();

    if (coords) {
      const newPoof = { id: Date.now(), x: coords.x, y: coords.y };
      setPoofs((prev) => [...prev, newPoof]);
      setTimeout(() => {
        setPoofs((prev) => prev.filter((p) => p.id !== newPoof.id));
      }, 1000);
    }
  };

  const restoreAll = () => {
    setDeletedIds([]);
    setSelectedId(null);
    scheduleAutoReset();
  };

  const resetAll = () => {
    if (autoResetTimerRef.current) {
      clearTimeout(autoResetTimerRef.current);
      autoResetTimerRef.current = null;
    }
    setDeletedIds([]);
    setSelectedId(null);
    setHasModifications(false);
    setResetVersion((v) => v + 1);
  };

  useEffect(() => {
    return () => {
      if (autoResetTimerRef.current) {
        clearTimeout(autoResetTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === "Delete" || e.key === "Backspace") && selectedId) {
        const target = document.querySelector(`[data-canvas-id="${selectedId}"]`);
        if (target) {
          const rect = target.getBoundingClientRect();
          deleteElement(selectedId, {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2 + window.scrollY,
          });
        } else {
          deleteElement(selectedId);
        }
      }
      if ((e.metaKey || e.ctrlKey) && (e.key === "z" || e.key === "Z")) {
        resetAll();
      }
      if (e.key === "Escape") {
        setSelectedId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedId]);

  return (
    <CanvasContext.Provider
      value={{
        isInspectMode,
        setIsInspectMode,
        selectedId,
        setSelectedId,
        deletedIds,
        deleteElement,
        restoreAll,
        resetAll,
        resetVersion,
        hasModifications,
        notifyChange,
      }}
    >
      {children}

      <AnimatePresence>
        {poofs.map((poof) => (
          <div
            key={poof.id}
            style={{ left: poof.x, top: poof.y }}
            className="fixed pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              initial={{ scale: 0, rotate: -20, opacity: 1 }}
              animate={{ scale: 1.4, rotate: 10, opacity: 0, y: -40 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="font-black font-sans text-xl text-[#2563EB] tracking-widest uppercase drop-shadow-md select-none"
            >
              POOF! 💨
            </motion.div>

            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => {
              const rad = (angle * Math.PI) / 180;
              const dist = 55;
              const tx = Math.cos(rad) * dist;
              const ty = Math.sin(rad) * dist;

              return (
                <motion.div
                  key={idx}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{ x: tx, y: ty, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="absolute top-0 left-0 w-3 h-3 rounded-full bg-blue-400/80 shadow-xs"
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </CanvasContext.Provider>
  );
};

interface CanvasElementProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  allowDrag?: boolean;
  allowDelete?: boolean;
}

export const CanvasElement: React.FC<CanvasElementProps> = ({
  id,
  children,
  className = "",
  allowDrag = true,
}) => {
  const {
    deletedIds,
    resetVersion,
    notifyChange,
  } = useCanvasInteract();

  const isDeleted = deletedIds.includes(id);

  // Check if touch device - disable drag on mobile to allow smooth scroll
  const [isTouch, setIsTouch] = useState<boolean>(false);
  useEffect(() => {
    setIsTouch(
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0
    );
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    if (resetVersion > 0) {
      animate(x, 0, { type: "spring", stiffness: 220, damping: 24 });
      animate(y, 0, { type: "spring", stiffness: 220, damping: 24 });
    }
  }, [resetVersion, x, y]);

  if (isDeleted) return null;

  const isSticky = id.toLowerCase().includes("sticky") || id.toLowerCase().includes("note");
  const canDrag = isTouch ? (allowDrag && isSticky) : allowDrag;

  return (
    <motion.div
      data-canvas-id={id}
      style={{ x, y, touchAction: canDrag ? "none" : "auto" }}
      drag={canDrag}
      dragElastic={0.25}
      whileDrag={{ scale: 1.04, zIndex: 90 }}
      onDragStart={() => notifyChange()}
      onDragEnd={() => {
        notifyChange();
        window.dispatchEvent(new CustomEvent("canvas_element_dragged", { detail: { id } }));
      }}
      className={`${canDrag ? "cursor-grab active:cursor-grabbing " : ""}${className.includes("absolute") || className.includes("fixed") ? "" : "relative "}${className}`.trim()}
    >
      {children}
    </motion.div>
  );
};
