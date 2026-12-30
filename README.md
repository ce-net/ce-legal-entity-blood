# CE-Net Self-Hosted Legal Identity, Legal Documents & Company Legitimacy Verifier (`ce://legal`)

Pure Blood `0.0.26` sovereign legal entity verification and co-signed legal document vault (`cell:ce.legal_entity@1.0.0`, `CE-LEGAL-ENTITY-1.0`). Active license: `MIT` (zero-friction open-source adoption today; **P0 Highest Legal Priority #1** pinned at top of `ce://legal` for parallel Swedish AB + Global CE-Net Non-Profit Foundation + Anti-Monopoly Network Commons License activation).

## Clean 6-System Separation (`CE-NET-ARCHITECTURE-AND-SEPARATION-LAWS-1.0`)

`ce://legal` is an independent repository and `.cell/` capability that composes cleanly with five separate CE-Net systems — zero monolith coupling, zero duplicated accounting logic:

1. **`ce://legal` (`cell:ce.legal_entity@1.0.0`)** — Multi-jurisdiction legal entity claims (`SE`, `EU`, `US`, `GB`, `KE`), consent-gated selective-disclosure buyer legitimacy proofs, and co-signed BLAKE3 legal document vault (`NDA`, `MSA`, `SOW`, `PurchaseOrder`, `HardwareIPAssignment`, `Invoice`).
2. **`ce://accounting`** — Separate self-hosted Pure Blood bookkeeping/SIE4/VAT core. `ce://legal` consumes only a `bookkeeping_current_proof_cid` selective-disclosure proof — **never** exposing raw tax filings, bank balances, or private ledgers.
3. **`ce://trust`** — Links verified companies to their cryptographic `did:ce:<pub16>` sovereign identity and co-signed Work-Proof Ledger (`work_proof_count`).
4. **`ce://trana`** — Negotiation, redline review, and attestation threads (`ce://trana/thread/...`) + `TRANA-CAP-CONTENT-1.0` dynamic discovery.
5. **`ce://market`** — Real-company buyer legitimacy verification for commerce orders and 1-click installable `group-open-business-os` bundle.
6. **`ce://approve`** — Hardware passkey lock (`SignLegal`, `Pay`, `PermanentDelete`, `ExternalSend`). Zero AI agent (including `ceo` or `Admin`) can sign a legal document without a verified `passkey:SignLegal:*` hardware signature.

## Fail-Closed Security Guarantees

- **Consent-Gated Buyer Check (`verify_buyer_company`):** Missing buyer grant -> `MissingBuyerConsent`; revoked grant -> `RevokedGrant`; expired grant -> `ExpiredGrant`; wrong verifier -> `UnauthorizedVerifier`; expired attestation -> `EntityAttestationExpired`; suspended/dissolved company -> `EntitySuspended`.
- **Hard `SignLegal` Passkey Lock:** Every legal document signature requires a valid `passkey:SignLegal:*` reference from `ce://approve` and strictly rejects `AutonomousBot` callers even if a spoofed reference is presented (`PasskeyRequiredSignLegal`).
- **Tamper Detection:** Any modification to `document_hash_cid` after creation or first signature fails closed with `DocumentHashMismatch`.
- **10-Family Secret Scrubber & Pure `ce://` Enforcement:** Rejects API keys, tokens, PEM headers, PII markers (`SecretRejected`), and raw HTTP/loopback URLs (`LoopbackForbidden`).

## Verification (Admitted Linux Worker)

```bash
blood check
blood lint
blood test --engine vm
```

All tests and UI demos use synthetic entities only (`SE-559000-0101`, `DE-123456789`, `US-EIN-12-3456789`, `GB-12345678`, `KE-P051000000A`).
