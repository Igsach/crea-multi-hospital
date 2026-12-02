/* =====================================================================
   CREA HOSPITAL — SHARED COMPONENTS, NAVIGATION & INTERACTIVE LOGIC
   ===================================================================== */

(function () {
  const BASE = window.CREA_BASE || "";
  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  const logoSVG = `
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="11" y="4" width="6" height="20" rx="2" fill="#FFFFFF"/>
      <rect x="4" y="11" width="20" height="6" rx="2" fill="#5EEAD4"/>
    </svg>
  `;

  function link(path) {
    return BASE + path;
  }

  function active(file) {
    return !BASE && currentFile === file ? "active" : "";
  }

  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;
    const h = window.CREA_HOSP_DATA.hospital;

    mount.innerHTML = `
      <div class="demo-strip">
        DEMONSTRATION WEBSITE — Crea Hospital is a fictional healthcare showcase using synthetic data. Not for real medical advice or emergencies.
      </div>

      <div class="emergency-bar">
        <div class="container emergency-bar-inner">
          <div class="emergency-bar-left">
            <span class="emergency-badge">🚨 DEMO EMERGENCY: ${h.emergencyPhone}</span>
            <span>OPD Appointments: ${h.appointmentPhone}</span>
          </div>
          <div class="emergency-bar-right">
            <a href="${link('patient-portal.html')}">👤 Patient Portal (Demo)</a>
            <a href="${link('admin-dashboard.html')}">⚙️ Admin Dashboard (Demo)</a>
          </div>
        </div>
      </div>

      <header class="site-header" id="siteHeader">
        <div class="container nav-inner">
          <a href="${link('index.html')}" class="brand" aria-label="Crea Hospital Home">
            <div class="brand-mark">${logoSVG}</div>
            <div class="brand-text">
              <span class="brand-name">Crea Hospital</span>
              <span class="brand-sub">Multi-Speciality Demo</span>
            </div>
          </a>

          <nav class="nav-links" aria-label="Primary Navigation">
            <div class="nav-item"><a class="nav-link ${active('index.html')}" href="${link('index.html')}">Home</a></div>

            <div class="nav-item">
              <a class="nav-link" href="${link('about.html')}">About ▾</a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${active('about.html')}" href="${link('about.html')}">About Hospital</a>
                <a class="dropdown-link ${active('leadership.html')}" href="${link('leadership.html')}">Leadership & Management</a>
                <a class="dropdown-link ${active('facilities.html')}" href="${link('facilities.html')}">Hospital Facilities</a>
                <a class="dropdown-link ${active('careers.html')}" href="${link('careers.html')}">Careers</a>
              </div>
            </div>

            <div class="nav-item">
              <a class="nav-link" href="${link('departments.html')}">Clinical Care ▾</a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${active('departments.html')}" href="${link('departments.html')}">All 14 Medical Departments</a>
                <a class="dropdown-link ${active('doctors.html')}" href="${link('doctors.html')}">Doctors Directory</a>
                <a class="dropdown-link ${active('treatments.html')}" href="${link('treatments.html')}">Treatments & Services</a>
                <a class="dropdown-link ${active('packages.html')}" href="${link('packages.html')}">Health Checkup Packages</a>
              </div>
            </div>

            <div class="nav-item">
              <a class="nav-link" href="${link('patient-info.html')}">Patients ▾</a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${active('patient-info.html')}" href="${link('patient-info.html')}">Patient Information</a>
                <a class="dropdown-link ${active('insurance.html')}" href="${link('insurance.html')}">Insurance & TPA</a>
                <a class="dropdown-link ${active('patient-portal.html')}" href="${link('patient-portal.html')}">Patient Portal (Demo)</a>
                <a class="dropdown-link ${active('admin-dashboard.html')}" href="${link('admin-dashboard.html')}">Admin Dashboard (Demo)</a>
              </div>
            </div>

            <div class="nav-item"><a class="nav-link ${active('articles.html')}" href="${link('articles.html')}">Health Articles</a></div>
            <div class="nav-item"><a class="nav-link ${active('contact.html')}" href="${link('contact.html')}">Contact</a></div>
          </nav>

          <div class="nav-actions">
            <a href="${link('doctors.html')}" class="btn btn-outline btn-sm">Find a Doctor</a>
            <a href="${link('appointments.html')}" class="btn btn-primary btn-sm">Book Appointment</a>
            <button type="button" class="mobile-toggle" id="mobileMenuOpen" aria-label="Open navigation menu">☰</button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-drawer-panel">
          <div class="mobile-drawer-header">
            <strong>Crea Hospital (Demo)</strong>
            <button type="button" class="btn btn-sm btn-outline" id="mobileMenuClose" aria-label="Close menu">✕</button>
          </div>
          <a class="mobile-nav-link" href="${link('index.html')}">Home</a>
          <div class="mobile-section-label">Hospital</div>
          <a class="mobile-nav-link" href="${link('about.html')}">About Hospital</a>
          <a class="mobile-nav-link" href="${link('leadership.html')}">Leadership & Management</a>
          <a class="mobile-nav-link" href="${link('facilities.html')}">Hospital Facilities</a>
          <a class="mobile-nav-link" href="${link('careers.html')}">Careers</a>
          <div class="mobile-section-label">Clinical Services</div>
          <a class="mobile-nav-link" href="${link('departments.html')}">Medical Departments (14)</a>
          <a class="mobile-nav-link" href="${link('doctors.html')}">Doctors Directory</a>
          <a class="mobile-nav-link" href="${link('treatments.html')}">Treatments & Services</a>
          <a class="mobile-nav-link" href="${link('packages.html')}">Health Checkup Packages</a>
          <div class="mobile-section-label">Patient Care & Portals</div>
          <a class="mobile-nav-link" href="${link('appointments.html')}">Appointment Booking</a>
          <a class="mobile-nav-link" href="${link('patient-info.html')}">Patient Information</a>
          <a class="mobile-nav-link" href="${link('insurance.html')}">Insurance & TPA</a>
          <a class="mobile-nav-link" href="${link('patient-portal.html')}">Patient Portal (Demo)</a>
          <a class="mobile-nav-link" href="${link('admin-dashboard.html')}">Admin Dashboard (Demo)</a>
          <div class="mobile-section-label">Updates & Legal</div>
          <a class="mobile-nav-link" href="${link('articles.html')}">News & Health Articles</a>
          <a class="mobile-nav-link" href="${link('contact.html')}">Contact Us</a>
          <a class="mobile-nav-link" href="${link('privacy.html')}">Privacy Policy</a>
          <a class="mobile-nav-link" href="${link('disclaimer.html')}">Medical Disclaimer</a>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    const h = window.CREA_HOSP_DATA.hospital;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="${link('index.html')}" class="brand" style="margin-bottom:14px;">
                <div class="brand-mark">${logoSVG}</div>
                <div class="brand-text">
                  <span class="brand-name" style="color:#FFFFFF;">Crea Hospital</span>
                  <span class="brand-sub" style="color:#5EEAD4;">Fictional Healthcare Demo</span>
                </div>
              </a>
              <p style="font-size:0.9rem; line-height:1.7; margin-bottom:14px;">
                ${h.tagline} Enterprise multi-speciality hospital website prototype built with synthetic demonstration content.
              </p>
              <a href="${link('appointments.html')}" class="btn btn-teal btn-sm">Request Demo Appointment</a>
            </div>

            <div>
              <h4>Hospital & Clinical</h4>
              <div class="footer-links">
                <a href="${link('about.html')}">About Hospital</a>
                <a href="${link('leadership.html')}">Leadership & Management</a>
                <a href="${link('departments.html')}">Medical Departments</a>
                <a href="${link('doctors.html')}">Doctors Directory</a>
                <a href="${link('treatments.html')}">Treatments & Services</a>
                <a href="${link('facilities.html')}">Hospital Facilities</a>
              </div>
            </div>

            <div>
              <h4>Patient Services</h4>
              <div class="footer-links">
                <a href="${link('appointments.html')}">Appointment Booking</a>
                <a href="${link('packages.html')}">Health Checkup Packages</a>
                <a href="${link('patient-info.html')}">Patient Information</a>
                <a href="${link('insurance.html')}">Insurance & TPA</a>
                <a href="${link('patient-portal.html')}">Patient Portal (Demo)</a>
                <a href="${link('admin-dashboard.html')}">Admin Dashboard (Demo)</a>
              </div>
            </div>

            <div>
              <h4>Connect & Legal</h4>
              <div class="footer-links">
                <a href="${link('articles.html')}">News & Health Articles</a>
                <a href="${link('careers.html')}">Careers</a>
                <a href="${link('contact.html')}">Contact Us</a>
                <a href="${link('privacy.html')}">Privacy Policy</a>
                <a href="${link('disclaimer.html')}">Medical Disclaimer</a>
                <span style="margin-top:6px;">📍 ${h.address}</span>
                <span>🚨 ${h.emergencyPhone}</span>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© 2026 Crea Hospital (Fictional Demonstration Project). All Rights Reserved.</span>
            <span>Demo Only • No Real Medical Advice or Clinical Records</span>
          </div>
        </div>
      </footer>

      <a class="emergency-float" href="${link('departments/emergency-medicine.html')}" aria-label="Emergency Care Information (Demo)">
        <span>🚨 Emergency Info (Demo)</span>
      </a>
    `;
  }

  function initGlobalUI() {
    const header = document.getElementById("siteHeader");
    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 12);
    });

    const drawer = document.getElementById("mobileDrawer");
    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    const setOpen = (state) => {
      if (!drawer) return;
      drawer.classList.toggle("open", state);
      drawer.setAttribute("aria-hidden", String(!state));
    };
    if (openBtn) openBtn.addEventListener("click", () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    if (drawer) drawer.addEventListener("click", (e) => { if (e.target === drawer) setOpen(false); });
  }

  window.bindAccordions = function (root = document) {
    root.querySelectorAll(".accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion-item");
        const panel = item.querySelector(".accordion-panel");
        const isOpen = item.classList.contains("open");
        root.querySelectorAll(".accordion-item.open").forEach((el) => {
          el.classList.remove("open");
          el.querySelector(".accordion-panel").style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add("open");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
  };

  // Shared Renderer for Individual Department Pages
  window.renderDepartmentPage = function (deptId) {
    const mount = document.getElementById("departmentDetailMount");
    if (!mount) return;
    const D = window.CREA_HOSP_DATA;
    const dept = D.departments.find((d) => d.id === deptId) || D.departments[0];
    const specialists = D.doctors.filter((doc) => doc.departmentId === dept.id);

    document.title = `${dept.name} Department | Crea Hospital (Demo)`;

    mount.innerHTML = `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb">
            <a href="${link('index.html')}">Home</a> /
            <a href="${link('departments.html')}">Departments</a> /
            <span>${dept.name}</span>
          </div>
          <span class="eyebrow demo">Fictional Hospital Demo Department</span>
          <h1>${dept.icon} Department of ${dept.name}</h1>
          <p>${dept.short}</p>
        </div>
      </section>

      <section class="section">
        <div class="container split">
          <div>
            <span class="eyebrow">Department Overview</span>
            <h2 style="margin-bottom:14px;">Patient-Centered ${dept.name} Care</h2>
            <p style="color:var(--text-muted); margin-bottom:18px;">${dept.intro}</p>
            <div class="card" style="background:var(--light-blue); border-color:#BFDBFE;">
              <h4 style="margin-bottom:6px;">Consultation Schedule & Location (Demo)</h4>
              <p style="color:var(--navy); font-weight:600;">🕒 ${dept.consultation}</p>
            </div>
            <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:22px;">
              <a href="${link('appointments.html')}?dept=${dept.id}" class="btn btn-primary">Request ${dept.name} Appointment</a>
              <a href="${link('departments.html')}" class="btn btn-outline">All 14 Departments</a>
            </div>
          </div>
          <div class="split-image">
            <img src="${dept.img}" alt="${dept.name} Department at Crea Hospital Demo" loading="lazy" />
          </div>
        </div>
      </section>

      <section class="section section-soft">
        <div class="container grid-2">
          <div class="card">
            <span class="eyebrow teal">Clinical Scope</span>
            <h3 style="font-size:1.35rem; margin-bottom:10px;">Available Medical Services</h3>
            <ul class="check-list" style="margin-bottom:0;">
              ${dept.services.map((s) => `<li>${s}</li>`).join("")}
            </ul>
          </div>
          <div class="card">
            <span class="eyebrow">Infrastructure</span>
            <h3 style="font-size:1.35rem; margin-bottom:10px;">Facilities & Technology (Demo)</h3>
            <ul class="check-list" style="margin-bottom:0;">
              ${dept.facilities.map((f) => `<li>${f}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow demo">Demonstration Specialists</span>
            <h2>${dept.name} Specialists</h2>
            <p>Fictional doctor profiles created strictly for demonstration.</p>
          </div>
          <div class="grid-3">
            ${specialists.map((doc) => `
              <div class="card card-media">
                <div class="card-media-img"><img src="${doc.img}" alt="${doc.name}" loading="lazy" /></div>
                <div class="card-media-body">
                  <h3>${doc.name}</h3>
                  <p style="color:var(--royal); font-weight:600; font-size:0.88rem; margin-bottom:6px;">${doc.qualification}</p>
                  <p style="font-size:0.88rem; margin-bottom:12px;">${doc.schedule}</p>
                  <div style="display:flex; gap:8px; margin-top:auto;">
                    <a href="${link('doctor-profile.html')}?id=${doc.id}" class="btn btn-outline btn-sm">Profile</a>
                    <a href="${link('appointments.html')}?dept=${dept.id}&doctor=${doc.id}" class="btn btn-primary btn-sm">Request Visit</a>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section section-soft">
        <div class="container" style="max-width:860px;">
          <div class="section-header center">
            <span class="eyebrow">Patient Guidance</span>
            <h2>${dept.name} Frequently Asked Questions</h2>
          </div>
          <div class="accordion" id="deptFaq">
            ${dept.faqs.map((f) => `
              <div class="accordion-item">
                <button type="button" class="accordion-trigger">
                  <span>${f.q}</span><span class="accordion-icon">+</span>
                </button>
                <div class="accordion-panel"><div class="accordion-body">${f.a}</div></div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;

    window.bindAccordions(mount);
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initGlobalUI();
    window.bindAccordions(document);
  });
})();
