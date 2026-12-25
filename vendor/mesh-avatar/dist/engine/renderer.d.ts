/** @param {ReturnType<import('./rig.js').createRig>} engine
 * @param {import('../rig/types').Rig} rig */
export function createRenderer(engine: ReturnType<typeof import("./rig.js").createRig>, rig: import("../rig/types.js").Rig): {
    Renderer: {
        new (canvas: HTMLCanvasElement, { padTop, padSide, fit, viewport }?: {
            padTop?: number;
            padSide?: number;
            fit?: "contain" | "cover";
            viewport?: import("./view.js").Viewport | null;
        }): {
            pad: {
                top: number;
                side: number;
            };
            fit: "contain" | "cover";
            viewport: import("./view.js").Viewport | null;
            gl: WebGL2RenderingContext;
            canvas: HTMLCanvasElement;
            main: {
                prog: any;
                u: {};
            };
            line: {
                prog: any;
                u: {};
            };
            layers: any[];
            lighting: Readonly<import("../index.js").LightingSettings>;
            lightingStats: {
                normalMs: number;
                computedLayers: number;
                cachedLayers: number;
            };
            texture(img: any): WebGLTexture;
            addLayer(name: any, img: any, mesh: any, opts?: {}): {
                name: any;
                image: any;
                mesh: any;
                tex: WebGLTexture;
                vao: WebGLVertexArrayObject;
                posBuf: WebGLBuffer;
                uvBuf: WebGLBuffer;
                triBuf: WebGLBuffer;
                lineBuf: WebGLBuffer;
                visible: boolean;
                faceMode: number;
                color: any;
            };
            destroy(): void;
            setLighting(value: any): void;
            lit: {
                prog: any;
                u: {};
            } | undefined;
            shadow: DropShadow | undefined;
            resize(): void;
            scale: number[] | undefined;
            offset: number[] | undefined;
            pxScale: number | undefined;
            pxOff: number[] | undefined;
            setViewport(viewport: any): void;
            draw(state: any): void;
            current: {
                prog: any;
                u: {};
            } | undefined;
            drawLayer(L: any, alpha: any): void;
            drawPoints(pts: any): void;
            pointBuf: WebGLBuffer | undefined;
            pointVao: WebGLVertexArrayObject | undefined;
            toImage(cx: any, cy: any): number[] | null;
        };
    };
    buildGrid: (rect: any, cell: any, alpha: any, alphaW: any, fine?: null) => {
        rect: any;
        cols: number;
        rows: number;
        rest: Float32Array<ArrayBuffer>;
        uv: Float32Array<ArrayBuffer>;
        pos: Float32Array<ArrayBuffer>;
        tris: Uint32Array<ArrayBuffer>;
        lines: Uint32Array<ArrayBuffer>;
    };
};
import { DropShadow } from '../lighting/shadow.js';
