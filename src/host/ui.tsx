import { createContext, forwardRef, useContext, useId, useRef, useState, type ComponentType, type ReactNode, type ButtonHTMLAttributes, type InputHTMLAttributes, type TextareaHTMLAttributes, type RefAttributes } from 'react';

export interface OscarSelectProps {
  value: string;
  options: readonly { value: string; label: string; disabled?: boolean }[];
  onChange: (value: string) => void;
  controlClassName?: string;
  'aria-label'?: string;
}
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success'; size?: 'sm' | 'md' | 'lg' };
export interface OscarUi {
  Button: ComponentType<ButtonProps>;
  Input: ComponentType<Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & RefAttributes<HTMLInputElement>>;
  Textarea: ComponentType<TextareaHTMLAttributes<HTMLTextAreaElement>>;
  Select: ComponentType<OscarSelectProps>;
}

// Standalone shared controls. Embedders supply their own design-system controls.
const Button = ({ variant: _variant, size: _size, className = '', type = 'button', ...props }: ButtonProps) => <button type={type} className={`oscar-control ${className}`} {...props} />;
const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>((props, ref) => <input {...props} ref={ref} className={`oscar-control ${props.className ?? ''}`} />);
const Textarea = (props: TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea {...props} className={`oscar-control ${props.className ?? ''}`} />;
function Select(props: OscarSelectProps) {
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(0);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const choose = (index: number) => {
    const option = props.options[index];
    if (option && !option.disabled) { props.onChange(option.value); setOpen(false); }
  };
  return <div className="oscar-select" ref={root} onBlur={event => { if (!root.current?.contains(event.relatedTarget)) setOpen(false); }}>
    <Button aria-label={props['aria-label']} aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? id : undefined}
      className={props.controlClassName} onClick={() => setOpen(!open)} onKeyDown={event => {
        if (event.key === 'Escape') setOpen(false);
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setOpen(true); setFocused(index => (index + (event.key === 'ArrowDown' ? 1 : -1) + props.options.length) % props.options.length); }
        if (open && event.key === 'Enter') { event.preventDefault(); choose(focused); }
      }}>{props.options.find(option => option.value === props.value)?.label} ▾</Button>
    {open && <div id={id} role="listbox" aria-label={props['aria-label']} className="oscar-select-menu">{props.options.map((option, index) =>
      <Button key={option.value} role="option" aria-selected={props.value === option.value} disabled={option.disabled}
        onClick={() => choose(index)}>{option.label}</Button>)}</div>}
  </div>;
}
const defaults: OscarUi = { Button, Input, Textarea, Select };
const context = createContext(defaults);
export function OscarUiProvider({ value, children }: { value?: OscarUi; children: ReactNode }) { return <context.Provider value={value ?? defaults}>{children}</context.Provider>; }
export const useOscarUi = () => useContext(context);
