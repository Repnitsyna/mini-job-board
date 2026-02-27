import { useEffect, useState } from "react";

export default function JobModal({ job, onClose }) {
  const [step, setStep] = useState("details"); 
  const [form, setForm] = useState({
    name: "",
    email: "",
    portfolio: "",
    message: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  function onOverlayClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function submit(e) {
    e.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim();
    const portfolio = form.portfolio.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setError("Please fill in Name, Email and Message.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email.");
      return;
    }


    if (portfolio && !portfolio.startsWith("http://") && !portfolio.startsWith("https://")) {
      setError("Portfolio link should start with http:// or https://");
      return;
    }

    setStep("success");
  }

  return (
    <div className="modalOverlay" onMouseDown={onOverlayClick}>
      <div className="modal">
        {}
        <div className="modal__header">
          <div>
            <h3 className="modal__title">{job.title}</h3>
            <div className="modal__meta">
              {job.company} • {job.location} • {job.level}
            </div>
          </div>

          <button className="btn" onClick={onClose}>
            Close
          </button>
        </div>

        {}
        <div className="modal__body">
          {step === "details" ? (
            <>
              <div>
                <div style={{ fontWeight: 800, marginBottom: 6 }}>About the role</div>
                <div className="subtle">
                  This is a demo job description. Next step we can make it data-driven per job:
                  responsibilities, stack, salary range, and benefits.
                </div>
              </div>

              <div>
                <div style={{ fontWeight: 800, marginBottom: 6 }}>Requirements</div>
                <ul className="list">
                  <li>Strong HTML/CSS and responsive layouts</li>
                  <li>JavaScript fundamentals (ES6+)</li>
                  <li>React basics: components, state, props</li>
                  <li>Clean code and Git workflow</li>
                </ul>
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <span className="badge">Tip: Press Esc to close</span>
                <span className="badge">Demo: no real backend</span>
              </div>
            </>
          ) : null}

          {step === "apply" ? (
            <>
              <div>
                <div style={{ fontWeight: 800, marginBottom: 6 }}>Apply for this job</div>
                <div className="subtle">
                  Fill the form below. This is a mock submission (no server).
                </div>
              </div>

              <form onSubmit={submit} className="form">
                <div className="form__grid">
                  <label className="label">
                    Name *
                    <input
                      className="input"
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder="Your name"
                    />
                  </label>

                  <label className="label">
                    Email *
                    <input
                      className="input"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="you@example.com"
                    />
                  </label>

                  <label className="label" style={{ gridColumn: "1 / -1" }}>
                    Portfolio link (optional)
                    <input
                      className="input"
                      value={form.portfolio}
                      onChange={(e) => updateField("portfolio", e.target.value)}
                      placeholder="https://your-portfolio.com"
                    />
                  </label>

                  <label className="label" style={{ gridColumn: "1 / -1" }}>
                    Message *
                    <textarea
                      className="input"
                      style={{ minHeight: 110, resize: "vertical" }}
                      value={form.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder="A short message to the hiring team..."
                    />
                  </label>
                </div>

                {error ? <div className="error">{error}</div> : null}

                <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                  <button
                    className="btn"
                    type="button"
                    onClick={() => {
                      setError("");
                      setStep("details");
                    }}
                  >
                    Back
                  </button>

                  <button className="btn btn--primary" type="submit">
                    Send application
                  </button>
                </div>
              </form>
            </>
          ) : null}

          {step === "success" ? (
            <>
              <div style={{ fontWeight: 900, fontSize: 18 }}>Application sent ✅</div>
              <div className="subtle">
                We saved your input locally in UI state only (demo). In a real app we’d send it to
                an API.
              </div>

              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <button className="btn btn--primary" onClick={onClose}>
                  Close
                </button>
              </div>
            </>
          ) : null}
        </div>

        {/* Footer */}
        <div className="modal__footer">
          {step === "details" ? (
            <>
              <button className="btn btn--primary" onClick={() => setStep("apply")}>
                Apply
              </button>
              <button className="btn" onClick={onClose}>
                Cancel
              </button>
            </>
          ) : null}

          {step === "apply" ? (
            <>
              <span className="badge">Fields marked * are required</span>
            </>
          ) : null}

          {step === "success" ? (
            <>
              <span className="badge">Thank you</span>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}