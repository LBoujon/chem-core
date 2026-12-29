export type EnergyUnit = 'kcal' | 'kj' | 'hartree' | 'ev';

export const HARTREE_TO_KCAL = 627.5094740631;
export const HARTREE_TO_KJ = 2625.4996394799;
export const HARTREE_TO_EV = 27.211386245988;
export const BOHR_TO_ANGSTROM = 0.529177210903;
export const ANGSTROM_TO_BOHR = 1 / BOHR_TO_ANGSTROM;

export function convertEnergy(hartreeDelta: number, unit: EnergyUnit): number {
  switch (unit) {
    case 'kcal': return hartreeDelta * HARTREE_TO_KCAL;
    case 'kj': return hartreeDelta * HARTREE_TO_KJ;
    case 'ev': return hartreeDelta * HARTREE_TO_EV;
    case 'hartree':
    default: return hartreeDelta;
  }
}

export function energyUnitLabel(unit: EnergyUnit): string {
  switch (unit) {
    case 'kcal': return 'kcal/mol';
    case 'kj': return 'kJ/mol';
    case 'ev': return 'eV';
    case 'hartree':
    default: return 'Ha';
  }
}

export function formatEnergy(value: number, unit: EnergyUnit): string {
  if (!Number.isFinite(value)) return '—';
  if (unit === 'hartree') return value.toFixed(6);
  if (unit === 'ev') return value.toFixed(3);
  return value.toFixed(2);
}

export function formatHartree(value?: number): string {
  if (value === undefined || !Number.isFinite(value)) return '—';
  return `${value.toFixed(6)} Ha`;
}
