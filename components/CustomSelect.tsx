import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown24Regular, Checkmark24Filled } from '@fluentui/react-icons';
import { Icon } from '@/components/primitives/Icon';

export interface SelectOption {
  value: string;
  label: string;
  sublabel?: string;
  icon?: React.ReactNode;
}

interface CustomSelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  className?: string;
  compact?: boolean;
  placement?: 'auto' | 'top' | 'bottom';
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  options,
  value,
  onChange,
  label,
  placeholder = 'Select option...',
  className = '',
  compact = false,
  placement = 'auto',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState<'top' | 'bottom'>('bottom');
  const containerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Dynamically calculate whether to open upwards or downwards based on available space
  const updatePosition = () => {
    if (placement === 'top' || placement === 'bottom') {
      setDropdownPosition(placement);
      return;
    }
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;

      // Check closest scrollable parent (if inside modal or drawer)
      const scrollParent = containerRef.current.closest('.overflow-y-auto, .overflow-auto');
      let parentSpaceBelow = spaceBelow;
      let parentSpaceAbove = spaceAbove;
      if (scrollParent) {
        const parentRect = scrollParent.getBoundingClientRect();
        parentSpaceBelow = parentRect.bottom - rect.bottom;
        parentSpaceAbove = rect.top - parentRect.top;
      }

      const effectiveSpaceBelow = Math.min(spaceBelow, parentSpaceBelow);
      const effectiveSpaceAbove = Math.min(spaceAbove, parentSpaceAbove);
      const estimatedMenuHeight = Math.min(options.length * 44 + 16, 240);

      if (effectiveSpaceBelow < estimatedMenuHeight && effectiveSpaceAbove > effectiveSpaceBelow) {
        setDropdownPosition('top');
      } else {
        setDropdownPosition('bottom');
      }
    }
  };

  useEffect(() => {
    if (isOpen) {
      updatePosition();
      window.addEventListener('resize', updatePosition);
      window.addEventListener('scroll', updatePosition, true);
      return () => {
        window.removeEventListener('resize', updatePosition);
        window.removeEventListener('scroll', updatePosition, true);
      };
    }
  }, [isOpen, placement, options.length]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node) && (!menuRef.current || !menuRef.current.contains(event.target as Node))) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isFloatingActive = Boolean(label) && (isOpen || (selectedOption !== undefined && selectedOption.value !== ''));

  return (
    <div ref={containerRef} className={`relative w-full ${isOpen ? 'z-50' : 'z-10'} ${className}`}>
      {/* Custom Trigger Button */}
      <button
        type="button"
        aria-label={label ? `${label}: ${selectedOption ? selectedOption.label : placeholder}` : placeholder}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={() => {
          if (!isOpen) {
            updatePosition();
          }
          setIsOpen(!isOpen);
        }}
        className={`w-full ${
          label
            ? 'h-[52px] px-4 rounded-2xl flex items-center justify-between gap-2.5'
            : compact
            ? 'h-8 px-2.5 rounded-xl text-xs font-mono font-bold flex items-center justify-between gap-1.5'
            : 'h-10 px-4 rounded-2xl text-xs font-medium flex items-center justify-between gap-1.5'
        } bg-[var(--bg-secondary)] border ${
          isOpen
            ? 'border-[var(--color-accent-primary)] ring-2 ring-[#1A8EFF]/20'
            : 'border-[var(--border-subtle)] hover:border-black/20 dark:hover:border-white/20'
        } text-[var(--text-primary)] transition-all duration-150 ease-out cursor-pointer text-left`}
      >
        <div className="relative min-w-0 flex-1 h-full flex flex-col justify-center">
          {label ? (
            <>
              <span
                className={`absolute left-0 pointer-events-none select-none transition-all duration-150 ease-out truncate max-w-full ${
                  isFloatingActive
                    ? 'top-2 text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)]'
                    : 'top-1/2 -translate-y-1/2 text-xs font-medium text-[var(--text-muted)]'
                }`}
              >
                {label}
              </span>
              <span
                className={`truncate block text-xs font-bold text-[var(--text-primary)] transition-all duration-150 ease-out ${
                  isFloatingActive ? 'pt-3.5 opacity-100' : 'opacity-0'
                }`}
              >
                {selectedOption ? selectedOption.label : placeholder}
              </span>
            </>
          ) : (
            <span className="truncate block">
              {selectedOption ? selectedOption.label : placeholder}
            </span>
          )}
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.15 }}
          className="flex-shrink-0"
        >
          <Icon regular={ChevronDown24Regular} size={compact ? 'sm' : 'md'} tone="secondary" />
        </motion.span>
      </button>

      {/* Custom Dropdown Menu Popover (Portaled to escape overflow clipping) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isOpen && containerRef.current && (() => {
              const rect = containerRef.current!.getBoundingClientRect();
              const isTop = dropdownPosition === 'top';
              return (
                <motion.div
                  ref={menuRef}
                  initial={{ opacity: 0, y: isTop ? 6 : -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: isTop ? 6 : -6, scale: 0.98 }}
                  transition={{ duration: 0.1, ease: 'easeOut' }}
                  style={{
                    position: 'fixed',
                    left: rect.left,
                    width: rect.width,
                    ...(isTop
                      ? { bottom: window.innerHeight - rect.top + 6 }
                      : { top: rect.bottom + 6 }),
                  }}
                  className="z-[9999] p-1.5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] shadow-2xl backdrop-blur-md max-h-60 overflow-y-auto space-y-0.5"
                >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-full px-3 py-2 rounded-xl text-left text-xs font-medium flex items-center justify-between gap-2 transition-colors ${
                    isSelected
                      ? 'bg-black/5 dark:bg-white/5 text-[var(--text-primary)] font-extrabold'
                      : 'text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    {opt.icon && <span className="flex-shrink-0">{opt.icon}</span>}
                    <div className="truncate">
                      <span>{opt.label}</span>
                      {opt.sublabel && (
                        <span className="block text-[10px] text-[var(--text-muted)] font-normal truncate">
                          {opt.sublabel}
                        </span>
                      )}
                    </div>
                  </div>
                  {isSelected && (
                    <Icon filled={Checkmark24Filled} size="sm" tone="primary" />
                  )}
                </button>
              );
            })}
                </motion.div>
              );
            })()}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
