"use client";

import { useState } from "react";
import { SAMPLE_CLIENTS } from "./preview-data";

interface CaseTrackerPreviewProps {
  mode: "sample" | "modal";
  query?: string;
  selectedIndex?: number | null;
}

export function CaseTrackerPreview({
  mode,
  query: controlledQuery,
  selectedIndex: controlledIndex,
}: CaseTrackerPreviewProps) {
  const [localQuery, setLocalQuery] = useState("");
  const [localSelected, setLocalSelected] = useState<number | null>(null);

  const isSample = mode === "sample";
  const query = isSample ? (controlledQuery ?? "") : localQuery;
  const selectedIndex = isSample ? (controlledIndex ?? null) : localSelected;
  const selectedClient =
    selectedIndex !== null ? SAMPLE_CLIENTS[selectedIndex] : undefined;

  const filtered = SAMPLE_CLIENTS.map((client, index) => ({
    client,
    index,
  })).filter(({ client }) =>
    client.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div
      className={`pf-sandbox pf-app-case-tracker ${
        isSample ? "is-sample" : "is-modal"
      }`}
    >
      <div className="pf-mini-nav" aria-hidden={isSample || undefined}>
        <b>CaseTracker</b>
        <span>Dashboard</span>
        <span>Cases</span>
        <strong>Clients</strong>
        <span>Hearings</span>
      </div>

      <div className="pf-case-main">
        {selectedClient ? (
          <div>
            <button
              type="button"
              className="pf-link-back"
              onClick={() => {
                setLocalSelected(null);
                setLocalQuery("");
              }}
            >
              ← All clients
            </button>
            <h4>{selectedClient.name}</h4>
            <small>{selectedClient.category}</small>
            <h5>Open cases</h5>
            <div className="pf-records">
              {selectedClient.cases.map((c) => (
                <div key={c.title} className="pf-record pf-case-row">
                  <b>{c.title}</b>
                  <em>{c.status}</em>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <h4>Clients</h4>
            <input
              type="search"
              aria-label="Search fictional clients"
              placeholder="Search clients…"
              autoComplete="off"
              value={query}
              onChange={(e) => setLocalQuery(e.target.value)}
            />
            <div className="pf-records">
              {filtered.length > 0 ? (
                filtered.map(({ client, index }) => (
                  <button
                    key={client.name}
                    type="button"
                    className="pf-record"
                    onClick={() => setLocalSelected(index)}
                  >
                    <b>{client.name}</b>
                    <span>{client.category}</span>
                    <em>{client.cases.length} open</em>
                    <strong>View →</strong>
                  </button>
                ))
              ) : (
                <p style={{ padding: "1em", color: "#586373" }}>
                  No matching clients
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
