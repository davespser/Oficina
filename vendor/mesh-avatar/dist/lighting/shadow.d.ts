export class DropShadow {
    constructor(gl: any, compile: any);
    gl: any;
    program: any;
    vao: any;
    targets: any[];
    target(w: any, h: any): {
        texture: any;
        framebuffer: any;
    };
    begin(w: any, h: any): void;
    width: any;
    height: any;
    composite(light: any): void;
    clearTargets(): void;
    destroy(): void;
}
