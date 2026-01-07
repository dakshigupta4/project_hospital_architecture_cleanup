# Project Hospital – Architecture & Security Cleanup

This repository contains a **non-invasive architectural and security cleanup** for the Project Hospital system.

All changes are implemented in a **separate working branch** and are **additive only**.  
Existing production files are intentionally untouched.

---

## Scope of Work

### Backend
- Clean layering demonstration (Controller → Service → Repository)
- Centralized database entry point
- Global error handling with stable error codes and correlation IDs
- Secure JWT parsing (Bearer token validation)
- Architecture and security improvements added as new modules

### Frontend
- Modular Super Admin structure (services, hooks, components, types)
- API logic separated from UI
- Custom hooks for data handling
- Type safety improvements

---

## Error Codes

Each identified issue is mapped to:
- **Error codes in documentation**
- **Explicit error codes in code paths** (backend responses / frontend services)

Examples:
- `ARCH-001` – Layered architecture separation
- `DB-001` – Centralized DB access
- `ERR-001` – Global error handling
- `SEC-002` – JWT header validation
- `FE-SVC-001` – Frontend service API handling

---

## What Is Intentionally Not Done

- Database schema changes (subscriptions, entitlements, billing)
- Wiring new middleware into live production flows
- Refactoring existing production controllers/pages

These are planned for a **separate feature phase** to avoid risk.

---

## Branch Information

All work is available in the branch:

architecture-security-cleanup
