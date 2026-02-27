import { useEffect, useMemo, useState } from "react";
import JobModal from "./JobModal";
const STORAGE_KEY = "miniJobBoard:favorites";

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function JobList() {
  const [jobs, setJobs] = useState([
    { id: 1, title: "Frontend Developer", company: "Google", location: "Remote", level: "Mid" },
    { id: 2, title: "React Developer", company: "Meta", location: "New York", level: "Senior" },
    { id: 3, title: "UI Engineer", company: "Apple", location: "Cupertino", level: "Junior" },
  ]);

  const [search, setSearch] = useState("");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sort, setSort] = useState("newest");
const [selectedJob, setSelectedJob] = useState(null);
  const [favorites, setFavorites] = useState(() => loadFavorites());

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    level: "Junior",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  function removeJob(id) {
    setJobs((prev) => prev.filter((job) => job.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
  }

  function toggleFavorite(id) {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  }

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function addJob(e) {
    e.preventDefault();
    setError("");

    const title = form.title.trim();
    const company = form.company.trim();
    const location = form.location.trim();

    if (!title || !company || !location) {
      setError("Please fill in Title, Company and Location.");
      return;
    }

    const newJob = {
      id: Date.now(),
      title,
      company,
      location,
      level: form.level,
    };

    setJobs((prev) => [newJob, ...prev]);
    setForm({ title: "", company: "", location: "", level: "Junior" });
  }

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();

    let list = jobs;

    if (onlyFavorites) {
      list = list.filter((job) => favorites.includes(job.id));
    }

    if (q) {
      list = list.filter((job) => {
        const hay = `${job.title} ${job.company} ${job.location} ${job.level}`.toLowerCase();
        return hay.includes(q);
      });
    }


    list = [...list];

    if (sort === "company") {
      list.sort((a, b) => a.company.localeCompare(b.company));
    }

    if (sort === "level") {
      const order = { Junior: 1, Mid: 2, Senior: 3 };
      list.sort((a, b) => order[a.level] - order[b.level]);
    }

    if (sort === "newest") {
      list.sort((a, b) => b.id - a.id);
    }

    return list;
  }, [jobs, search, onlyFavorites, favorites, sort]);

  return (
    <main className="container">
      {}
      <div className="card toolbar">
        <input
          className="input"
          type="text"
          placeholder="Search by job title, company, level, location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Sort: Newest</option>
          <option value="company">Sort: Company A→Z</option>
          <option value="level">Sort: Level (J→M→S)</option>
        </select>

        <span className="badge">Results: {filteredJobs.length}</span>
        <span className="badge">Favorites: {favorites.length}</span>

        <button
          className={`btn ${onlyFavorites ? "btn--primary" : ""}`}
          onClick={() => setOnlyFavorites((v) => !v)}
        >
          {onlyFavorites ? "Only favorites ✓" : "Only favorites"}
        </button>

        <button className="btn" onClick={() => setSearch("")}>
          Clear
        </button>
      </div>

      {}
      <div className="card form">
        <div className="row">
          <div>
            <div style={{ fontWeight: 800 }}>Add a job</div>
            <div className="subtle">Quickly create a new listing.</div>
          </div>
        </div>

        <div className="divider" />

        <form onSubmit={addJob}>
          <div className="form__grid">
            <label className="label">
              Title
              <input
                className="input"
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
                placeholder="e.g. Frontend Developer"
              />
            </label>

            <label className="label">
              Company
              <input
                className="input"
                value={form.company}
                onChange={(e) => updateField("company", e.target.value)}
                placeholder="e.g. Netflix"
              />
            </label>

            <label className="label">
              Location
              <input
                className="input"
                value={form.location}
                onChange={(e) => updateField("location", e.target.value)}
                placeholder="e.g. Remote / London / Berlin"
              />
            </label>

            <label className="label">
              Level
              <select
                className="select"
                value={form.level}
                onChange={(e) => updateField("level", e.target.value)}
              >
                <option>Junior</option>
                <option>Mid</option>
                <option>Senior</option>
              </select>
            </label>
          </div>

          {error ? <div className="error">{error}</div> : null}

          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <button className="btn btn--primary" type="submit">
              Add job
            </button>

            <button
              className="btn"
              type="button"
              onClick={() => {
                setForm({ title: "", company: "", location: "", level: "Junior" });
                setError("");
              }}
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {}
      {filteredJobs.length === 0 ? (
        <div className="empty">
          {onlyFavorites
            ? "No favorites yet. Click the heart to save jobs."
            : "No jobs found. Try another query (e.g. “Remote”, “Junior”, “Meta”)."}
        </div>
      ) : (
        <div className="grid">
          {filteredJobs.map((job) => {
            const isFav = favorites.includes(job.id);

            return (
              <article className="card job" key={job.id}>
                <div className="job__top">
                  <div>
                    <h3 className="job__title">{job.title}</h3>
                    <div className="job__meta">
                      {job.company} • {job.location} • {job.level}
                    </div>
                  </div>
<div className="job__actions">
  <button className="btn" onClick={() => setSelectedJob(job)}>
    View
  </button>

  <button className="btn" onClick={() => toggleFavorite(job.id)}>
    {isFav ? "♥ Saved" : "♡ Save"}
  </button>

  <button className="btn" onClick={() => removeJob(job.id)}>
    Remove
  </button>
</div>
                </div>
              </article>
            );
          })}
        </div>
      )}
      {selectedJob ? (
  <JobModal
    job={selectedJob}
    onClose={() => setSelectedJob(null)}
  />
) : null}
    </main>
  );
}