
// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ==============================
// TYPING TEXT
// ==============================

const typingText = document.getElementById("typingText");

const roles = [
  "Software Development",
  "Artificial Intelligence",
  "Web Development",
  "Problem Solving"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {
  if (!typingText) return;

  const currentRole = roles[roleIndex];

  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  typingText.textContent = currentRole.substring(0, characterIndex);

  let delay = deleting ? 45 : 85;

  if (!deleting && characterIndex === currentRole.length) {
    deleting = true;
    delay = 1300;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }

  window.setTimeout(typeRole, delay);
}

if (typingText) {
  typeRole();
}

// ==============================
// AUTOMATIC FOOTER YEAR
// ==============================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
// ==============================
// CERTIFICATIONS
// ==============================

const certifications = [
  {
    id: "az-900",
    title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    category: "cloud",
    issued: "Nov 27, 2026",
    credentialId: "verify.certiport.com: wBsF9-2FqS",
    verifyUrl: "https://verify.certiport.com",
    badgeSrc: "microsoft-certified-azure-fundamentals.1.png",
    pdfFile: "https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&format=pdf&id=414"
  },
  {
    id: "hackerrank-ps",
    title: "Problem Solving (Basic)",
    issuer: "HackerRank",
    category: "algorithms",
    issued: "Nov 30, 2026",
    credentialId: "61BC2B1DBA83",
    verifyUrl: "",
    badgeSrc: "",
    pdfFile: "problem_solving_basic certificate.pdf"
  },
  {
    id: "ibm-edt",
    title: "Enterprise Design Thinking Practitioner",
    issuer: "IBM SkillsBuild",
    category: "design",
    issued: "Nov 20, 2026",
    credentialId: "Credly Badge",
    verifyUrl: "https://www.credly.com/go/4enyFOCb",
    badgeSrc: "",
    pdfFile: "EnterpriseDesignThinkingPractitioner_Badge20261120-20-ysns69.pdf"
  },
  {
    id: "coursera-paper",
    title: "How to Write and Publish a Scientific Paper",
    issuer: "École Polytechnique / Coursera",
    category: "research",
    issued: "Nov 18, 2026",
    credentialId: "8FMY6RC9IJVY",
    verifyUrl: "https://coursera.org/verify/8FMY6RC9IJVY",
    badgeSrc: "",
    pdfFile: "Coursera 8FMY6RC9IJVY.pdf"
  }
];

const certGrid = document.getElementById("certGrid");
const certButtons = document.querySelectorAll(".filter-btn");

function renderCerts(filter = "all") {
  if (!certGrid) return;

  const items = filter === "all"
    ? certifications
    : certifications.filter(cert => cert.category === filter);

  certGrid.innerHTML = items.map(cert => `
    <article class="cert-card">
      <div>
        <div class="cert-top">
          <span class="cert-issuer">${cert.issuer}</span>
          <span class="cert-date">${cert.issued}</span>
        </div>

        <h3 class="cert-title">${cert.title}</h3>
        <p class="cert-meta">ID / Ref: ${cert.credentialId}</p>
      </div>

      <div class="cert-actions">
        ${
          cert.verifyUrl
            ? `<a class="cert-link" href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer">Verify</a>`
            : ""
        }
        <a class="cert-file" href="${cert.pdfFile}" target="_blank" rel="noopener noreferrer">View PDF</a>
      </div>
    </article>
  `).join("");
}

if (certGrid) {
  certButtons.forEach(button => {
    button.addEventListener("click", () => {
      certButtons.forEach(btn => btn.classList.remove("is-active"));
      button.classList.add("is-active");
      renderCerts(button.dataset.filter);
    });
  });

  renderCerts();
}
// BLACK & WHITE CURSOR TRAIL

document.addEventListener("mousemove", (e) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const dot = document.createElement("div");
  dot.className = "cursor-trail-dot";

  dot.style.left = `${e.clientX}px`;
  dot.style.top = `${e.clientY}px`;

  document.body.appendChild(dot);

  setTimeout(() => {
    dot.remove();
  }, 1000);
});

// Clear trail when scrolling
window.addEventListener("scroll", () => {
  document.querySelectorAll(".cursor-trail-dot").forEach(dot => dot.remove());
});