import { useCallback, useEffect, useMemo, useState } from "react";
import "./App.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const PAGE_SIZE = 12;

const CATEGORIES = [
  { value: "ELECTRONICS", label: "Electronics" },
  { value: "ID_CARDS", label: "ID cards" },
  { value: "BOOKS", label: "Books" },
  { value: "ACCESSORIES", label: "Accessories" },
  { value: "OTHER", label: "Other" },
];

const EMPTY_FORM = () => ({
  title: "",
  description: "",
  type: "LOST",
  category: "ELECTRONICS",
  location: "",
  occurredAt: getLocalDate(),
  contactNote: "",
});

function getLocalDate() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

async function apiRequest(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(options.headers || {}),
    },
  });

  let result;
  try {
    result = await response.json();
  } catch {
    result = {};
  }

  if (!response.ok) {
    const validationMessage = result.errors?.[0]?.message;
    throw new Error(
      result.message || result.error || validationMessage || "Something went wrong. Please try again."
    );
  }

  return result;
}

function formatCategory(value) {
  return CATEGORIES.find((category) => category.value === value)?.label || "Other";
}

function formatDate(value) {
  if (!value) return "Date not provided";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date not provided";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function artKind(title = "", category = "OTHER") {
  const text = title.toLowerCase();
  if (/charger|adapter|charging cable|usb cable/.test(text)) return "charger";
  if (/book|notebook|textbook|journal/.test(text)) return "book";
  if (category === "ID_CARDS") return "id";
  if (category === "ELECTRONICS") return "electronics";
  if (category === "ACCESSORIES") return "accessory";
  return "other";
}

