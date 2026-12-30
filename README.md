# chem-core

Shared, dependency-free TypeScript core for **Eigenblick** and **Radicraft**:

- `compChemBuilder`: Unified Gaussian 16 (`PBE1PBE`, `GenECP`, `Counterpoise`, `IRC`, `Scan`, `TD-DFT`) and ORCA 5/6 (`orcaSmd`, `RIJCOSX`, `DLPNO-CCSD(T)`, `$new_job` Counterpoise) input generator with parity and chemical-compatibility warnings.
- `elements`: Minimal 118-element periodic symbols, atomic numbers, covalent radii, and heavy-metal helpers.
- `units`: Exact Hartree / kcal/mol / kJ/mol / eV / Bohr / Å constants and formatters.
- `themes`: Shared 5 dark + 5 light theme presets and default palette tokens (`accent`, `side`, `soft`, `ink`, `line`).
- `shortcuts`: Keyboard shortcut normalization with ISO/Spanish `AltGraph` handling, human-readable formatting, conflict-swapping rebind, and map sanitization.
- `pngMeta`: Dependency-free CRC32 and PNG `iTXt` chunk embed/extract helpers for editable PNG round-trips.

## Using in separate repos

- **Local development:** `"chem-core": "file:../chem-core"`
- **GitHub / CI:** `"chem-core": "github:<user>/chem-core#v0.1.2"`

Apps keep their own 2D/3D heuristics (`inferBonds`, `resolveAtomicCharges`, `IMPLICIT_H_VALENCE`) and their own default preset name (`Eigenblick Indigo` / `Radicraft Indigo`) locally.
