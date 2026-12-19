import React, { useState, useMemo } from "react";

// ── Palette (two-partner identity: teal + clay on warm stone) ──
const C = {
  bg: "#EDEEEA",
  surface: "#FBFBF9",
  ink: "#1C1F1D",
  muted: "#6B716D",
  hair: "#DEDFDA",
  aDark: "#2B4DFF", // Simon · blu elettrico fluo
  aSoft: "#E4E9FF",
  bDark: "#FF1FA3", // Minix · fucsia fluo
  bSoft: "#FFE3F2",
};

const eur = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// Parse "2000", "2000,50", "2.000,50" → number
function parseNum(raw) {
  if (raw == null) return 0;
  let s = String(raw).trim();
  if (!s) return 0;
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
  s = s.replace(/[^0-9.]/g, "");
  const parts = s.split(".");
  if (parts.length > 2) s = parts[0] + "." + parts.slice(1).join("");
  const n = parseFloat(s);
  return isNaN(n) ? 0 : n;
}

let nextId = 1;

export default function App() {
  const [nameA, setNameA] = useState("Simon");
  const [nameB, setNameB] = useState("Minix");
  const [salA, setSalA] = useState("");
  const [salB, setSalB] = useState("");

  const [expLabel, setExpLabel] = useState("");
  const [expAmount, setExpAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const a = parseNum(salA);
  const b = parseNum(salB);
  const total = a + b;
  const ready = total > 0;

  // Percentuali arrotondate: una per eccesso, l'altra per difetto, somma sempre 100
  const pctA = ready ? Math.round((a / total) * 100) : 50;
  const pctB = ready ? 100 - pctA : 50;

  const quick = parseNum(expAmount);
  const quickA = (quick * pctA) / 100;
  const quickB = (quick * pctB) / 100;

  const totals = useMemo(() => {
    return expenses.reduce(
      (acc, e) => {
        acc.sum += e.amount;
        acc.a += (e.amount * pctA) / 100;
        acc.b += (e.amount * pctB) / 100;
        return acc;
      },
      { sum: 0, a: 0, b: 0 }
    );
  }, [expenses, pctA, pctB]);

  function addExpense() {
    if (quick <= 0) return;
    setExpenses((prev) => [
      ...prev,
      { id: nextId++, label: expLabel.trim() || "Spesa", amount: quick },
    ]);
    setExpLabel("");
    setExpAmount("");
  }

  function removeExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <div style={{ minHeight: "100%", background: C.bg, color: C.ink }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        .serif { font-family: 'Instrument Serif', Georgia, serif; }
        .ui { font-family: 'Inter', system-ui, sans-serif; }
        .tab { font-variant-numeric: tabular-nums; }
        input:focus-visible { outline: 2px solid ${C.aDark}; outline-offset: 2px; }
        .bar-seg { transition: width .55s cubic-bezier(.4,0,.2,1); }
        @media (prefers-reduced-motion: reduce){ .bar-seg{ transition:none } }
        .lift { transition: transform .15s ease, box-shadow .15s ease; }
        .lift:active { transform: scale(.98); }
      `}</style>

      <div
        className="ui"
        style={{ maxWidth: 680, margin: "0 auto", padding: "40px 20px 64px" }}
      >
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div
            style={{
              fontSize: 12,
              letterSpacing: ".14em",
              textTransform: "uppercase",
              color: C.muted,
              fontWeight: 600,
            }}
          >
            Spese di casa · equilibrio
          </div>
          <h1
            className="serif"
            style={{ fontSize: 44, lineHeight: 1.05, margin: "8px 0 6px", fontWeight: 400 }}
          >
            Dividere in proporzione,
            <br />
            non a metà.
          </h1>
          <p style={{ color: C.muted, fontSize: 15, margin: 0, maxWidth: 460 }}>
            Inserisci i due stipendi: chi guadagna di più contribuisce di più,
            così ognuno sente lo stesso peso.
          </p>
        </div>

        {/* Salaries */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <SalaryCard
            name={nameA}
            onName={setNameA}
            value={salA}
            onValue={setSalA}
            accent={C.aDark}
            soft={C.aSoft}
          />
          <SalaryCard
            name={nameB}
            onName={setNameB}
            value={salB}
            onValue={setSalB}
            accent={C.bDark}
            soft={C.bSoft}
          />
        </div>

        {/* Balance bar */}
        <div
          style={{
            background: C.surface,
            border: `1px solid ${C.hair}`,
            borderRadius: 18,
            padding: 22,
            marginTop: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: 16,
            }}
          >
            <span style={{ fontSize: 13, color: C.muted, fontWeight: 500 }}>
              La quota di equilibrio
            </span>
            {ready ? (
              <span className="tab" style={{ fontSize: 13, color: C.muted }}>
                totale {eur.format(total)}/mese
              </span>
            ) : (
              <span style={{ fontSize: 13, color: C.muted }}>in attesa dei dati</span>
            )}
          </div>

          {/* the bar */}
          <div
            style={{
              display: "flex",
              height: 56,
              borderRadius: 12,
              overflow: "hidden",
              background: C.hair,
            }}
          >
            <div
              className="bar-seg"
              style={{
                width: `${pctA}%`,
                background: C.aDark,
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                paddingLeft: 14,
                minWidth: pctA > 0 ? 2 : 0,
              }}
            >
              {ready && pctA >= 16 && (
                <span className="serif tab" style={{ color: "#fff", fontSize: 26 }}>
                  {pctA.toFixed(0)}%
                </span>
              )}
            </div>
            <div
              className="bar-seg"
              style={{
                width: `${pctB}%`,
                background: C.bDark,
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: 14,
                minWidth: pctB > 0 ? 2 : 0,
              }}
            >
              {ready && pctB >= 16 && (
                <span className="serif tab" style={{ color: "#fff", fontSize: 26 }}>
                  {pctB.toFixed(0)}%
                </span>
              )}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 12,
              fontSize: 14,
            }}
          >
            <Legend dot={C.aDark} label={nameA} pct={ready ? pctA : null} />
            <Legend dot={C.bDark} label={nameB} pct={ready ? pctB : null} right />
          </div>
        </div>

        {/* Expense splitter */}
        <div style={{ marginTop: 32 }}>
          <h2 className="serif" style={{ fontSize: 26, margin: "0 0 4px", fontWeight: 400 }}>
            Dividi una spesa
          </h2>
          <p style={{ color: C.muted, fontSize: 14, margin: "0 0 16px" }}>
            Scrivi l'importo e vedi subito quanto tocca a ciascuno.
          </p>

          <div
            style={{
              background: C.surface,
              border: `1px solid ${C.hair}`,
              borderRadius: 18,
              padding: 20,
            }}
          >
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <input
                className="ui"
                placeholder="Descrizione (es. affitto, spesa…)"
                value={expLabel}
                onChange={(e) => setExpLabel(e.target.value)}
                style={inputStyle(C, { flex: "2 1 180px" })}
              />
              <input
                className="ui tab"
                inputMode="decimal"
                placeholder="0,00 €"
                value={expAmount}
                onChange={(e) => setExpAmount(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addExpense()}
                style={inputStyle(C, { flex: "1 1 110px" })}
              />
            </div>

            {/* live preview */}
            {quick > 0 && (
              <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
                <SplitChip name={nameA} amount={quickA} accent={C.aDark} soft={C.aSoft} />
                <SplitChip name={nameB} amount={quickB} accent={C.bDark} soft={C.bSoft} />
              </div>
            )}

            <button
              className="ui lift"
              onClick={addExpense}
              disabled={quick <= 0}
              style={{
                marginTop: 14,
                width: "100%",
                padding: "12px 16px",
                borderRadius: 12,
                border: "none",
                background: quick > 0 ? C.ink : C.hair,
                color: quick > 0 ? "#fff" : C.muted,
                fontSize: 15,
                fontWeight: 600,
                cursor: quick > 0 ? "pointer" : "default",
              }}
            >
              Aggiungi alla lista
            </button>
          </div>

          {/* list */}
          {expenses.length > 0 && (
            <div style={{ marginTop: 16 }}>
              {expenses.map((e) => {
                const sA = (e.amount * pctA) / 100;
                const sB = (e.amount * pctB) / 100;
                return (
                  <div
                    key={e.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 14px",
                      background: C.surface,
                      border: `1px solid ${C.hair}`,
                      borderRadius: 12,
                      marginBottom: 8,
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 600,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {e.label}
                      </div>
                      <div className="tab" style={{ fontSize: 12, color: C.muted }}>
                        {eur.format(e.amount)}
                      </div>
                    </div>
                    <div className="tab" style={{ textAlign: "right", fontSize: 13 }}>
                      <span style={{ color: C.aDark, fontWeight: 600 }}>
                        {eur.format(sA)}
                      </span>
                      <span style={{ color: C.muted, margin: "0 6px" }}>·</span>
                      <span style={{ color: C.bDark, fontWeight: 600 }}>
                        {eur.format(sB)}
                      </span>
                    </div>
                    <button
                      onClick={() => removeExpense(e.id)}
                      aria-label="Rimuovi"
                      className="lift"
                      style={{
                        border: "none",
                        background: "transparent",
                        color: C.muted,
                        fontSize: 18,
                        cursor: "pointer",
                        lineHeight: 1,
                        padding: 4,
                      }}
                    >
                      ×
                    </button>
                  </div>
                );
              })}

              {/* grand total */}
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  marginTop: 14,
                  paddingTop: 16,
                  borderTop: `1px solid ${C.hair}`,
                }}
              >
                <TotalCard
                  name={nameA}
                  amount={totals.a}
                  accent={C.aDark}
                  soft={C.aSoft}
                />
                <TotalCard
                  name={nameB}
                  amount={totals.b}
                  accent={C.bDark}
                  soft={C.bSoft}
                />
              </div>
              <div
                className="tab"
                style={{ textAlign: "center", color: C.muted, fontSize: 13, marginTop: 10 }}
              >
                Totale spese: {eur.format(totals.sum)}
              </div>
              <div
                className="tab"
                style={{ textAlign: "center", fontSize: 13, marginTop: 4 }}
              >
                <span style={{ color: C.muted }}>Minix risparmia </span>
                <span style={{ color: "#2E8B57", fontWeight: 600 }}>
                  {eur.format(totals.sum / 2 - totals.b)}
                </span>
                <span style={{ color: C.muted }}> rispetto al 50/50</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SalaryCard({ name, onName, value, onValue, accent, soft }) {
  return (
    <div
      style={{
        background: C.surface,
        border: `1px solid ${C.hair}`,
        borderRadius: 18,
        padding: 18,
        borderTop: `3px solid ${accent}`,
      }}
    >
      <input
        value={name}
        onChange={(e) => onName(e.target.value)}
        aria-label="Nome"
        style={{
          width: "100%",
          border: "none",
          background: "transparent",
          color: accent,
          fontWeight: 600,
          fontSize: 14,
          padding: 0,
          marginBottom: 12,
        }}
      />
      <div style={{ position: "relative" }}>
        <input
          className="tab"
          inputMode="decimal"
          placeholder="0"
          value={value}
          onChange={(e) => onValue(e.target.value)}
          style={{
            width: "100%",
            border: "none",
            background: soft,
            borderRadius: 10,
            padding: "12px 36px 12px 14px",
            fontSize: 22,
            fontWeight: 600,
            color: C.ink,
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        />
        <span
          style={{
            position: "absolute",
            right: 14,
            top: "50%",
            transform: "translateY(-50%)",
            color: C.muted,
            fontSize: 16,
          }}
        >
          €
        </span>
      </div>
      <div style={{ fontSize: 11, color: C.muted, marginTop: 6 }}>
        reddito netto / mese
      </div>
    </div>
  );
}

function Legend({ dot, label, pct, right }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 7,
        flexDirection: right ? "row-reverse" : "row",
        textAlign: right ? "right" : "left",
      }}
    >
      <span style={{ width: 9, height: 9, borderRadius: 9, background: dot }} />
      <span style={{ color: C.muted }}>
        {label}
        {pct != null && (
          <span className="tab" style={{ color: C.ink, fontWeight: 600 }}>
            {" "}
            {pct}%
          </span>
        )}
      </span>
    </div>
  );
}

function SplitChip({ name, amount, accent, soft }) {
  return (
    <div
      style={{
        flex: 1,
        background: soft,
        borderRadius: 12,
        padding: "12px 14px",
      }}
    >
      <div style={{ fontSize: 12, color: accent, fontWeight: 600, marginBottom: 2 }}>
        {name}
      </div>
      <div className="serif tab" style={{ fontSize: 24, color: C.ink }}>
        {eur.format(amount)}
      </div>
    </div>
  );
}

function TotalCard({ name, amount, accent, soft }) {
  return (
    <div
      style={{
        flex: 1,
        background: soft,
        borderRadius: 14,
        padding: "16px 16px",
        borderLeft: `3px solid ${accent}`,
      }}
    >
      <div style={{ fontSize: 12, color: accent, fontWeight: 600 }}>
        {name} deve
      </div>
      <div className="serif tab" style={{ fontSize: 30, color: C.ink, marginTop: 2 }}>
        {eur.format(amount)}
      </div>
    </div>
  );
}

function inputStyle(C, extra = {}) {
  return {
    border: `1px solid ${C.hair}`,
    background: "#fff",
    borderRadius: 10,
    padding: "11px 13px",
    fontSize: 15,
    color: C.ink,
    fontFamily: "Inter, system-ui, sans-serif",
    ...extra,
  };
}