function DefaultItemArt({ title, category }) {
  const kind = artKind(title, category);
  return (
    <div className={`default-art default-art-${kind}`} aria-label={`${kind} illustration`} role="img">
      <svg viewBox="0 0 320 220" aria-hidden="true">
        <defs>
          <linearGradient id="artGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#dceaff" stopOpacity="0.8" />
          </linearGradient>
          <filter id="artShadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#183766" floodOpacity="0.14" />
          </filter>
        </defs>
        <circle cx="160" cy="106" r="83" fill="url(#artGlow)" />
        <circle cx="65" cy="54" r="7" fill="#ffbd38" />
        <circle cx="258" cy="157" r="9" fill="#9bd9d2" />
        <path d="M47 164c22-20 42-20 59 0M216 48c16-14 31-13 46 2" fill="none" stroke="#c6dcff" strokeWidth="6" strokeLinecap="round" />
        {kind === "charger" && (
          <g filter="url(#artShadow)" strokeLinecap="round" strokeLinejoin="round">
            <path d="M130 75V52m24 23V52" stroke="#8494aa" strokeWidth="10" />
            <rect x="108" y="72" width="68" height="77" rx="17" fill="#fff" stroke="#bfd0e6" strokeWidth="5" />
            <path d="M142 90l-13 23h15l-8 19 25-29h-16l8-13" fill="#ffad27" />
            <path d="M142 149v17c0 17 13 25 27 25h18" fill="none" stroke="#8da2bd" strokeWidth="7" />
            <rect x="184" y="183" width="24" height="12" rx="6" fill="#ff9a35" />
          </g>
        )}
        {kind === "book" && (
          <g filter="url(#artShadow)" strokeLinejoin="round">
            <path d="M77 83c30-12 56-8 83 10v78c-26-18-53-22-83-10z" fill="#fff" stroke="#b8cbea" strokeWidth="5" />
            <path d="M243 83c-30-12-56-8-83 10v78c26-18 53-22 83-10z" fill="#fff" stroke="#b8cbea" strokeWidth="5" />
            <path d="M160 93v78" stroke="#ffae32" strokeWidth="6" />
            <path d="M97 105c17-5 34-2 48 6M97 124c17-5 34-2 48 6M222 105c-17-5-34-2-48 6M222 124c-17-5-34-2-48 6" fill="none" stroke="#8ca9d0" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}
        {kind === "id" && (
          <g filter="url(#artShadow)" strokeLinejoin="round">
            <rect x="81" y="58" width="158" height="111" rx="17" fill="#fff" stroke="#b9cce8" strokeWidth="5" />
            <rect x="81" y="58" width="158" height="29" rx="13" fill="#ffb63d" />
            <circle cx="123" cy="121" r="19" fill="#b9d6ff" />
            <path d="M94 157c5-17 16-25 29-25s24 8 29 25" fill="#8db5ec" />
            <path d="M169 112h49m-49 19h41m-41 18h32" stroke="#9bb0cd" strokeWidth="7" strokeLinecap="round" />
          </g>
        )}
        {kind === "electronics" && (
          <g filter="url(#artShadow)" strokeLinejoin="round">
            <rect x="107" y="43" width="82" height="139" rx="15" fill="#fff" stroke="#9cb7df" strokeWidth="6" />
            <rect x="116" y="57" width="64" height="105" rx="7" fill="#dcecff" />
            <circle cx="148" cy="172" r="4" fill="#7e9cc8" />
            <path d="M126 102l16 15 28-34" fill="none" stroke="#ffad31" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {kind === "accessory" && (
          <g filter="url(#artShadow)" strokeLinejoin="round">
            <path d="M106 91l13-28h64l15 28 14 86H91z" fill="#ffbd55" stroke="#d99a36" strokeWidth="5" />
            <path d="M126 89c0-26 11-40 25-40s25 14 25 40" fill="none" stroke="#8da4c6" strokeWidth="8" />
            <rect x="126" y="116" width="49" height="36" rx="9" fill="#fff2d7" stroke="#e2a94d" strokeWidth="4" />
            <path d="M150 126v15m-8-8h16" stroke="#e29a28" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}
        {kind === "other" && (
          <g filter="url(#artShadow)" strokeLinejoin="round">
            <path d="M105 88l55-30 55 30v78l-55 30-55-30z" fill="#fff" stroke="#a8c0e1" strokeWidth="5" />
            <path d="M105 88l55 31 55-31M160 119v77" fill="none" stroke="#a8c0e1" strokeWidth="5" />
            <path d="M145 143h30m-15-15v30" stroke="#ffad31" strokeWidth="8" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
}

function ItemVisual({ item }) {
  if (item.imageUrl) {
    return <img className="item-photo" src={item.imageUrl} alt={item.title} loading="lazy" />;
  }
  return <DefaultItemArt title={item.title} category={item.category} />;
}

function App() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: PAGE_SIZE, total: 0, pages: 1 });
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [health, setHealth] = useState("checking");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadItems = useCallback(async (requestedPage = page) => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ page: String(requestedPage), limit: String(PAGE_SIZE) });
      if (search.trim()) params.set("search", search.trim());
      if (typeFilter) params.set("type", typeFilter);
      if (categoryFilter) params.set("category", categoryFilter);
      if (statusFilter) params.set("status", statusFilter);

      const result = await apiRequest(`/items?${params.toString()}`);
      setItems(result.data || []);
      setPagination(result.pagination || { page: requestedPage, limit: PAGE_SIZE, total: 0, pages: 1 });
    } catch (requestError) {
      setError(requestError.message);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [page, search, typeFilter, categoryFilter, statusFilter]);

  useEffect(() => {
    loadItems(page);
  }, [loadItems, page]);

  useEffect(() => {
    let active = true;
    apiRequest("/health")
      .then((result) => {
        if (active) setHealth(result.database === "connected" ? "connected" : "disconnected");
      })
      .catch(() => {
        if (active) setHealth("disconnected");
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!imagePreview) return undefined;
    return () => URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const pageStats = useMemo(() => ({
    lost: items.filter((item) => item.type === "LOST").length,
    found: items.filter((item) => item.type === "FOUND").length,
    resolved: items.filter((item) => item.status === "RESOLVED").length,
  }), [items]);

  function openReportModal(type = "LOST") {
    setForm({ ...EMPTY_FORM(), type });
    setImageFile(null);
    setImagePreview("");
    setModalOpen(true);
  }

  function closeReportModal() {
    if (submitting) return;
    setModalOpen(false);
    setImageFile(null);
    setImagePreview("");
  }

  function handleFormChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (name === "type" && value !== "FOUND") {
      setImageFile(null);
      setImagePreview("");
    }
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      setNotice("Please choose a JPG, PNG or WebP image.");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setNotice("Please choose an image smaller than 5 MB.");
      event.target.value = "";
      return;
    }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  async function handleCreate(event) {
    event.preventDefault();
    if (form.type === "FOUND" && !imageFile) {
      setNotice("Please add a photo of the found item.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => payload.append(key, value));
      if (imageFile) payload.append("image", imageFile);

      await apiRequest("/items", { method: "POST", body: payload });
      setNotice("Your report has been added to SpotBack!");
      setModalOpen(false);
      setForm(EMPTY_FORM());
      setImageFile(null);
      setImagePreview("");
      setPage(1);
      await loadItems(1);
    } catch (requestError) {
      setNotice(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function updateStatus(item, status) {
    try {
      await apiRequest(`/items/${item._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setNotice("Item status updated.");
      await loadItems(page);
    } catch (requestError) {
      setNotice(requestError.message);
    }
  }

  async function removeItem(item) {
    const confirmed = window.confirm(`Delete the report for “${item.title}”? This cannot be undone.`);
    if (!confirmed) return;
    try {
      await apiRequest(`/items/${item._id}`, { method: "DELETE" });
      setNotice("Report deleted.");
      await loadItems(page);
    } catch (requestError) {
      setNotice(requestError.message);
    }
  }

  function clearFilters() {
    setSearch("");
    setTypeFilter("");
    setCategoryFilter("");
    setStatusFilter("");
    setPage(1);
  }

  const hasFilters = Boolean(search || typeFilter || categoryFilter || statusFilter);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="SpotBack home">
          <img src="/spotback-logo.png" alt="SpotBack" className="brand-logo" />
        </a>
        <nav className="topnav" aria-label="Main navigation">
          <a href="#reports">Browse reports</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <button className="button button-primary nav-report" onClick={() => openReportModal("LOST")}>
          <span aria-hidden="true">＋</span> Report an item
        </button>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> CAMPUS LOST &amp; FOUND</div>
            <h1>Lost something?<br /><span>Let's bring it back.</span></h1>
            <p className="hero-description">A little help from your campus community can bring your favourite things home.</p>
            <div className="hero-actions">
              <button className="button button-primary button-large" onClick={() => openReportModal("LOST")}>I lost something <span>↗</span></button>
              <button className="button button-secondary button-large" onClick={() => openReportModal("FOUND")}>I found something <span>＋</span></button>
            </div>
            <div className="trust-note"><span className="trust-icon">✦</span> Every small find makes someone's day.</div>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <img className="hero-mascot" src="/spotback-logo.png" alt="SpotBack's friendly detective mascot" />
            <div className="hero-sticker sticker-top">Found it! <span>✦</span></div>
            <div className="hero-sticker sticker-bottom"><span className="pin-dot">●</span> Right here on campus</div>
          </div>
        </section>

        <section className="stats-row" aria-label="Report summary">
          <div className="stat-card stat-total"><span className="stat-symbol">▤</span><div><strong>{pagination.total}</strong><span>Total reports</span></div></div>
          <div className="stat-card"><span className="stat-symbol lost-symbol">⌕</span><div><strong>{pageStats.lost}</strong><span>Lost on this page</span></div></div>
          <div className="stat-card"><span className="stat-symbol found-symbol">✓</span><div><strong>{pageStats.found}</strong><span>Found on this page</span></div></div>
          <div className="stat-card"><span className="stat-symbol resolved-symbol">♡</span><div><strong>{pageStats.resolved}</strong><span>Resolved on this page</span></div></div>
        </section>

        <section className="reports-section" id="reports">
          <div className="section-heading">
            <div>
              <div className="eyebrow">THE CAMPUS COMMUNITY</div>
              <h2>Find what's <span>out there.</span></h2>
              <p>Browse recent lost and found reports from your campus.</p>
            </div>
            <div className={`api-status status-${health}`}><span />{health === "connected" ? "Database connected" : health === "checking" ? "Checking connection" : "API unavailable"}</div>
          </div>

          <div className="filter-panel">
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search item, description or location..." aria-label="Search reports" />
              {search && <button type="button" className="clear-search" onClick={() => setSearch("")} aria-label="Clear search">×</button>}
            </label>
            <select value={typeFilter} onChange={(event) => { setTypeFilter(event.target.value); setPage(1); }} aria-label="Filter by report type">
              <option value="">All reports</option><option value="LOST">Lost items</option><option value="FOUND">Found items</option>
            </select>
            <select value={categoryFilter} onChange={(event) => { setCategoryFilter(event.target.value); setPage(1); }} aria-label="Filter by category">
              <option value="">All categories</option>{CATEGORIES.map((category) => <option value={category.value} key={category.value}>{category.label}</option>)}
            </select>
            <select value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }} aria-label="Filter by status">
              <option value="">All statuses</option><option value="OPEN">Open</option><option value="CLAIMED">Claimed</option><option value="RESOLVED">Resolved</option>
            </select>
            {hasFilters && <button className="clear-filters" onClick={clearFilters}>Clear</button>}
          </div>

          <div className="report-tabs" role="group" aria-label="Choose report type">
            <button className={!typeFilter ? "active" : ""} onClick={() => { setTypeFilter(""); setPage(1); }}>All items</button>
            <button className={typeFilter === "LOST" ? "active" : ""} onClick={() => { setTypeFilter("LOST"); setPage(1); }}> <span className="tab-dot lost-dot" /> Lost items</button>
            <button className={typeFilter === "FOUND" ? "active" : ""} onClick={() => { setTypeFilter("FOUND"); setPage(1); }}> <span className="tab-dot found-dot" /> Found items</button>
          </div>

          {error && <div className="error-banner">{error} <button onClick={() => loadItems(page)}>Try again</button></div>}

          {loading ? (
            <div className="empty-state"><div className="loading-spinner" /><h3>Looking around campus...</h3><p>Loading the latest reports.</p></div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <div className="empty-illustration">⌕</div>
              <h3>{hasFilters ? "No matching reports" : "It's quiet around here... for now!"}</h3>
              <p>{hasFilters ? "Try another search or clear your filters." : "Be the first to report a lost or found item."}</p>
              {hasFilters ? <button className="button button-secondary" onClick={clearFilters}>Clear filters</button> : <button className="button button-primary" onClick={() => openReportModal("LOST")}>Create a report</button>}
            </div>
          ) : (
            <div className="items-grid">
              {items.map((item) => (
                <article className="item-card" key={item._id}>
                  <div className="item-image-wrap">
                    <ItemVisual item={item} />
                    <span className={`type-pill ${item.type.toLowerCase()}`}>{item.type === "LOST" ? "Lost item" : "Found item"}</span>
                    {item.imageUrl && <span className="photo-pill">📷 Photo</span>}
                  </div>
                  <div className="item-card-body">
                    <div className="item-card-meta"><span>{formatCategory(item.category)}</span><span>•</span><span>{formatDate(item.occurredAt)}</span></div>
                    <h3>{item.title}</h3>
                    <p className="item-description">{item.description}</p>
                    <div className="item-location"><span>⌖</span>{item.location}</div>
                    {item.contactNote && <p className="contact-note">Contact: {item.contactNote}</p>}
                    <div className="item-card-footer">
                      <span className={`status-pill ${item.status.toLowerCase()}`}>{item.status.toLowerCase()}</span>
                      <div className="item-actions">
                        {item.status === "OPEN" && <button className="text-action" onClick={() => updateStatus(item, "CLAIMED")}>Mark claimed</button>}
                        {item.status === "CLAIMED" && <button className="text-action" onClick={() => updateStatus(item, "RESOLVED")}>Resolve</button>}
                        <button className="delete-action" onClick={() => removeItem(item)} aria-label={`Delete ${item.title}`}>Delete</button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {pagination.pages > 1 && (
            <div className="pagination">
              <button disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>← Previous</button>
              <span>Page <strong>{page}</strong> of <strong>{pagination.pages}</strong></span>
              <button disabled={page >= pagination.pages} onClick={() => setPage((current) => Math.min(pagination.pages, current + 1))}>Next →</button>
            </div>
          )}
        </section>

        <section className="how-section" id="how-it-works">
          <div className="eyebrow">A LITTLE KINDNESS GOES A LONG WAY</div>
          <h2>Lost. Spotted. <span>Back with you.</span></h2>
          <div className="how-grid">
            <div className="how-card"><div className="how-number">01</div><div className="how-icon">📣</div><h3>Post a report</h3><p>Tell the campus what you lost, or what you've found.</p></div>
            <div className="how-card"><div className="how-number">02</div><div className="how-icon">📸</div><h3>Add a photo</h3><p>Found something? Upload a clear photo so its owner can spot it.</p></div>
            <div className="how-card"><div className="how-number">03</div><div className="how-icon">💙</div><h3>Make the reunion</h3><p>Use the report details to help belongings find their way home.</p></div>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="footer-brand"><img src="/spotback-logo.png" alt="SpotBack" /><span>Made for a campus that cares.</span></div><span>© {new Date().getFullYear()} SpotBack. Catch it. Click it. Return it.</span></footer>

      {notice && <div className="toast" role="status">{notice}</div>}

      {modalOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeReportModal(); }}>
          <section className="report-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="modal-heading">
              <div><div className="eyebrow">HELP YOUR CAMPUS COMMUNITY</div><h2 id="modal-title">Report an item</h2><p>Share a few details so the right person can find it.</p></div>
              <button className="modal-close" onClick={closeReportModal} aria-label="Close dialog">×</button>
            </div>
            <form onSubmit={handleCreate} className="report-form">
              <div className="form-field"><label htmlFor="type">I want to report</label><div className="type-choice"><label className={form.type === "LOST" ? "selected" : ""}><input type="radio" name="type" value="LOST" checked={form.type === "LOST"} onChange={handleFormChange} /> <span>⌕</span> Lost item</label><label className={form.type === "FOUND" ? "selected" : ""}><input type="radio" name="type" value="FOUND" checked={form.type === "FOUND"} onChange={handleFormChange} /> <span>✓</span> Found item</label></div></div>
              <div className="form-row"><div className="form-field"><label htmlFor="title">Item name *</label><input id="title" name="title" value={form.title} onChange={handleFormChange} placeholder="e.g. Black water bottle" minLength="3" maxLength="80" required /></div><div className="form-field"><label htmlFor="category">Category *</label><select id="category" name="category" value={form.category} onChange={handleFormChange} required>{CATEGORIES.map((category) => <option value={category.value} key={category.value}>{category.label}</option>)}</select></div></div>
              <div className="form-field"><label htmlFor="description">Description *</label><textarea id="description" name="description" value={form.description} onChange={handleFormChange} placeholder="Add colour, brand or any details that could help identify it..." minLength="10" maxLength="500" rows="3" required /></div>
              <div className="form-row"><div className="form-field"><label htmlFor="location">Location *</label><input id="location" name="location" value={form.location} onChange={handleFormChange} placeholder="e.g. Central library" minLength="2" maxLength="100" required /></div><div className="form-field"><label htmlFor="occurredAt">Date *</label><input id="occurredAt" type="date" name="occurredAt" value={form.occurredAt} onChange={handleFormChange} required /></div></div>
              {form.type === "FOUND" && (
                <div className="form-field"><label htmlFor="image">Photo of the found item * <span className="label-hint">JPG, PNG or WebP · up to 5 MB</span></label><label className={`upload-zone ${imagePreview ? "has-preview" : ""}`} htmlFor="image"><input id="image" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageChange} required={!imageFile} />{imagePreview ? <><img src={imagePreview} alt="Preview of selected found item" /><span>Choose a different photo</span></> : <><span className="upload-icon">↑</span><strong>Click to choose a photo</strong><span>Show the item clearly in good lighting.</span></>}</label></div>
              )}
              <div className="form-field"><label htmlFor="contactNote">Contact note <span className="label-hint">Optional</span></label><input id="contactNote" name="contactNote" value={form.contactNote} onChange={handleFormChange} placeholder="e.g. Contact the campus help desk" maxLength="160" /></div>
              <div className="modal-actions"><button type="button" className="button button-secondary" onClick={closeReportModal} disabled={submitting}>Cancel</button><button type="submit" className="button button-primary" disabled={submitting}>{submitting ? "Submitting..." : "Submit report ↗"}</button></div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
