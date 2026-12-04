/**
 * PersonaBuilder.tsx
 * Frontier Deployment Engine — Access & Config UI
 *
 * Implements FDE-E-SBB-22 §3 (Persona Builder screen) and the field-by-field
 * behaviour specified in FDE-B-MAN-06 §1 (Configuration Guide). This screen
 * has NO dependency on xyflow — it is a standard form/accordion layout, so it
 * does not need to wait on the RTL spike (E3) to be built.
 *
 * Talks to the real backend endpoints already specified in FDE-F-LLD-02 §4:
 *   POST /personas        (create)
 *   GET  /personas         (list)
 *   PUT  /personas/{id}    (update)
 *   DELETE /personas/{id}  (delete)
 */

import { useState, useEffect, useCallback } from "react";

// ---------------------------------------------------------------------------
// Types — mirror the persona table schema from FDE-F-LLD-02 §2
// ---------------------------------------------------------------------------

interface ToolDefinition {
  id: string;
  name: string;
  description: string;
}

interface Persona {
  id?: string;
  name: string;
  roleIcon: string;
  systemPrompt: string;
  toolIds: string[];
  modelId: string;
  temperature: number;
}

interface PersonaBuilderProps {
  apiBaseUrl: string; // e.g. "https://localhost/api" — internal, never external
  availableTools: ToolDefinition[]; // fetched once at app load, not per-persona
  availableModels: { id: string; label: string }[]; // per REQ per FDE-E-SBB-29 — currently ONE model only
}

