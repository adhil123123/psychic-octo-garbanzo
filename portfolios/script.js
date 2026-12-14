(() => {
  const EMAIL_ADDRESS = 'Adhilhassan7012@gmail.com';

  const TERMINAL_COMMANDS = {
    whoami: {
      command: 'whoami --profile',
      lines: [
        { label: 'Name', value: 'Adhil Hassan' },
        { label: 'Role', value: 'Cybersecurity Aspirant' },
        { label: 'Location', value: 'Kochi, Kerala, India' },
        { label: 'Target', value: 'AppSec | SOC Operations | Pentesting' },
      ],
    },
    skills: {
      command: 'cat ./security_stack.txt',
      lines: [
        { label: 'Web Sec', value: 'OWASP Top 10, SQLi, XSS, CSRF, Auth/Session' },
        { label: 'Tooling', value: 'Burp Suite, Nmap, Wireshark, Gobuster, Dirb, Metasploit' },
        { label: 'OS & Net', value: 'Linux CLI, TCP/IP, HTTP/HTTPS, DNS, IPv4' },
        { label: 'Code', value: 'Python, Bash, SQL (MariaDB/MySQL), HTML, JS' },
      ],
    },
    labs: {
      command: 'ls -la ~/home-labs/',
      lines: [
        { label: 'Lab 01', value: 'Web App Vulnerability Assessment (Jun–Nov 2026)' },
        { label: 'Focus', value: 'SQLi, Auth Flaws, Burp Suite, Remediation' },
        { label: 'Lab 02', value: 'Network Recon & Packet Analysis (Jun–Nov 2026)' },
        { label: 'Focus', value: 'Nmap, Dirb/Gobuster, Wireshark Traffic Inspection' },
      ],
    },
    training: {
      command: 'cat ./training_status.log',
      lines: [
        { label: 'OCSP', value: 'Offenso Hackers Academy [In Progress]' },
        { label: 'Labs', value: 'TryHackMe / Hack The Box / PortSwigger [Ongoing]' },
        { label: 'Degree', value: 'B.Voc Software Dev & SysAdmin (Mar 2026)' },
        { label: 'Intern', value: 'Python Intern @ Techminds (Nov 2025–Jan 2026)' },
      ],
    },
  };

  function initNetworkBackground() {
    const canvas = document.getElementById('network-canvas');
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodeCount = width < 768 ? 22 : 42;
    const maxDistance = width < 768 ? 120 : 155;

    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.6 + 1,
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(52, 211, 153, 0.45)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.16;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      window.requestAnimationFrame(draw);
    }

    draw();
  }

  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const menuIconOpen = document.getElementById('menu-icon-open');
    const menuIconClose = document.getElementById('menu-icon-close');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');

    if (navbar) {
      const updateScrolled = () => {
        navbar.classList.toggle('navbar--scrolled', window.scrollY > 18);
      };
      updateScrolled();
      window.addEventListener('scroll', updateScrolled, { passive: true });
    }

    if (mobileBtn && mobileDrawer) {
      const setDrawerState = (open) => {
        mobileDrawer.hidden = !open;
        mobileBtn.setAttribute('aria-expanded', String(open));
        mobileBtn.setAttribute(
          'aria-label',
          open ? 'Close navigation menu' : 'Open navigation menu'
        );
        if (menuIconOpen && menuIconClose) {
          menuIconOpen.hidden = open;
          menuIconClose.hidden = !open;
        }
      };

      mobileBtn.addEventListener('click', () => {
        const isOpen = !mobileDrawer.hidden;
        setDrawerState(!isOpen);
      });

      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawerState(false));
      });
    }

    const sectionIds = Array.from(
      new Set(Array.from(navLinks).map((el) => el.dataset.section))
    );
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length > 0 && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

          if (visible.length > 0) {
            const activeId = visible[0].target.id;
            navLinks.forEach((link) => {
              link.classList.toggle(
                'nav-link--active',
                link.dataset.section === activeId
              );
            });
          }
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: [0.1, 0.25, 0.5],
        }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  function initRevealAnimations() {
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('reveal--visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initTerminal() {
    const cmdTextEl = document.getElementById('terminal-cmd-text');
    const linesEl = document.getElementById('terminal-lines');
    const chips = document.querySelectorAll('.terminal-chip[data-cmd]');
    if (!cmdTextEl || !linesEl || chips.length === 0) return;

    function renderCommand(key) {
      const payload = TERMINAL_COMMANDS[key];
      if (!payload) return;

      cmdTextEl.textContent = payload.command;
      linesEl.innerHTML = '';

      payload.lines.forEach((entry) => {
        const row = document.createElement('div');

        const labelSpan = document.createElement('span');
        labelSpan.className = 'terminal-highlight';
        labelSpan.textContent = `[${entry.label}]`;

        const valueStrong = document.createElement('strong');
        valueStrong.textContent = entry.value;

        row.appendChild(labelSpan);
        row.appendChild(document.createTextNode(' '));
        row.appendChild(valueStrong);
        linesEl.appendChild(row);
      });

      chips.forEach((chip) => {
        const isActive = chip.dataset.cmd === key;
        chip.classList.toggle('terminal-chip--active', isActive);
        chip.setAttribute('aria-selected', String(isActive));
      });
    }

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        renderCommand(chip.dataset.cmd);
      });
    });

    renderCommand('whoami');
  }

  function initProjectToggles() {
    const toggleButtons = document.querySelectorAll('.project-toggle-btn[data-target]');
    toggleButtons.forEach((btn) => {
      const targetId = btn.dataset.target;
      const extraItem = document.getElementById(targetId);
      const labelSpan = btn.querySelector('.project-toggle-label');
      const iconDown = btn.querySelector('.icon-chevron-down');
      const iconUp = btn.querySelector('.icon-chevron-up');
      if (!extraItem) return;

      btn.addEventListener('click', () => {
        const isExpanding = extraItem.hidden;
        extraItem.hidden = !isExpanding;
        btn.setAttribute('aria-expanded', String(isExpanding));
        if (labelSpan) {
          labelSpan.textContent = isExpanding
            ? 'Show Fewer Details'
            : 'Read Full Lab Scope';
        }
        if (iconDown && iconUp) {
          iconDown.hidden = isExpanding;
          iconUp.hidden = !isExpanding;
        }
      });
    });
  }

  function initContactActions() {
    const copyBtn = document.getElementById('copy-email-btn');
    const copyIcon = document.getElementById('copy-icon');
    const checkIcon = document.getElementById('check-icon');
    const copyLabel = document.getElementById('copy-email-label');

    if (copyBtn) {
      let resetTimer = null;
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(EMAIL_ADDRESS);
          if (copyLabel) copyLabel.textContent = 'Email Copied';
          if (copyIcon && checkIcon) {
            copyIcon.hidden = true;
            checkIcon.hidden = false;
          }
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            if (copyLabel) copyLabel.textContent = 'Copy Email';
            if (copyIcon && checkIcon) {
              copyIcon.hidden = false;
              checkIcon.hidden = true;
            }
          }, 2200);
        } catch {
          window.location.href = `mailto:${EMAIL_ADDRESS}`;
        }
      });
    }

    const form = document.getElementById('contact-draft-form');
    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const senderInput = document.getElementById('contact-name');
        const subjectInput = document.getElementById('contact-subject');
        const messageInput = document.getElementById('contact-message');

        const senderName = senderInput ? senderInput.value.trim() : '';
        const subjectVal = subjectInput ? subjectInput.value.trim() : '';
        const messageVal = messageInput ? messageInput.value.trim() : '';

        const emailSubject =
          subjectVal || `Portfolio Inquiry from ${senderName || 'Visitor'}`;
        const bodyLines = [
          senderName ? `Name: ${senderName}` : null,
          '',
          messageVal,
        ]
          .filter((line) => line !== null)
          .join('\n');

        window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
          emailSubject
        )}&body=${encodeURIComponent(bodyLines)}`;
      });
    }
  }

  function initFooterYear() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNetworkBackground();
    initNavbar();
    initRevealAnimations();
    initTerminal();
    initProjectToggles();
    initContactActions();
    initFooterYear();
  });
})();
