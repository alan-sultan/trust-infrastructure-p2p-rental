# Configuration Item Map

This map records where the course repository stores its main configuration items. Status describes the current repository state, not formal review or baseline approval.

| Item | Repository path | Status |
| --- | --- | --- |
| Software Configuration Management Plan | `docs/Software_Configuration_Management_Plan.pdf` | Working |
| Configuration Identification Register | `docs/Trust_Infrastructre_p2p rental_Configuration_Identification.pdf` | Working |
| Git contribution guide | `docs/CONTRIBUTING.md` | Working |
| Rental prototype | `src/` | Planned |
| Manual test evidence | `tests/` | Planned |
| Release records and packages | `releases/` | Planned |

## Differences from the CI Register

The Configuration Identification Register describes the full planned product structure. This course repository uses a smaller layout for the prototype:

- Application code is stored together under `src/`, rather than split between the register's planned `frontend/` and `backend/` paths.
- Release records are stored in the top-level `releases/` directory, rather than the register's planned `docs/releases/` path.
- The register also plans `docs/requirements/`, `docs/design/`, `database/`, `config/rules/`, `config/templates/`, `scripts/`, and `.github/workflows/`. These paths are not part of the current course repository and should be added only if the corresponding configuration items are introduced.
- The repository keeps the supplied document filenames so they remain traceable to the submitted course artifacts, even though the register recommends versioned `TrustRental_<DocumentType>_v<MAJOR>.<MINOR>` filenames for future controlled revisions.

The CI Register remains authoritative for CI identifiers, ownership, version rules, and baseline decisions. Update this map in the same reviewed change whenever an item moves or its status changes.
