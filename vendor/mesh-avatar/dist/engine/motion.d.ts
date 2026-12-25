/** Five-second held transfer:0.9s quintic S,1.6s hold per half-cycle. */
export function weightTransfer(t: any): number;
export namespace IDLE_GAIN {
    let amp: number;
    let stiff: number;
}
export namespace EXPRESSIONS {
    namespace normal {
        let label: string;
        let p: {};
    }
    namespace smile {
        let label_1: string;
        export { label_1 as label };
        export namespace p_1 {
            let eyeOpen: number;
            let eyeSmile: number;
            let blush: number;
            let browY: number;
        }
        export { p_1 as p };
    }
    namespace shy {
        let label_2: string;
        export { label_2 as label };
        export namespace p_2 {
            let eyeOpen_1: number;
            export { eyeOpen_1 as eyeOpen };
            let eyeSmile_1: number;
            export { eyeSmile_1 as eyeSmile };
            let blush_1: number;
            export { blush_1 as blush };
            export let browAngle: number;
            let browY_1: number;
            export { browY_1 as browY };
            export let glance: number[];
        }
        export { p_2 as p };
    }
    namespace jito {
        let label_3: string;
        export { label_3 as label };
        export namespace p_3 {
            let eyeOpen_2: number;
            export { eyeOpen_2 as eyeOpen };
            let browY_2: number;
            export { browY_2 as browY };
            let browAngle_1: number;
            export { browAngle_1 as browAngle };
        }
        export { p_3 as p };
    }
    namespace surprise {
        let label_4: string;
        export { label_4 as label };
        export namespace p_4 {
            let eyeOpen_3: number;
            export { eyeOpen_3 as eyeOpen };
            let browY_3: number;
            export { browY_3 as browY };
            export let mouthOpen: number;
            export let mouthForm: number;
        }
        export { p_4 as p };
    }
    namespace wink {
        let label_5: string;
        export { label_5 as label };
        export namespace p_5 {
            export let eyeOpenL: number;
            export let eyeSmileL: number;
            let blush_2: number;
            export { blush_2 as blush };
        }
        export { p_5 as p };
    }
    namespace happyTalk {
        let label_6: string;
        export { label_6 as label };
        export namespace p_6 {
            let eyeOpen_4: number;
            export { eyeOpen_4 as eyeOpen };
            let eyeSmile_2: number;
            export { eyeSmile_2 as eyeSmile };
            let blush_3: number;
            export { blush_3 as blush };
            let browY_4: number;
            export { browY_4 as browY };
            let mouthForm_1: number;
            export { mouthForm_1 as mouthForm };
        }
        export { p_6 as p };
    }
    namespace sadTalk {
        let label_7: string;
        export { label_7 as label };
        export namespace p_7 {
            let eyeOpen_5: number;
            export { eyeOpen_5 as eyeOpen };
            let browAngle_2: number;
            export { browAngle_2 as browAngle };
            let browY_5: number;
            export { browY_5 as browY };
            let mouthForm_2: number;
            export { mouthForm_2 as mouthForm };
            let glance_1: number[];
            export { glance_1 as glance };
        }
        export { p_7 as p };
    }
    namespace angryTalk {
        let label_8: string;
        export { label_8 as label };
        export namespace p_8 {
            let eyeOpen_6: number;
            export { eyeOpen_6 as eyeOpen };
            let browAngle_3: number;
            export { browAngle_3 as browAngle };
            let browY_6: number;
            export { browY_6 as browY };
            let mouthForm_3: number;
            export { mouthForm_3 as mouthForm };
        }
        export { p_8 as p };
    }
    namespace surprisedTalk {
        let label_9: string;
        export { label_9 as label };
        export namespace p_9 {
            let eyeOpen_7: number;
            export { eyeOpen_7 as eyeOpen };
            let browY_7: number;
            export { browY_7 as browY };
            let mouthForm_4: number;
            export { mouthForm_4 as mouthForm };
        }
        export { p_9 as p };
    }
    namespace relaxedTalk {
        let label_10: string;
        export { label_10 as label };
        export namespace p_10 {
            let eyeOpen_8: number;
            export { eyeOpen_8 as eyeOpen };
            let eyeSmile_3: number;
            export { eyeSmile_3 as eyeSmile };
            let blush_4: number;
            export { blush_4 as blush };
            let browY_8: number;
            export { browY_8 as browY };
        }
        export { p_10 as p };
    }
}
export class Motion {
    /** @param {number[]} gazeCenter @param {boolean} [planted] @param {import('../rig/types').Rig|null} [armRig] */
    constructor(gazeCenter: number[], planted?: boolean, armRig?: import("../rig/types.js").Rig | null);
    armRig: import("../index.js").Rig | null;
    armFollow: number;
    armVelocity: number;
    planted: boolean;
    mode: string;
    P: {
        [k: string]: number;
    };
    manual: {
        [k: string]: number;
    };
    cur: {
        [k: string]: number;
    };
    vel: {
        [k: string]: number;
    };
    expr: string;
    exprMix: {};
    t: number;
    blink: {
        t: number;
        start: number;
        double: boolean;
    };
    gaze: {
        x: number;
        y: number;
        next: number;
    };
    tap: {
        next: number;
        until: number;
    };
    pointer: any;
    faceCenter: number[];
    lipOpen: number | null;
    lipForm: number;
    speaking: boolean;
    voice: number;
    mouth: number;
    vowel: string;
    vowelForm: number;
    lipSync: Required<Pick<import("./lip-sync.js").LipSyncSettings, "granularity" | "openness" | "closeSpeed">>;
    lipMotion: {
        arm: number;
        trigger: number;
        relax: number;
        range: number;
        risePower: number;
        openness: number;
        audioRelease: number;
        kanaRelease: number;
    };
    syllableArmed: boolean;
    vowelVoteTime: number;
    /** @type {VoiceHints | null} */
    voiceHints: VoiceHints | null;
    voicePeak: number;
    voiceTrough: number;
    kana: {
        moras: {
            vowel: any;
            dur: number;
            onset: string | null;
        }[];
        t: number;
        loop: boolean;
        duration: number;
    } | null;
    lipHold: any;
    emotionUntil: number;
    talkGain: number;
    play: {
        id: any;
        t: number;
    } | null;
    autoMotion: boolean;
    nextAuto: number;
    autoIdle: boolean;
    nextIdle: number;
    lastAuto: any;
    onMotion: any;
    setExpression(k: any): void;
    hasMotion(id: any): boolean;
    setVoiceLevel(v: any): void;
    /** @param {VoiceVowel | null} vowel */
    setVoiceVowel(vowel: VoiceVowel | null, confidence?: number): void;
    getVoiceVowel(): import("./vowel-detector.js").VoiceVowel | null;
    setLipSync(settings: any): void;
    setSpeaking(on: any): void;
    /** `playMotion: false` changes only the face (a caller that picks motions itself). */
    setEmotion(tag: any, { playMotion }?: {
        playMotion?: boolean | undefined;
    }): void;
    /** Mouth shapes from kana text, without audio (preview / tuning). */
    /** @param {string} text @param {{ speed?: number, loop?: boolean }} [options] */
    speakKana(text: string, { speed, loop }?: {
        speed?: number;
        loop?: boolean;
    }): void;
    holdMouth(vowel: any): void;
    stopLipSync(): void;
    getLipSyncState(): {
        active: boolean;
        open: number;
        form: number;
    };
    speechMouth(dt: any): number[] | null;
    breathValue(dt: any): number;
    breathPhase: any;
    breathPeriod: number | undefined;
    playRandom(ids: any): void;
    playMotion(id: any): void;
    blinkValue(dt: any): number;
    update(dt: any): Record<string, number>;
    talkNod: any;
}
export type VoiceVowel = import("./vowel-detector.js").VoiceVowel;
export type VoiceHints = {
    sample: VoiceVowel | null;
    confidence: number;
    locked: VoiceVowel | null;
    votes: Record<VoiceVowel, number>;
    switchVowel: VoiceVowel | null;
    switchTime: number;
    switchWeight: number;
    switchGap: number;
};
