import React, { useMemo, useState } from "react";

// Interactive Backend Prompt Generator
// Tip: Just change defaults or add more options below to customize for your workflow.

const STACKS = [
  "Java + Spring Boot",
  "Node.js + Express",
  "Python + Django",
  "Python + Flask",
  "Go + Gin",
  "PHP + Laravel",
  "Kotlin + Spring Boot",
  "Rust + Actix",
];

const DATABASES = [
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "SQLite",
  "Oracle",
  "Redis",
  "Cassandra",
  "DynamoDB",
  "Firebase",
];

const FEATURES = [
  "CRUD API",
  "JWT authentication",
  "OAuth2 authentication",
  "File upload",
  "CSV import/export",
  "External API integration",
  "Payment gateway integration",
  "Real-time chat / WebSockets",
  "Event streaming / Kafka",
  "Microservices communication",
];

const EXTRAS = [
  "Include authentication",
  "Add logging & error handling",
  "Role-based access control",
  "Use pagination",
  "Secure endpoints with API keys",
  "Generate API documentation",
  "Cache responses",
  "Deploy with Docker",
  "Include unit tests",
];

const PRESETS = [
  {
    label: "Spring Boot + MySQL CRUD",
    stack: "Java + Spring Boot",
    db: "MySQL",
    feature: "CRUD API",
    extras: ["Include authentication", "Add logging & error handling", "Generate API documentation"],
  },
  {
    label: "Node + Postgres JWT",
    stack: "Node.js + Express",
    db: "PostgreSQL",
    feature: "JWT authentication",
    extras: ["Add logging & error handling", "Include unit tests"],
  },
  {
    label: "Django + S3 Uploads",
    stack: "Python + Django",
    db: "PostgreSQL",
    feature: "File upload",
    extras: ["Secure endpoints with API keys", "Generate API documentation"],
  },
  {
    label: "Kafka Microservices (Spring)",
    stack: "Java + Spring Boot",
    db: "MongoDB",
    feature: "Event streaming / Kafka",
    extras: ["Add logging & error handling", "Deploy with Docker"],
  },
];

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-2xl border px-2 py-0.5 text-xs font-medium shadow-sm">
      {children}
    </span>
  );
}

function SectionTitle({ children }) {
  return <h2 className="text-lg font-semibold mb-2">{children}</h2>;
}

