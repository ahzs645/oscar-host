import { type ComponentType, type ReactNode, type ButtonHTMLAttributes, type InputHTMLAttributes, type TextareaHTMLAttributes, type RefAttributes } from 'react';
export interface OscarSelectProps {
    value: string;
    options: readonly {
        value: string;
        label: string;
        disabled?: boolean;
    }[];
    onChange: (value: string) => void;
    controlClassName?: string;
    'aria-label'?: string;
}
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
    size?: 'sm' | 'md' | 'lg';
};
export interface OscarUi {
    Button: ComponentType<ButtonProps>;
    Input: ComponentType<Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & RefAttributes<HTMLInputElement>>;
    Textarea: ComponentType<TextareaHTMLAttributes<HTMLTextAreaElement>>;
    Select: ComponentType<OscarSelectProps>;
}
export declare function OscarUiProvider({ value, children }: {
    value?: OscarUi;
    children: ReactNode;
}): import("react").JSX.Element;
export declare const useOscarUi: () => OscarUi;
export {};
