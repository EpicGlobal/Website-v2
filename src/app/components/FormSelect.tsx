'use client';

/**
 * A form dropdown that looks like the site's other dropdowns (the Knowledge Base filters, ThemedSelect): the open list
 * is drawn with the site's card, text and pop colors instead of the browser's own grey list.
 *
 * It still works like a form field: a hidden input carries the chosen value under `name` (so FormData and form.reset()
 * see it), and `required` uses the browser's own "please choose" check before submit.
 *
 * Accessibility (WAI-ARIA "select-only combobox"): Enter/Space/Arrow keys open it; Up/Down/Home/End move; Enter or
 * Space picks; Escape or Tab closes; typing a letter jumps to the next option starting with it.
 */
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { PANEL } from '@/app/components/reading/ThemedSelect';
import { BODY, HEAD } from '@/app/components/story/tokens';

export type FormSelectOption = { value: string; label: string };

type Props = {
  label: string;
  name: string;
  options: readonly FormSelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  buttonClassName: string;
  labelClassName?: string;
};

export function FormSelect({ label, name, options, value, onChange, placeholder, required, buttonClassName, labelClassName = '' }: Props) {
  const [open, setOpen] = useState(false);
  const selectedIndex = options.findIndex((o) => o.value === value);
  const [active, setActive] = useState(Math.max(0, selectedIndex));
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const uid = useId();
  const labelId = `${uid}-label`;
  const buttonId = `${uid}-button`;
  const listId = `${uid}-list`;
  const optionId = (i: number) => `${uid}-opt-${i}`;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.querySelector<HTMLElement>(`#${CSS.escape(optionId(active))}`)?.scrollIntoView({ block: 'nearest' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active]);

  // A choice clears the "Please choose one." message.
  useEffect(() => {
    if (value) inputRef.current?.setCustomValidity('');
  }, [value]);

  const openList = () => {
    setActive(Math.max(0, selectedIndex));
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); setActive((i) => Math.min(last, i + 1)); break;
      case 'ArrowUp': e.preventDefault(); setActive((i) => Math.max(0, i - 1)); break;
      case 'Home': e.preventDefault(); setActive(0); break;
      case 'End': e.preventDefault(); setActive(last); break;
      case 'Enter':
      case ' ': e.preventDefault(); pick(active); break;
      case 'Escape': e.preventDefault(); setOpen(false); break;
      case 'Tab': setOpen(false); break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const k = e.key.toLowerCase();
          const order = [...options.keys()].slice(active + 1).concat([...options.keys()].slice(0, active + 1));
          const hit = order.find((i) => options[i].label.toLowerCase().startsWith(k));
          if (hit !== undefined) setActive(hit);
        }
    }
  };

  const chosen = selectedIndex >= 0 ? options[selectedIndex].label : '';

  return (
    <div ref={rootRef} className="relative">
      <span id={labelId} className={labelClassName}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </span>
      <button
        ref={buttonRef}
        id={buttonId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${buttonId}`}
        aria-required={required || undefined}
        aria-activedescendant={open ? optionId(active) : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={`${buttonClassName} flex items-center justify-between gap-3 text-left`}
      >
        <span className={`truncate ${chosen ? '' : 'opacity-70'}`}>{chosen || placeholder}</span>
        <ChevronDown aria-hidden="true" className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {/* Carries the value for the form and runs the browser's required check; the button above is what people use. */}
      <input
        ref={inputRef}
        tabIndex={-1}
        aria-hidden="true"
        name={name}
        value={value}
        required={required}
        onChange={() => undefined}
        onInvalid={(e) => {
          e.currentTarget.setCustomValidity(value ? '' : 'Please choose one.');
          buttonRef.current?.focus();
        }}
        className="pointer-events-none absolute bottom-0 left-4 h-px w-px opacity-0"
      />
      <ul ref={listRef} id={listId} role="listbox" aria-labelledby={labelId} tabIndex={-1} hidden={!open} className={PANEL}>
        {options.map((option, i) => {
          const selected = option.value === value;
          return (
            <li
              key={option.value}
              id={optionId(i)}
              role="option"
              aria-selected={selected}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                i === active ? `bg-[var(--pop)]/15 ${HEAD}` : BODY
              } ${selected ? 'font-semibold' : ''}`}
            >
              <span>{option.label}</span>
              {selected ? <Check aria-hidden="true" className="w-4 h-4 flex-shrink-0 text-[var(--pop)] orange:text-orange-800" /> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