export default function PromptGenerator() {
  const [stack, setStack] = useState(STACKS[0]);
  const [db, setDb] = useState(DATABASES[0]);
  const [feature, setFeature] = useState(FEATURES[0]);
  const [extras, setExtras] = useState(["Add logging & error handling"]);

  const [entityName, setEntityName] = useState("Employee");
  const [fields, setFields] = useState("id (UUID), name (string), email (string unique), department (string)");
  const [constraints, setConstraints] = useState("Use layered architecture (controller -> service -> repository). Apply DTOs + validation. Handle errors centrally. Return proper HTTP status codes.");
  const [security, setSecurity] = useState("JWT auth, password hashing (BCrypt/Argon2), CORS config, input validation");
  const [perf, setPerf] = useState("P95 < 150ms for read endpoints, < 300ms for writes; handle 1k RPM");
  const [context, setContext] = useState("This API backs a React admin dashboard. Provide Postman collection and minimal seed data.");
  const [externalAPI, setExternalAPI] = useState("");

  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  const toggleExtra = (x) => {
    setExtras((prev) =>
      prev.includes(x) ? prev.filter((e) => e !== x) : [...prev, x]
    );
  };

  const applyPreset = (p) => {
    setStack(p.stack);
    setDb(p.db);
    setFeature(p.feature);
    setExtras(p.extras);
  };

  const generatedPrompt = useMemo(() => {
    const lines = [];

    lines.push(`Act like a senior backend engineer. Build a ${stack} service.`);
    lines.push(`Primary feature: ${feature}.`);
    lines.push(`Database: ${db}.`);

    if (entityName) {
      lines.push(`Domain entity: \`${entityName}\`.`);
    }

    if (fields) {
      lines.push(`Fields: ${fields}.`);
    }

    if (externalAPI && feature.toLowerCase().includes("external")) {
      lines.push(`Integrate with external API: ${externalAPI}.`);
    }

    if (extras.length) {
      lines.push(`Extra requirements: ${extras.join(", ")}.`);
    }

    if (security) {
      lines.push(`Security: ${security}.`);
    }

    if (constraints) {
      lines.push(`Architecture & constraints: ${constraints}.`);
    }

    if (perf) {
      lines.push(`Performance SLOs: ${perf}.`);
    }

    if (context) {
      lines.push(`Context: ${context}.`);
    }

    lines.push(
      "Deliverables: production-ready code with comments, configuration, and README; list of dependencies; sample .env (redacted); example curl/Postman requests; brief explanation of design trade-offs; and instructions to run locally (and with Docker if selected)."
    );

    lines.push(
      "Also include: input validation rules, response schemas, error examples, and simple seed data scripts."
    );

    return lines.join("\n");
  }, [stack, db, feature, entityName, fields, extras, security, constraints, perf, context, externalAPI]);

  const onGenerate = () => {
    setResult(generatedPrompt);
    setCopied(false);
  };

  const onCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      console.error("Copy failed", e);
    }
  };

  const onReset = () => {
    setStack(STACKS[0]);
    setDb(DATABASES[0]);
    setFeature(FEATURES[0]);
    setExtras(["Add logging & error handling"]);
    setEntityName("Employee");
    setFields("id (UUID), name (string), email (string unique), department (string)");
    setConstraints("Use layered architecture (controller -> service -> repository). Apply DTOs + validation. Handle errors centrally. Return proper HTTP status codes.");
    setSecurity("JWT auth, password hashing (BCrypt/Argon2), CORS config, input validation");
    setPerf("P95 < 150ms for read endpoints, < 300ms for writes; handle 1k RPM");
    setContext("This API backs a React admin dashboard. Provide Postman collection and minimal seed data.");
    setExternalAPI("");
    setResult("");
    setCopied(false);
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Interactive Backend Prompt Generator</h1>
            <p className="text-sm text-gray-600">Pick your stack, database, and features — get a professional prompt you can paste directly to the AI.</p>
          </div>
          <div className="flex gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => applyPreset(p)}
                className="rounded-2xl border bg-white px-3 py-1 text-sm shadow hover:shadow-md"
                title={`Apply preset: ${p.label}`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </header>

        {/* Builder Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Column 1 */}
          <div className="space-y-4">
            <SectionTitle>1) Language / Framework</SectionTitle>
            <select
              className="w-full rounded-2xl border bg-white p-3 shadow"
              value={stack}
              onChange={(e) => setStack(e.target.value)}
            >
              {STACKS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <SectionTitle>2) Database</SectionTitle>
            <select
              className="w-full rounded-2xl border bg-white p-3 shadow"
              value={db}
              onChange={(e) => setDb(e.target.value)}
            >
              {DATABASES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <SectionTitle>3) Feature / Task</SectionTitle>
            <select
              className="w-full rounded-2xl border bg-white p-3 shadow"
              value={feature}
              onChange={(e) => setFeature(e.target.value)}
            >
              {FEATURES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            {feature.toLowerCase().includes("external") && (
              <div>
                <label className="text-sm font-medium">External API (name + base URL)</label>
                <input
                  value={externalAPI}
                  onChange={(e) => setExternalAPI(e.target.value)}
                  placeholder="e.g., OpenWeatherMap (api.openweathermap.org)"
                  className="mt-1 w-full rounded-2xl border bg-white p-3 shadow"
                />
              </div>
            )}
          </div>

          {/* Column 2 */}
          <div className="space-y-4">
            <SectionTitle>4) Domain Modeling</SectionTitle>
            <div>
              <label className="text-sm font-medium">Entity / Aggregate Root</label>
              <input
                value={entityName}
                onChange={(e) => setEntityName(e.target.value)}
                placeholder="e.g., Employee, Order, Product"
                className="mt-1 w-full rounded-2xl border bg-white p-3 shadow"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Fields (with types & constraints)</label>
              <textarea
                value={fields}
                onChange={(e) => setFields(e.target.value)}
                rows={4}
                className="mt-1 w-full rounded-2xl border bg-white p-3 shadow"
              />
            </div>

            <SectionTitle>5) Extras</SectionTitle>
            <div className="grid grid-cols-1 gap-2">
              {EXTRAS.map((x) => (
                <label key={x} className="flex cursor-pointer items-center gap-2 rounded-xl border bg-white p-2 shadow">
                  <input
                    type="checkbox"
                    checked={extras.includes(x)}
                    onChange={() => toggleExtra(x)}
                    className="h-4 w-4"
                  />
                  <span className="text-sm">{x}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Column 3 */}
          <div className="space-y-4">
            <SectionTitle>6) Quality, Security & Context</SectionTitle>
            <div>
              <label className="text-sm font-medium">Security</label>
              <input
                value={security}
                onChange={(e) => setSecurity(e.target.value)}
                placeholder="e.g., JWT, OAuth2, OAuth scopes, CORS, validation"
                className="mt-1 w-full rounded-2xl border bg-white p-3 shadow"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Architecture & Constraints</label>
              <textarea
                value={constraints}
                onChange={(e) => setConstraints(e.target.value)}
                rows={3}
                className="mt-1 w-full rounded-2xl border bg-white p-3 shadow"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Performance SLOs</label>
              <input
                value={perf}
                onChange={(e) => setPerf(e.target.value)}
                className="mt-1 w-full rounded-2xl border bg-white p-3 shadow"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Project Context / Notes</label>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                rows={3}
                className="mt-1 w-full rounded-2xl border bg-white p-3 shadow"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button onClick={onGenerate} className="rounded-2xl bg-black px-4 py-2 text-white shadow hover:shadow-md">
            Generate Prompt
          </button>
          <button onClick={onCopy} className="rounded-2xl border px-4 py-2 shadow hover:shadow-md" disabled={!result}>
            {copied ? "Copied!" : "Copy to Clipboard"}
          </button>
          <button onClick={onReset} className="rounded-2xl border px-4 py-2 shadow hover:shadow-md">
            Reset
          </button>
          <div className="text-sm text-gray-600">Tip: Use presets for a quick start.</div>
        </div>

        {/* Output */}
        <div className="mt-6 rounded-2xl border bg-white p-4 shadow">
          <div className="mb-2 flex items-center justify-between">
            <SectionTitle>Generated Prompt</SectionTitle>
            <div className="flex gap-2">
              <Badge>{stack}</Badge>
              <Badge>{db}</Badge>
              <Badge>{feature}</Badge>
            </div>
          </div>

          <textarea
            readOnly
            value={result || generatedPrompt}
            className="h-64 w-full rounded-2xl border bg-gray-50 p-3 font-mono text-sm"
          />

          <p className="mt-3 text-xs text-gray-500">
            This text is auto-generated from your selections. Click <span className="font-medium">Generate Prompt</span> then <span className="font-medium">Copy</span> to paste it back into ChatGPT.
          </p>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-xs text-gray-500">
          Built for you — tailor the defaults to match your stack. Add more presets in code.
        </footer>
      </div>
    </div>
  );
}
