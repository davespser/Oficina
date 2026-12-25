export function solve(matrix: any, rhs: any): number[];
export function pendulumSystem(lengths: any, gravity: any, zeta: any, highModeDamping?: number): {
    lengths: any;
    mass: any;
    coefficient: any;
    stiffness: any;
    damping: any;
    frequencies: any;
    angles: any;
    velocities: any;
};
export function pendulumEnergy(s: any, q?: any, v?: any): any;
export function stepPendulum(s: any, h: any, ax?: number, gravityRatio?: number): void;
