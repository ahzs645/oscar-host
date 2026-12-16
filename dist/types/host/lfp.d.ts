export declare const clinicDay: {
    clinic: number;
    phone: number;
    results: number;
    review: number;
    report: boolean;
    supplies: boolean;
    locum: boolean;
};
export type Day = typeof clinicDay;
export declare const timeChart: {
    name: string;
    chart: string;
    phn: string;
    dob: string;
};
export declare const serviceDate = "2026-09-15";
export declare function clock(min: number): string;
export declare function bills(day: Day): {
    provider: {
        name: string;
        msp: string;
        payee: string;
    };
    time: {
        activity: "Direct care" | "Indirect care" | "Clinical administration";
        minutes: number;
        units: number;
        from: string;
        to: string;
        patient: {
            name: string;
            chart: string;
            phn: string;
            dob: string;
        };
        fee: "98010" | "98040" | "98011" | "98041" | "98012" | "98042";
        dx: string;
        rate: number;
        host: string;
        isTime: boolean;
    }[];
    interactions: {
        activity: "Phone" | "In clinic";
        minutes: number;
        units: number;
        from: string;
        to: string;
        patient: {
            name: string;
            chart: string;
            phn: string;
            dob: string;
        };
        fee: "98031" | "98061" | "98032" | "98062";
        dx: "401" | "250";
        rate: number;
        host: string;
        isTime: boolean;
    }[];
    lines: ({
        activity: "Direct care" | "Indirect care" | "Clinical administration";
        minutes: number;
        units: number;
        from: string;
        to: string;
        patient: {
            name: string;
            chart: string;
            phn: string;
            dob: string;
        };
        fee: "98010" | "98040" | "98011" | "98041" | "98012" | "98042";
        dx: string;
        rate: number;
        host: string;
        isTime: boolean;
    } | {
        activity: "Phone" | "In clinic";
        minutes: number;
        units: number;
        from: string;
        to: string;
        patient: {
            name: string;
            chart: string;
            phn: string;
            dob: string;
        };
        fee: "98031" | "98061" | "98032" | "98062";
        dx: "401" | "250";
        rate: number;
        host: string;
        isTime: boolean;
    })[];
    units: number;
    amount: number;
};
export type Bill = ReturnType<typeof bills>['lines'][number];
export type Practice = {
    day: Day;
    held: Day | null;
    panel: boolean;
    annual: boolean;
};
export declare const initialPractice: Practice;
