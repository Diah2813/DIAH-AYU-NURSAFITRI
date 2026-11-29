import React, { useRef, useState } from 'react';
import { GripVertical, CheckCircle2, RotateCcw } from 'lucide-react';

export interface DragSourceItem {
  id: string;
  label: string;
  hint?: string;
}

export interface DropTargetSlot {
  id: string;
  title: string;
  subtitle?: string;
  acceptsItemId: string;
}

interface DragDropBoardProps {
  items: DragSourceItem[];
  slots: DropTargetSlot[];
  assignments: Record<string, string | null>; // slotId -> itemId
  onAssign: (slotId: string, itemId: string) => void;
  onResetSlot?: (slotId: string) => void;
  lockedCorrectSlots?: Record<string, boolean>;
  layout?: 'two-column' | 'vertical-stack';
  sourceHeading?: string;
  targetHeading?: string;
}

export const DragDropBoard: React.FC<DragDropBoardProps> = ({
  items,
  slots,
  assignments,
  onAssign,
  onResetSlot,
  lockedCorrectSlots = {},
  layout = 'two-column',
  sourceHeading = 'Pilihan Kartu (Seret atau Ketuk)',
  targetHeading = 'Area Tujuan',
}) => {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [draggingItem, setDraggingItem] = useState<DragSourceItem | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [hoveredSlotId, setHoveredSlotId] = useState<string | null>(null);

  const slotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const dragStartPos = useRef<{ x: number; y: number } | null>(null);
  const isActuallyDragging = useRef(false);

  const assignedItemIds = new Set(Object.values(assignments).filter(Boolean) as string[]);

  const findSlotUnderPointer = (clientX: number, clientY: number): string | null => {
    for (const slot of slots) {
      const el = slotRefs.current[slot.id];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        return slot.id;
      }
    }
    return null;
  };

  const handlePointerDown = (e: React.PointerEvent, item: DragSourceItem) => {
    if (assignedItemIds.has(item.id)) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    isActuallyDragging.current = false;
    setDraggingItem(item);
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingItem || !dragStartPos.current) return;
    const dx = Math.abs(e.clientX - dragStartPos.current.x);
    const dy = Math.abs(e.clientY - dragStartPos.current.y);
    if (dx > 5 || dy > 5) {
      isActuallyDragging.current = true;
    }
    setDragPos({ x: e.clientX, y: e.clientY });
    if (isActuallyDragging.current) {
      setHoveredSlotId(findSlotUnderPointer(e.clientX, e.clientY));
    }
  };

  const handlePointerUp = (e: React.PointerEvent, item: DragSourceItem) => {
    if (!draggingItem) return;
    if (isActuallyDragging.current) {
      const targetSlotId = findSlotUnderPointer(e.clientX, e.clientY);
      if (targetSlotId && !lockedCorrectSlots[targetSlotId]) {
        onAssign(targetSlotId, item.id);
        setSelectedItemId(null);
      }
    } else {
      // Tap-to-select fallback for accessibility and touchscreens
      setSelectedItemId((prev) => (prev === item.id ? null : item.id));
    }
    setDraggingItem(null);
    setDragPos(null);
    setHoveredSlotId(null);
    dragStartPos.current = null;
    isActuallyDragging.current = false;
  };

  const handleSlotTap = (slotId: string) => {
    if (lockedCorrectSlots[slotId]) return;
    if (selectedItemId) {
      onAssign(slotId, selectedItemId);
      setSelectedItemId(null);
    } else if (assignments[slotId] && onResetSlot) {
      onResetSlot(slotId);
    }
  };

  const gridClass =
    layout === 'two-column'
      ? 'grid grid-cols-1 gap-5 lg:grid-cols-12'
      : 'flex flex-col gap-5';

  return (
    <div className="relative select-none">
      <div className={gridClass}>
        {/* Source Items */}
        <div className={layout === 'two-column' ? 'lg:col-span-5' : ''}>
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-[#14532D]">{sourceHeading}</h4>
            {selectedItemId && (
              <span className="text-xs font-medium text-orange-700">
                Ketuk area tujuan untuk meletakkan
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {items.map((item) => {
              const isPlaced = assignedItemIds.has(item.id);
              const isSelected = selectedItemId === item.id;
              const isBeingDragged = draggingItem?.id === item.id && isActuallyDragging.current;

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isPlaced}
                  onPointerDown={(e) => handlePointerDown(e, item)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={(e) => handlePointerUp(e, item)}
                  style={{ touchAction: 'none' }}
                  className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                    isPlaced
                      ? 'cursor-default border-emerald-900/10 bg-emerald-50/40 text-emerald-900/40 line-through'
                      : isSelected
                        ? 'cursor-pointer border-orange-500 bg-orange-50 text-[#11241A] shadow-sm ring-2 ring-orange-400/40'
                        : isBeingDragged
                          ? 'opacity-40 border-sky-400 bg-sky-50'
                          : 'cursor-grab border-emerald-900/15 bg-white text-[#11241A] hover:border-sky-500 hover:bg-sky-50/50 active:cursor-grabbing'
                  }`}
                >
                  <GripVertical className="h-4 w-4 shrink-0 text-emerald-800/45" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold">{item.label}</div>
                    {item.hint && !isPlaced && (
                      <div className="text-xs text-emerald-900/65">{item.hint}</div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Target Slots */}
        <div className={layout === 'two-column' ? 'lg:col-span-7' : ''}>
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-[#14532D]">{targetHeading}</h4>
            <span className="text-xs text-emerald-900/65">
              Seret kartu ke kotak atau ketuk kartu lalu ketuk kotak
            </span>
          </div>
          <div className="space-y-2.5">
            {slots.map((slot) => {
              const placedId = assignments[slot.id];
              const placedItem = items.find((i) => i.id === placedId);
              const isLockedCorrect = Boolean(lockedCorrectSlots[slot.id]);
              const isHovered = hoveredSlotId === slot.id;

              return (
                <div
                  key={slot.id}
                  ref={(el) => {
                    slotRefs.current[slot.id] = el;
                  }}
                  onClick={() => handleSlotTap(slot.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSlotTap(slot.id);
                    }
                  }}
                  className={`flex min-h-[60px] flex-col justify-between gap-2 rounded-xl border p-3 transition-all duration-150 sm:flex-row sm:items-center ${
                    isLockedCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                      : isHovered
                        ? 'border-orange-500 bg-orange-50/80 ring-2 ring-orange-400/50'
                        : selectedItemId
                          ? 'cursor-pointer border-dashed border-orange-400 bg-orange-50/30 hover:bg-orange-50/60'
                          : placedItem
                            ? 'cursor-pointer border-sky-400 bg-sky-50/60'
                            : 'border-dashed border-emerald-900/25 bg-white/80'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#11241A]">{slot.title}</div>
                    {slot.subtitle && (
                      <div className="text-xs text-emerald-900/70">{slot.subtitle}</div>
                    )}
                  </div>

                  <div className="shrink-0">
                    {placedItem ? (
                      <div className="flex items-center gap-2 rounded-lg border border-emerald-900/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#14532D]">
                        {isLockedCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        <span>{placedItem.label}</span>
                        {!isLockedCorrect && onResetSlot && (
                          <RotateCcw className="h-3.5 w-3.5 text-emerald-700/60" />
                        )}
                      </div>
                    ) : (
                      <span className="inline-block rounded-lg border border-dashed border-emerald-900/20 px-3 py-1.5 text-xs font-medium text-emerald-900/55">
                        Letakkan di sini
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating drag ghost */}
      {draggingItem && dragPos && isActuallyDragging.current && (
        <div
          style={{
            position: 'fixed',
            left: dragPos.x,
            top: dragPos.y,
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: 60,
          }}
          className="rounded-xl border border-orange-500 bg-white px-4 py-2.5 text-sm font-bold text-[#14532D] shadow-lg"
        >
          {draggingItem.label}
        </div>
      )}
    </div>
  );
};
