export interface CoreAtom3D {
    element: string;
    x: number;
    y: number;
    z: number;
}
export type CoreMeasurementKind = 'distance' | 'angle' | 'dihedral';
export type Engine = 'gaussian' | 'orca';
export type JobType = 'opt_freq' | 'opt' | 'ts' | 'opt_ts' | 'irc' | 'scan' | 'sp' | 'tddft' | 'opt_s1' | 'nmr' | 'nbo';
export type SolventModel = 'none' | 'smd' | 'pcm';
export type SpinStates = 'singlets' | 'triplets' | '50-50';
export type IrcDirection = 'both' | 'forward' | 'reverse';
export type MetalBasis = 'SDD' | 'LANL2DZ' | 'def2-TZVP' | 'def2-SVP';
export type FragmentChargeMult = {
    charge: number;
    mult: number;
};
export type ScanCoordinateConfig = {
    kind: CoreMeasurementKind;
    atoms: number[];
    currentValue: number;
    steps: number;
    stepSize: number;
};
export type ElectronCheckResult = {
    totalElectrons: number;
    isParityValid: boolean;
    suggestedMult: number;
    metalElements: string[];
    hasMetals: boolean;
};
export type CompChemOptions = {
    engine: Engine;
    jobType: JobType;
    functional: string;
    basis: string;
    dispersion: boolean;
    counterpoise: boolean;
    solventModel: SolventModel;
    solventIdx: number;
    nstates: number;
    root: number;
    spinStates: SpinStates;
    useTda: boolean;
    wantNto: boolean;
    wantSoc: boolean;
    charge: number;
    mult: number;
    nprocs: number;
    memGb: number;
    title: string;
    atoms: CoreAtom3D[];
    fragmentStates?: FragmentChargeMult[];
    ircDirection?: IrcDirection;
    ircMaxPoints?: number;
    ircStepSize?: number;
    scanCoord?: ScanCoordinateConfig | null;
    frozenAtoms?: number[];
    includeFrozen?: boolean;
    useMixedBasis?: boolean;
    metalBasis?: MetalBasis;
    extraKeywords?: string;
    /** App label printed in the generated input title comment. */
    generatorName?: string;
};
export type CompChemBuildResult = {
    input: string;
    warnings: string[];
    detectedFragCount: number;
    electronCheck: ElectronCheckResult;
};
export declare const METHOD_GROUPS: Array<{
    labelEs: string;
    labelEn: string;
    methods: string[];
}>;
/** Methods that are only natively supported in ORCA (not Gaussian 16). */
export declare const ORCA_ONLY_METHODS: Set<string>;
/** Methods that already include dispersion or are wavefunction methods where D3BJ should not be added blindly. */
export declare const NO_DISP_METHODS: Set<string>;
export declare const BASIS_SETS: string[];
export declare const METAL_BASIS_SETS: MetalBasis[];
export declare const SOLVENTS: Array<{
    labelEs: string;
    labelEn: string;
    gaussian: string;
    orca: string;
    orcaSmd: string;
}>;
export declare function computeElectronCheck(atoms: CoreAtom3D[], charge: number, mult: number): ElectronCheckResult;
export declare function isMethodSupportedByEngine(method: string, engine: Engine): boolean;
/** Infers connected molecular fragments (1-indexed) from 3D covalent radii for Counterpoise BSSE. */
export declare function detect3DFragments(atoms: CoreAtom3D[]): number[];
export declare function buildDefaultFragmentStates(atoms: CoreAtom3D[], fragIds: number[]): FragmentChargeMult[];
export declare function buildCompChemInput(opts: CompChemOptions): CompChemBuildResult;
