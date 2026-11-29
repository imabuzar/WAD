const navLinks = [
  { label: "Home", href: "index.html" },
  { label: "About", href: "about.html" },
  { label: "Showcase", href: "showcase.html" },
  { label: "Submissions Page Demo", href: "submissions.html" },
];

const footerLinks = [
  {
    heading: "Product",
    links: [
      { label: "AI Form Builder", href: "#" },
      { label: "Workflow", href: "#" },
      { label: "Schema Generator", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "Form Templates", href: "#" },
      { label: "System Status", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Customers", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];

function createNavLinks() {
  return navLinks
    .map((link) => {
      const li = document.createElement("li");
      li.className = "main-header-link-item";

      const a = document.createElement("a");
      a.textContent = link.label;
      a.href = link.href;
      li.append(a);

      return li.outerHTML;
    })
    .join("");
}

function createHeader() {
  const header = document.createElement("header");
  header.className = "main-header";

  const headerHtml = `
      <div class="main-header-wrapper">
        <div class="menu-toggle">
          <input type="checkbox" id="menu-toggle-input" />
          <label for="menu-toggle-input" class="menu-toggle-icon">
            <img
              src="assets/icons/menu.svg"
              alt="Menu Open Icon"
              class="menu-open-icon"
              width="20"
              height="20"
            />
            <img
              src="assets/icons/x.svg"
              alt="Menu Close Icon"
              class="menu-close-icon"
              width="20"
              height="20"
            />
          </label>
        </div>
        <div class="main-header-logo">formbuilder</div>
        <div class="main-header-mobile-actions">
          <a href="signin.html" class="btn btn-flat">Sign in</a>
        </div>

        <div class="main-header-menu">
          <nav class="main-header-nav">
            <ul class="main-header-links">
                ${createNavLinks()}
            </ul>
          </nav>
          <div class="main-header-mobile-actions">
            <a href="signup.html" class="btn btn-primary btn-lg">Sign up</a>
          </div>
          <div class="main-header-desktop-actions">
            <a href="signin.html" class="btn btn-flat">Sign in</a>
            <a href="signup.html" class="btn btn-primary">Sign up</a>
          </div>
        </div>
      </div>
`;

  header.insertAdjacentHTML("afterbegin", headerHtml);
  return header;
}

function createFooterLinks() {
  return footerLinks
    .map((item) => {
      const footerColumn = document.createElement("div");
      footerColumn.className = "site-footer-column";

      const h3 = document.createElement("h3");
      h3.textContent = item.heading;
      footerColumn.append(h3);

      item.links.forEach((link) => {
        const a = document.createElement("a");
        a.textContent = link.label;
        a.href = link.href;

        footerColumn.append(a);
      });

      return footerColumn.outerHTML;
    })
    .join("");
}

function createFooter() {
  const footer = document.createElement("footer");
  footer.className = "site-footer";

  const footerHtml = `
  <div class="site-footer-main">
    <div class="site-footer-about">
      <p><strong>formbuilder</strong></p>
      <p>
        Next-generation AI data collection and adaptive workflow
        automation for technical teams.
      </p>
    </div>
    ${createFooterLinks()}
  </div>

  <div class="site-footer-bottom">
    <p>● All systems operational</p>
    <div>
      <span>&copy; 2026 formbuilder, Inc. All rights reserved.</span>
    </div>
  </div>
`;

  footer.insertAdjacentHTML("afterbegin", footerHtml);
  return footer;
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#header-placeholder").replaceWith(createHeader());
  document.querySelector("#footer-placeholder").replaceWith(createFooter());
});
