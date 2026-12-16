import { type Dispatch, type SetStateAction } from 'react';
import { type Practice } from './lfp';
import './lfp.css';
export declare function LfpPractice({ practice, update, }: {
    practice: Practice;
    update: Dispatch<SetStateAction<Practice>>;
}): import("react").JSX.Element;
