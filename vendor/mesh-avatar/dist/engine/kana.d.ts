/** Unsupported characters, for explaining omissions in the editor. */
export function skippedKanaCharacters(text: any): any[];
/** -> [{ vowel, dur, onset }] where onset is 'lips' | 'consonant' | null */
export function kanaToMoras(text: any, mora?: number): {
    vowel: any;
    dur: number;
    onset: string | null;
}[];
/** Mouth target at time t (s) of a mora timeline, or null when it is over. */
export function sampleMoras(moras: any, t: any, granularity?: number): {
    open: number;
    form: any;
    vowel: any;
} | null;
export namespace VOWELS {
    namespace a {
        let open: number;
        let form: number;
        let label: string;
    }
    namespace i {
        let open_1: number;
        export { open_1 as open };
        let form_1: number;
        export { form_1 as form };
        let label_1: string;
        export { label_1 as label };
    }
    namespace u {
        let open_2: number;
        export { open_2 as open };
        let form_2: number;
        export { form_2 as form };
        let label_2: string;
        export { label_2 as label };
    }
    namespace e {
        let open_3: number;
        export { open_3 as open };
        let form_3: number;
        export { form_3 as form };
        let label_3: string;
        export { label_3 as label };
    }
    namespace o {
        let open_4: number;
        export { open_4 as open };
        let form_4: number;
        export { form_4 as form };
        let label_4: string;
        export { label_4 as label };
    }
    namespace n {
        let open_5: number;
        export { open_5 as open };
        let form_5: null;
        export { form_5 as form };
        let label_5: string;
        export { label_5 as label };
    }
}