const EMPTY_PERSONA: Persona = {
  name: "",
  roleIcon: "🤖",
  systemPrompt: "",
  toolIds: [],
  temperature: 0.3,
  modelId: "",
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function PersonaBuilder({ apiBaseUrl, availableTools, availableModels }: PersonaBuilderProps) {
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [draft, setDraft] = useState<Persona>(EMPTY_PERSONA);
  const [openSection, setOpenSection] = useState<"identity" | "prompt" | "tools" | "model">("identity");
  const [testResult, setTestResult] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Load existing personas on mount — real fetch, real error handling
  const loadPersonas = useCallback(async () => {
    try {
      const res = await fetch(`${apiBaseUrl}/personas`, {
        headers: { Authorization: `Bearer ${getStoredToken()}` },
      });
      if (!res.ok) throw new Error(`Failed to load personas: ${res.status}`);
      const data: Persona[] = await res.json();
      setPersonas(data);
    } catch (err) {
      // Deliberately visible failure, not swallowed — per the project's
      // "no silent failure" discipline established throughout the SBBs
      console.error("PersonaBuilder: failed to load personas", err);
    }
  }, [apiBaseUrl]);

  useEffect(() => {
    loadPersonas();
  }, [loadPersonas]);

  async function savePersona() {
    setSaveError(null);
    if (!draft.name.trim()) {
      setSaveError("Agent name is required.");
      return;
    }
    if (!draft.modelId) {
      setSaveError("A model must be selected before saving.");
      return;
    }
    try {
      const method = draft.id ? "PUT" : "POST";
      const url = draft.id ? `${apiBaseUrl}/personas/${draft.id}` : `${apiBaseUrl}/personas`;
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getStoredToken()}`,
        },
        body: JSON.stringify(draft),
      });
      if (!res.ok) throw new Error(`Save failed: ${res.status}`);
      const saved: Persona = await res.json();
      setDraft(saved);
      await loadPersonas();
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Unknown error saving persona.");
    }
  }

  async function testPersona() {
    if (!draft.id) {
      setTestResult("Save the persona before testing it.");
      return;
    }
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch(`${apiBaseUrl}/personas/${draft.id}/test`, {
        method: "POST",
        headers: { Authorization: `Bearer ${getStoredToken()}` },
      });
      if (!res.ok) throw new Error(`Test call failed: ${res.status}`);
      const data = await res.json();
      setTestResult(data.response ?? "(empty response)");
    } catch (err) {
      setTestResult(`Error: ${err instanceof Error ? err.message : "unknown"}`);
    } finally {
      setTesting(false);
    }
  }

  function toggleTool(toolId: string) {
    setDraft((prev) => ({
      ...prev,
      toolIds: prev.toolIds.includes(toolId)
        ? prev.toolIds.filter((t) => t !== toolId)
        : [...prev.toolIds, toolId],
    }));
  }

  return (
    <div className="persona-builder" data-testid="persona-builder">
      <h2>Persona Builder</h2>

      <PersonaList personas={personas} onSelect={setDraft} />

      <div className="accordion">
        <AccordionSection
          title="Header Identity"
          isOpen={openSection === "identity"}
          onToggle={() => setOpenSection("identity")}
        >
          {/* bdi = bidirectional isolation, required for mixed-direction
              agent names per FDE-E-SBB-22 §3 */}
          <label htmlFor="persona-name">Agent Name</label>
          <input
            id="persona-name"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            dir="auto"
          />
          <bdi>{draft.name || "(unnamed)"}</bdi>
        </AccordionSection>

        <AccordionSection
          title="System Prompt"
          isOpen={openSection === "prompt"}
          onToggle={() => setOpenSection("prompt")}
        >
          <textarea
            className="monospace"
            rows={10}
            value={draft.systemPrompt}
            onChange={(e) => setDraft({ ...draft, systemPrompt: e.target.value })}
            placeholder="e.g. You are a Compliance Checker. You MUST NOT approve any transaction above {threshold} without human sign-off..."
          />
        </AccordionSection>

        <AccordionSection
          title="Tool Assignment"
          isOpen={openSection === "tools"}
          onToggle={() => setOpenSection("tools")}
        >
          <div className="tool-grid">
            {availableTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                className={`tool-card ${draft.toolIds.includes(tool.id) ? "enabled" : ""}`}
                onClick={() => toggleTool(tool.id)}
                aria-pressed={draft.toolIds.includes(tool.id)}
              >
                {tool.name}
              </button>
            ))}
          </div>
        </AccordionSection>

        <AccordionSection
          title="Model Selection"
          isOpen={openSection === "model"}
          onToggle={() => setOpenSection("model")}
        >
          <select
            value={draft.modelId}
            onChange={(e) => setDraft({ ...draft, modelId: e.target.value })}
          >
            <option value="">Select a model...</option>
            {availableModels.map((m) => (
              <option key={m.id} value={m.id}>{m.label}</option>
            ))}
          </select>
          {availableModels.length === 1 && (
            <p className="hint">
              Only one model is currently available per engagement (VRAM budget,
              FDE-E-SBB-29 §3) — multi-model selection is not yet supported.
            </p>
          )}

          <label htmlFor="temperature">Temperature: {draft.temperature.toFixed(2)}</label>
          <input
            id="temperature"
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={draft.temperature}
            onChange={(e) => setDraft({ ...draft, temperature: parseFloat(e.target.value) })}
          />
        </AccordionSection>
      </div>

      {saveError && <div className="error-banner" role="alert">{saveError}</div>}

      <div className="actions">
        <button onClick={savePersona}>Save Persona</button>
        <button onClick={testPersona} disabled={testing || !draft.id}>
          {testing ? "Testing..." : "Test Persona"}
        </button>
      </div>

      {testResult && (
        <div className="test-result" data-testid="test-result">
          <strong>Test Response:</strong>
          <p dir="auto">{testResult}</p>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Small subcomponents
// ---------------------------------------------------------------------------

function PersonaList({ personas, onSelect }: { personas: Persona[]; onSelect: (p: Persona) => void }) {
  if (personas.length === 0) {
    return <p className="empty-state">No personas yet. Configure one below.</p>;
  }
  return (
    <ul className="persona-list">
      {personas.map((p) => (
        <li key={p.id}>
          <button type="button" onClick={() => onSelect(p)}>
            {p.roleIcon} <bdi>{p.name}</bdi>
          </button>
        </li>
      ))}
    </ul>
  );
}

function AccordionSection({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="accordion-section">
      <button
        type="button"
        className="accordion-header"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        {title}
      </button>
      {isOpen && <div className="accordion-body">{children}</div>}
    </section>
  );
}

function getStoredToken(): string {
  // Real implementation reads the Keycloak-issued JWT from secure storage,
  // per the offline JWKS validation pattern in FDE-E-SBB-12.
  return sessionStorage.getItem("fde_access_token") ?? "";
}
