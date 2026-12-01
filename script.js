/**
 * Portfolio interactive behavior & dynamic project rendering.
 */

/* ==========================================================================
   1. Projects Data Array
   Add more project objects to this array to render additional project cards.
   ========================================================================== */
const projects = [
  {
    title: 'MineSafe Vision',
    context: 'Smart India Hackathon (SIH)',
    description:
      'Computer vision and machine learning solution designed for Smart India Hackathon (SIH) to monitor mining environments, detect safety hazards early, and support safer field operations.',
    tech: ['Python', 'Machine Learning', 'Computer Vision', 'Mine Safety'],
    githubUrl: 'https://github.com/chitlashivateja8099-art',
  },
];

/* ==========================================================================
   2. Render Project Cards
   ========================================================================== */
function renderProjects() {
  const projectsGrid = document.getElementById('projects-grid');
  if (!projectsGrid) {
    return;
  }

  projectsGrid.innerHTML = '';

  projects.forEach((project) => {
    const card = document.createElement('article');
    card.className = 'card project-card reveal';

    const body = document.createElement('div');

    if (project.context) {
      const contextEl = document.createElement('p');
      contextEl.className = 'project-context';
      contextEl.textContent = project.context;
      body.appendChild(contextEl);
    }

    const titleEl = document.createElement('h3');
    titleEl.className = 'project-title';
    titleEl.textContent = project.title;
    body.appendChild(titleEl);

    const descEl = document.createElement('p');
    descEl.className = 'project-description';
    descEl.textContent = project.description;
    body.appendChild(descEl);

    const footer = document.createElement('div');
    footer.className = 'project-footer';

    if (Array.isArray(project.tech) && project.tech.length > 0) {
      const tagsList = document.createElement('ul');
      tagsList.className = 'project-tags';
      tagsList.setAttribute('aria-label', `${project.title} technologies`);

      project.tech.forEach((techName) => {
        const tag = document.createElement('li');
        tag.className = 'project-tag';
        tag.textContent = techName;
        tagsList.appendChild(tag);
      });

      footer.appendChild(tagsList);
    }

    const link = document.createElement('a');
    link.href = project.githubUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'btn btn-secondary btn-sm';
    link.textContent = 'View on GitHub';
    link.setAttribute('aria-label', `View ${project.title} on GitHub (opens in a new tab)`);
    footer.appendChild(link);

    card.appendChild(body);
    card.appendChild(footer);
    projectsGrid.appendChild(card);
  });
}

/* ==========================================================================
   3. Mobile Navigation Menu
   ========================================================================== */
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (!menuToggle || !mobileNav) {
    return;
  }

  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    mobileNav.hidden = true;
  };

  const openMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    mobileNav.hidden = false;
  };

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileNav.hidden) {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && !mobileNav.hidden) {
      closeMenu();
    }
  });
}

/* ==========================================================================
   4. Header Scroll Shadow & Active Section Highlighting
   ========================================================================== */
function initNavigationState() {
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-desktop .nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const updateHeaderShadow = () => {
    if (!header) {
      return;
    }
    if (window.scrollY > 8) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  updateHeaderShadow();
  window.addEventListener('scroll', updateHeaderShadow, { passive: true });

  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const targetHref = link.getAttribute('href');
              link.classList.toggle('is-active', targetHref === `#${activeId}`);
            });
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

/* ==========================================================================
   5. Subtle Scroll Reveal Animations
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length === 0) {
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   6. Dynamic Footer Year
   ========================================================================== */
function setCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ==========================================================================
   7. Initialize Application
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  initMobileMenu();
  initNavigationState();
  initScrollReveal();
  setCurrentYear();
});
