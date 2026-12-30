(() => {
  const SYNTHETIC_ENTITIES = [
    {
      entity_id: "entity:se-559000-0101",
      did: "did:ce:1111111111111111",
      jurisdiction: "SE",
      registration_number: "SE-559000-0101",
      legal_name: "Nordic Robotics Synth AB",
      vat_registered: true,
      registry_source: "Bolagsverket",
      registry_proof_cid: "b3:0123456789abcdef0123456789abcdef",
      accounting_uri: "ce://accounting",
      bookkeeping_current_proof_cid: "b3:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      trust_uri: "ce://trust",
      work_proof_count: 14,
      standing: "ActiveGoodStanding",
      grant_id: "lvg:7f91a204c81e44b0",
      market_order_ref: "mkt-order-9001"
    },
    {
      entity_id: "entity:de-123456789",
      did: "did:ce:2222222222222222",
      jurisdiction: "EU",
      registration_number: "DE-123456789",
      legal_name: "Rhein Precision CNC GmbH",
      vat_registered: true,
      registry_source: "VIES-EU",
      registry_proof_cid: "b3:123456789abcdef0123456789abcdef0",
      accounting_uri: "ce://accounting",
      bookkeeping_current_proof_cid: "b3:ab12cd34ef56ab12cd34ef56ab12cd34",
      trust_uri: "ce://trust",
      work_proof_count: 21,
      standing: "ActiveGoodStanding",
      grant_id: "lvg:3b44d190a77c52e1",
      market_order_ref: "mkt-order-9002"
    },
    {
      entity_id: "entity:us-ein-12-3456789",
      did: "did:ce:3333333333333333",
      jurisdiction: "US",
      registration_number: "US-EIN-12-3456789",
      legal_name: "Pacific Mechatronics Synth Inc",
      vat_registered: false,
      registry_source: "IRS-EIN",
      registry_proof_cid: "b3:23456789abcdef0123456789abcdef01",
      accounting_uri: "ce://accounting",
      bookkeeping_current_proof_cid: "b3:bc23de45fa67bc23de45fa67bc23de45",
      trust_uri: "ce://trust",
      work_proof_count: 9,
      standing: "ActiveGoodStanding",
      grant_id: "lvg:9a80e214f6610c39",
      market_order_ref: "mkt-order-9003"
    },
    {
      entity_id: "entity:gb-12345678",
      did: "did:ce:4444444444444444",
      jurisdiction: "GB",
      registration_number: "GB-12345678",
      legal_name: "Thames Firmware Systems Ltd",
      vat_registered: true,
      registry_source: "CompaniesHouse-UK",
      registry_proof_cid: "b3:3456789abcdef0123456789abcdef012",
      accounting_uri: "ce://accounting",
      bookkeeping_current_proof_cid: "b3:cd34ef56ab78cd34ef56ab78cd34ef56",
      trust_uri: "ce://trust",
      work_proof_count: 6,
      standing: "ActiveGoodStanding",
      grant_id: "lvg:5e21b908c1127f4a",
      market_order_ref: "mkt-order-9004"
    },
    {
      entity_id: "entity:ke-p051000000a",
      did: "did:ce:5555555555555555",
      jurisdiction: "KE",
      registration_number: "KE-P051000000A",
      legal_name: "Nairobi Solar Compute Ltd",
      vat_registered: true,
      registry_source: "KRA-Kenya",
      registry_proof_cid: "b3:456789abcdef0123456789abcdef0123",
      accounting_uri: "ce://accounting",
      bookkeeping_current_proof_cid: "b3:de45fa67bc89de45fa67bc89de45fa67",
      trust_uri: "ce://trust",
      work_proof_count: 11,
      standing: "ActiveGoodStanding",
      grant_id: "lvg:8c30a419d5509b22",
      market_order_ref: "mkt-order-9005"
    }
  ];

  const LEGAL_DOCS = [
    {
      doc_id: "ldoc:nda-9001",
      kind: "NDA",
      title: "Mutual Hardware Prototyping NDA",
      document_hash_cid: "b3:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      parties: "SE-559000-0101 <-> DE-123456789",
      trana_thread_uri: "ce://trana/thread/legal-nda-001",
      market_order_ref: "mkt-order-9001",
      status: "Co-Signed (2/2 Passkeys)",
      executed: true
    },
    {
      doc_id: "ldoc:msa-9002",
      kind: "MSA",
      title: "Master Services & Compute SLA Agreement",
      document_hash_cid: "b3:dddddddddddddddddddddddddddddddd",
      parties: "SE-559000-0101 <-> US-EIN-12-3456789",
      trana_thread_uri: "ce://trana/thread/legal-msa-002",
      market_order_ref: "mkt-order-9003",
      status: "Awaiting Party B SignLegal Passkey",
      executed: false
    },
    {
      doc_id: "ldoc:sow-9003",
      kind: "SOW",
      title: "5-Axis CNC Enclosure Batch SOW",
      document_hash_cid: "b3:eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
      parties: "SE-559000-0101 <-> DE-123456789",
      trana_thread_uri: "ce://trana/thread/legal-sow-003",
      market_order_ref: "mkt-order-9002",
      status: "Co-Signed (2/2 Passkeys)",
      executed: true
    },
    {
      doc_id: "ldoc:hwip-9004",
      kind: "HardwareIPAssignment",
      title: "CAD, Firmware & PCB IP Assignment",
      document_hash_cid: "b3:ffffffffffffffffffffffffffffffff",
      parties: "SE-559000-0101 <-> GB-12345678",
      trana_thread_uri: "ce://trana/thread/legal-hwip-004",
      market_order_ref: "mkt-order-9004",
      status: "Locked at ce://approve (SignLegal)",
      executed: false
    },
    {
      doc_id: "ldoc:po-9005",
      kind: "PurchaseOrder",
      title: "Solar Edge Node Escrow Purchase Order",
      document_hash_cid: "b3:9999999999999999aaaaaaaaaaaaaaaa",
      parties: "SE-559000-0101 <-> KE-P051000000A",
      trana_thread_uri: "ce://trana/thread/legal-po-005",
      market_order_ref: "mkt-order-9005",
      status: "Co-Signed + Escrow Linked",
      executed: true
    },
    {
      doc_id: "ldoc:inv-9006",
      kind: "Invoice",
      title: "Milestone #1 Verified Delivery Invoice",
      document_hash_cid: "b3:8888888888888888bbbbbbbbbbbbbbbb",
      parties: "DE-123456789 -> SE-559000-0101",
      trana_thread_uri: "ce://trana/thread/legal-inv-006",
      market_order_ref: "mkt-order-9002",
      status: "Awaiting Pay Lock (ce://approve)",
      executed: false
    }
  ];

  const STACK_SYSTEMS = [
    {
      uri: "ce://legal",
      cell: "cell:ce.legal_entity@1.0.0",
      role: "Legal Identity, Buyer Legitimacy & Doc Vault",
      desc: "Multi-jurisdiction company attestations (SE/EU/US/GB/KE), consent-gated selective-disclosure buyer proofs, and co-signed BLAKE3 legal documents.",
      primary: true
    },
    {
      uri: "ce://accounting",
      cell: "cell:ce.accounting@1.0.0",
      role: "Self-Hosted Double-Entry Bookkeeping & VAT",
      desc: "Separate Pure Blood SIE4/BAS/eSKDUpload/SRU core. Supplies only bookkeeping_current_proof_cid — zero raw tax filings or bank balances leak.",
      primary: false
    },
    {
      uri: "ce://trust",
      cell: "cell:ce.trust_ledger@1.0.0",
      role: "Sovereign DID & Co-Signed Work-Proof Ledger",
      desc: "Binds legal entities to did:ce:<pub16> identities and Sybil-immune Who-You-Know / Who-You-Pay work proof counts.",
      primary: false
    },
    {
      uri: "ce://market",
      cell: "cell:ce.market@2.0.0",
      role: "Universal Open-Source Commerce & Bundles",
      desc: "Verifies real-company buyers on orders, manages capability-gated escrow, and distributes group-open-business-os in 1 click.",
      primary: false
    },
    {
      uri: "ce://trana",
      cell: "cell:ce.comms@2.0.0",
      role: "Negotiation Threads & Dynamic Cap Registry",
      desc: "Hosts redline review threads (ce://trana/thread/...) and discovers ce://legal dynamically via TRANA-CAP-CONTENT-1.0.",
      primary: false
    },
    {
      uri: "ce://approve",
      cell: "cell:ce.approve@1.0.0",
      role: "Hardware Passkey Lock Authority",
      desc: "Enforces SignLegal, Pay, PermanentDelete, and ExternalSend hardware passkeys. Zero AI bot can bypass owner signature.",
      primary: false
    }
  ];

  let selectedIdx = 0;
  let grantMode = "valid";
  let lastProofPayload = null;

  const entitySelect = document.getElementById("entity-select");
  const entitySummary = document.getElementById("entity-summary");
  const verifierResult = document.getElementById("verifier-result");
  const verifierToast = document.getElementById("verifier-toast");
  const vaultGateOutput = document.getElementById("vault-gate-output");
  const docGrid = document.getElementById("doc-grid");
  const stackGrid = document.getElementById("stack-grid");

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    }[c]));
  }

  function renderVerifier() {
    const ent = SYNTHETIC_ENTITIES[selectedIdx];
    entitySummary.textContent = JSON.stringify({
      entity_id: ent.entity_id,
      did: ent.did,
      jurisdiction: ent.jurisdiction,
      registration_number: ent.registration_number,
      registry_source: ent.registry_source,
      accounting_uri: ent.accounting_uri,
      trust_uri: ent.trust_uri
    }, null, 2);

    document.querySelectorAll("[data-grant-mode]").forEach(btn => {
      btn.classList.toggle("btn--active", btn.getAttribute("data-grant-mode") === grantMode);
    });

    if (grantMode === "none") {
      lastProofPayload = {
        ok: false,
        status: 403,
        error: "MissingBuyerConsent",
        required_right: "legal.company.verify",
        detail: "Buyer has not issued a scoped verification grant. Zero company or bookkeeping fields disclosed."
      };
      verifierResult.className = "verdict-box verdict-box--deny";
      verifierResult.innerHTML = `
        <span class="verdict-badge verdict-badge--deny">403 FAIL-CLOSED · MissingBuyerConsent</span>
        <div class="kv-list">
          <div class="kv-k">Operation</div><div class="kv-v">verify_buyer_company</div>
          <div class="kv-k">Required Grant</div><div class="kv-v kv-v--crimson">legal.company.verify (MISSING)</div>
          <div class="kv-k">Real Company Verified</div><div class="kv-v kv-v--crimson">false (blocked)</div>
          <div class="kv-k">Raw Tax / Bank / Ledger</div><div class="kv-v kv-v--jade">0 bytes disclosed</div>
        </div>
      `;
      return;
    }

    if (grantMode === "revoked") {
      lastProofPayload = {
        ok: false,
        status: 403,
        error: "RevokedGrant",
        grant_id: ent.grant_id,
        detail: "Buyer revoked grant immediately. Subsequent seller checks fail closed."
      };
      verifierResult.className = "verdict-box verdict-box--deny";
      verifierResult.innerHTML = `
        <span class="verdict-badge verdict-badge--deny">403 FAIL-CLOSED · RevokedGrant</span>
        <div class="kv-list">
          <div class="kv-k">Grant ID</div><div class="kv-v">${escapeHtml(ent.grant_id)} (REVOKED)</div>
          <div class="kv-k">Revocation Latency</div><div class="kv-v kv-v--jade">Immediate (0 grace window)</div>
          <div class="kv-k">Real Company Verified</div><div class="kv-v kv-v--crimson">false (blocked)</div>
          <div class="kv-k">Raw Tax / Bank / Ledger</div><div class="kv-v kv-v--jade">0 bytes disclosed</div>
        </div>
      `;
      return;
    }

    if (grantMode === "expired") {
      lastProofPayload = {
        ok: false,
        status: 403,
        error: "EntityAttestationExpired",
        entity_id: ent.entity_id,
        detail: "Registry attestation TTL elapsed. Seller must wait for refreshed registry proof CID."
      };
      verifierResult.className = "verdict-box verdict-box--deny";
      verifierResult.innerHTML = `
        <span class="verdict-badge verdict-badge--deny">403 FAIL-CLOSED · EntityAttestationExpired</span>
        <div class="kv-list">
          <div class="kv-k">Entity</div><div class="kv-v">${escapeHtml(ent.legal_name)} (${escapeHtml(ent.registration_number)})</div>
          <div class="kv-k">Standing Check</div><div class="kv-v kv-v--crimson">Attestation expired — refresh required</div>
          <div class="kv-k">Raw Tax / Bank / Ledger</div><div class="kv-v kv-v--jade">0 bytes disclosed</div>
        </div>
      `;
      return;
    }

    lastProofPayload = {
      ok: true,
      status: 200,
      real_company_verified: true,
      entity_id: ent.entity_id,
      buyer_did: ent.did,
      jurisdiction: ent.jurisdiction,
      registration_number: ent.registration_number,
      legal_name: ent.legal_name,
      vat_registered: ent.vat_registered,
      standing: ent.standing,
      registry_proof_cid: ent.registry_proof_cid,
      accounting_uri: ent.accounting_uri,
      bookkeeping_current_proof_cid: ent.bookkeeping_current_proof_cid,
      trust_uri: ent.trust_uri,
      work_proof_count: ent.work_proof_count,
      raw_tax_disclosed: false,
      bank_balance_disclosed: false,
      private_ledger_disclosed: false,
      grant_id: ent.grant_id
    };

    verifierResult.className = "verdict-box verdict-box--ok";
    verifierResult.innerHTML = `
      <span class="verdict-badge verdict-badge--ok">200 VERIFIED · REAL COMPANY SELECTIVE-DISCLOSURE PROOF</span>
      <div class="kv-list">
        <div class="kv-k">real_company_verified</div><div class="kv-v kv-v--jade">true (${escapeHtml(ent.legal_name)})</div>
        <div class="kv-k">Jurisdiction / Reg</div><div class="kv-v">${escapeHtml(ent.jurisdiction)} · ${escapeHtml(ent.registration_number)} (${escapeHtml(ent.registry_source)})</div>
        <div class="kv-k">VAT Registered</div><div class="kv-v">${ent.vat_registered ? "true" : "false (US EIN)"}</div>
        <div class="kv-k">ce://accounting Proof</div><div class="kv-v kv-v--jade">${escapeHtml(ent.bookkeeping_current_proof_cid)}</div>
        <div class="kv-k">ce://trust Work Proofs</div><div class="kv-v kv-v--jade">${ent.work_proof_count} co-signed receipts (${escapeHtml(ent.did)})</div>
        <div class="kv-k">Scoped Grant</div><div class="kv-v">${escapeHtml(ent.grant_id)} · right=legal.company.verify</div>
        <div class="kv-k">Private Data Disclosed</div><div class="kv-v kv-v--jade">raw_tax=false · bank_balance=false · private_ledger=false</div>
      </div>
    `;
  }

  function renderVaultGate(mode) {
    if (mode === "bot") {
      vaultGateOutput.className = "verdict-box verdict-box--deny";
      vaultGateOutput.innerHTML = `
        <span class="verdict-badge verdict-badge--deny">403 FAIL-CLOSED · PasskeyRequiredSignLegal</span>
        <div class="kv-list">
          <div class="kv-k">Caller Role</div><div class="kv-v kv-v--crimson">AutonomousBot (ceo)</div>
          <div class="kv-k">Rule Enforced</div><div class="kv-v">Autonomous bots can NEVER sign legal documents — even with a spoofed passkey string.</div>
          <div class="kv-k">Required Action</div><div class="kv-v">Route owner approval strictly through ce://approve</div>
        </div>
      `;
    } else if (mode === "admin") {
      vaultGateOutput.className = "verdict-box verdict-box--deny";
      vaultGateOutput.innerHTML = `
        <span class="verdict-badge verdict-badge--deny">403 FAIL-CLOSED · PasskeyRequiredSignLegal</span>
        <div class="kv-list">
          <div class="kv-k">Caller Role</div><div class="kv-v kv-v--crimson">Admin (passkey_ref="")</div>
          <div class="kv-k">Rule Enforced</div><div class="kv-v">Admin privileges NEVER bypass SignLegal. Hardware passkey:SignLegal:* from ce://approve is mandatory.</div>
        </div>
      `;
    } else if (mode === "tamper") {
      vaultGateOutput.className = "verdict-box verdict-box--deny";
      vaultGateOutput.innerHTML = `
        <span class="verdict-badge verdict-badge--deny">409 FAIL-CLOSED · DocumentHashMismatch</span>
        <div class="kv-list">
          <div class="kv-k">Original BLAKE3 CID</div><div class="kv-v">b3:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb</div>
          <div class="kv-k">Presented CID</div><div class="kv-v kv-v--crimson">b3:cccccccccccccccccccccccccccccccc (TAMPERED)</div>
          <div class="kv-k">Rule Enforced</div><div class="kv-v">Signature rejected immediately — document altered after first party signed.</div>
        </div>
      `;
    } else {
      vaultGateOutput.className = "verdict-box verdict-box--ok";
      vaultGateOutput.innerHTML = `
        <span class="verdict-badge verdict-badge--ok">200 EXECUTED · DUAL HARDWARE PASSKEY CO-SIGNATURE</span>
        <div class="kv-list">
          <div class="kv-k">Document</div><div class="kv-v">Mutual Hardware Prototyping NDA (b3:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb)</div>
          <div class="kv-k">Party A SignLegal</div><div class="kv-v kv-v--jade">passkey:SignLegal:touchid-se-99887766 (did:ce:1111111111111111)</div>
          <div class="kv-k">Party B SignLegal</div><div class="kv-v kv-v--jade">passkey:SignLegal:yubikey-de-44556677 (did:ce:2222222222222222)</div>
          <div class="kv-k">Trana Thread</div><div class="kv-v">ce://trana/thread/legal-nda-001 · fully_executed=true</div>
        </div>
      `;
    }
  }

  function init() {
    SYNTHETIC_ENTITIES.forEach((e, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = `${e.jurisdiction} · ${e.registration_number} — ${e.legal_name}`;
      entitySelect.appendChild(opt);
    });

    entitySelect.addEventListener("change", () => {
      selectedIdx = Number(entitySelect.value) || 0;
      renderVerifier();
    });

    document.querySelectorAll("[data-grant-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        grantMode = btn.getAttribute("data-grant-mode");
        renderVerifier();
      });
    });

    document.getElementById("btn-run-check").addEventListener("click", () => {
      grantMode = "valid";
      renderVerifier();
      verifierToast.textContent = "Verified selective-disclosure proof for " + SYNTHETIC_ENTITIES[selectedIdx].registration_number + " (0 raw tax/bank fields leaked).";
    });

    document.getElementById("btn-export-proof").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(lastProofPayload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ce-legal-proof.json";
      a.click();
      URL.revokeObjectURL(url);
      verifierToast.textContent = "Exported ce-legal-proof.json.";
    });

    document.getElementById("btn-refresh").addEventListener("click", () => {
      renderVerifier();
      renderVaultGate("cosign");
      verifierToast.textContent = "Refreshed cell:ce.legal_entity@1.0.0 view.";
    });

    document.getElementById("sim-bot-sign").addEventListener("click", () => renderVaultGate("bot"));
    document.getElementById("sim-admin-nopasskey").addEventListener("click", () => renderVaultGate("admin"));
    document.getElementById("sim-tamper-hash").addEventListener("click", () => renderVaultGate("tamper"));
    document.getElementById("sim-passkey-cosign").addEventListener("click", () => renderVaultGate("cosign"));

    docGrid.innerHTML = LEGAL_DOCS.map(d => `
      <article class="doc-card">
        <div class="doc-card-head">
          <span class="doc-kind">${escapeHtml(d.kind)}</span>
          <span class="verdict-badge ${d.executed ? "verdict-badge--ok" : "verdict-badge--amber"}" style="margin:0;">${escapeHtml(d.status)}</span>
        </div>
        <div class="doc-title">${escapeHtml(d.title)}</div>
        <div class="doc-meta">CID: ${escapeHtml(d.document_hash_cid)}</div>
        <div class="doc-meta">Parties: ${escapeHtml(d.parties)} · Order: ${escapeHtml(d.market_order_ref)}</div>
        <div class="doc-actions">
          <a class="btn" href="${escapeHtml(d.trana_thread_uri)}">Trana Thread</a>
          <a class="btn btn--crimson" href="ce://approve">SignLegal · ce://approve</a>
        </div>
      </article>
    `).join("");

    stackGrid.innerHTML = STACK_SYSTEMS.map(s => `
      <article class="stack-card ${s.primary ? "stack-card--primary" : ""}">
        <div class="stack-uri">${escapeHtml(s.uri)}</div>
        <div class="doc-meta">${escapeHtml(s.cell)}</div>
        <div class="stack-role">${escapeHtml(s.role)}</div>
        <p class="stack-desc">${escapeHtml(s.desc)}</p>
      </article>
    `).join("");

    renderVerifier();
    renderVaultGate("cosign");
  }

  init();
})();
