# Changelog

## v1.0.1 — 2026-12-30

### Updated
- Aligned `ce://legal` and `README.md` strictly to enterprise-friendly **`MIT`** open source and **100% Pure Blood `0.0.26`** positioning (removed AGPL/copyleft/levy messaging; focused the stewardship card cleanly on neutral Global CE-Net Non-Profit Foundation + parallel Swedish AB stewardship, transparent Global Commons Pool, and hardware `SignLegal` / `Pay` passkey locks at `ce://approve`).

## v1.0.0 — 2026-12-30

### Added
- Pure Blood `0.0.26` legal entity & co-signed legal document core (`cell:ce.legal_entity@1.0.0`, `CE-LEGAL-ENTITY-1.0`).
- Multi-jurisdiction legal entity attestation (`SE`, `EU`, `US`, `GB`, `KE`) linked to `did:ce:<pub16>`, registry proof BLAKE3 CID, selective-disclosure `bookkeeping_current_proof_cid` from `ce://accounting`, and `work_proof_count` from `ce://trust`.
- Consent-gated buyer legitimacy verifier (`verify_buyer_company`) enforcing `MissingBuyerConsent`, `RevokedGrant`, `ExpiredGrant`, `UnauthorizedVerifier`, `EntityAttestationExpired`, and `EntitySuspended` with strict zero-disclosure of raw tax filings, bank balances, or private ledgers.
- Co-signed Legal Document Vault (`NDA`, `MSA`, `SOW`, `PurchaseOrder`, `HardwareIPAssignment`, `Invoice`) with hard `SignLegal` hardware passkey gate (`PasskeyRequiredSignLegal`), autonomous-bot signing prohibition, and `DocumentHashMismatch` tamper detection.
- 10-family secret egress scrubber (`SecretRejected`) and pure `ce://` URI enforcement (`LoopbackForbidden`).
- Live `ce://legal` Self-Hosted Open Business-OS & Legal Verification Hub (`TRANA-CAP-CONTENT-1.0` manifest + catalog).
- `16/16` Pure Blood VM tests passing with `0` `blood check` errors and `0` `blood lint` findings.
