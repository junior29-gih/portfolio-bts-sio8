/**
 * ==========================================================================
 * LOGIQUE APPLICATIVE DU PORTFOLIO — JUNIOR NGOKANA (BTS SIO SISR)
 * ==========================================================================
 */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------------------------------------
       UTILITAIRES
       ---------------------------------------------------------------------- */
    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function isPlaceholder(text) {
        return typeof text === 'string' && text.includes('[À COMPLÉTER');
    }

    function formatValueOrPlaceholder(text) {
        const safe = escapeHtml(text);
        return isPlaceholder(text) ? `<span class="placeholder-text">${safe}</span>` : safe;
    }

    const ICONS = {
        server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><line x1="6" y1="7" x2="6.01" y2="7"/><line x1="6" y1="17" x2="6.01" y2="17"/></svg>`,
        network: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/></svg>`,
        shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
        headset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
        ticket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><line x1="9" y1="12" x2="15" y2="12"/></svg>`,
        router: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 14V8M12 14V5M17 14V9"/><circle cx="7" cy="17" r="0.8"/><circle cx="11" cy="17" r="0.8"/></svg>`,
        lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`
    };

    /* ----------------------------------------------------------------------
       RENDU DES SECTIONS DEPUIS PORTFOLIO_DATA
       ---------------------------------------------------------------------- */
    function renderExperiences() {
        const container = document.getElementById('experiencesTimeline');
        if (!container) return;

        container.innerHTML = PORTFOLIO_DATA.experiences.map((exp, idx) => `
            <article class="timeline-item reveal reveal-delay-${(idx % 2) + 1}">
                <span class="timeline-dot" aria-hidden="true"></span>
                <div class="timeline-head">
                    <div>
                        <h3 class="timeline-company">${escapeHtml(exp.company)}</h3>
                        <p class="timeline-role">${escapeHtml(exp.role)}</p>
                    </div>
                    <span class="timeline-period">${escapeHtml(exp.period)}</span>
                </div>
                <p class="timeline-address">${escapeHtml(exp.address)}</p>

                <div class="timeline-cols">
                    <div>
                        <h4 class="timeline-subtitle">Missions réalisées</h4>
                        <ul class="mission-list">
                            ${exp.missions.map(m => `<li>${escapeHtml(m)}</li>`).join('')}
                        </ul>
                    </div>
                    <div>
                        <h4 class="timeline-subtitle">Compétences acquises</h4>
                        <div class="tag-group">
                            ${exp.competences.map(c => `<span class="tag-chip">${escapeHtml(c)}</span>`).join('')}
                        </div>
                        <h4 class="timeline-subtitle">Outils utilisés</h4>
                        <div class="tag-group">
                            ${exp.outils.map(o => `<span class="tag-chip tag-chip-tool">${escapeHtml(o)}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </article>
        `).join('');
    }

    function renderSkills() {
        const grid = document.getElementById('skillsGrid');
        if (!grid) return;

        grid.innerHTML = PORTFOLIO_DATA.skills.map((skill, idx) => {
            const hasLevel = typeof skill.level === 'number' && skill.level >= 0 && skill.level <= 100;
            const targetWidth = hasLevel ? `${skill.level}%` : '45%';
            const levelLabel = hasLevel ? `${skill.level}%` : '[À COMPLÉTER]';

            return `
                <article class="skill-card reveal reveal-delay-${(idx % 4) + 1}" style="--target-width: ${targetWidth};">
                    <div class="skill-card-head">
                        <span class="skill-card-icon">${ICONS[skill.icon] || ICONS.server}</span>
                        <h3 class="skill-card-title">${escapeHtml(skill.title)}</h3>
                    </div>

                    <div class="skill-meter">
                        <div class="skill-meter-label">
                            <span>Niveau de maîtrise</span>
                            <span class="skill-meter-value">${escapeHtml(levelLabel)}</span>
                        </div>
                        <div class="skill-bar" role="progressbar" aria-label="Niveau en ${escapeHtml(skill.title)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${hasLevel ? skill.level : 0}">
                            <div class="skill-bar-fill"></div>
                        </div>
                    </div>

                    <div class="skill-tags">
                        ${skill.tags.map(tag => `<span class="skill-tag">${escapeHtml(tag)}</span>`).join('')}
                    </div>
                </article>
            `;
        }).join('');
    }

    function renderProjects() {
        const container = document.getElementById('projectsGrid');
        if (!container) return;

        const featured = PORTFOLIO_DATA.projects.filter(p => p.isFeatured);
        const others = PORTFOLIO_DATA.projects.filter(p => !p.isFeatured);

        const animatedServerSvg = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                <rect x="3" y="3" width="18" height="7" rx="1.8" />
                <rect x="3" y="13" width="18" height="7" rx="1.8" />
                <circle cx="7" cy="6.5" r="1" fill="currentColor" class="server-led" />
                <circle cx="7" cy="16.5" r="1" fill="currentColor" class="server-led server-led-2" />
                <path d="M12 6.5h5M12 16.5h5" class="server-wave" />
                <path d="M12 10v3" />
            </svg>
        `;

        const featuredHtml = featured.map(project => {
            const idx = PORTFOLIO_DATA.projects.indexOf(project);
            const hasPdf = Boolean(project.livrables && project.livrables.docPdf && project.livrables.docPdf.trim() !== '');
            const descParagraphs = Array.isArray(project.description)
                ? project.description
                : [project.contexte || project.description || ''];
            const features = Array.isArray(project.fonctionnalites) ? project.fonctionnalites : [];
            const results = Array.isArray(project.resultats) ? project.resultats : [];

            return `
                <article class="project-hero-card reveal">
                    <div class="project-hero-inner">
                        <div>
                            <div class="project-hero-top">
                                <span class="project-animated-icon">${animatedServerSvg}</span>
                                <div class="project-badges-stack">
                                    <span class="project-principal-badge">${escapeHtml(project.badge || 'Projet principal')}</span>
                                    <span class="project-type-badge">${escapeHtml(project.type)}</span>
                                </div>
                            </div>

                            <h3 class="project-hero-title">${escapeHtml(project.title)}</h3>
                            ${descParagraphs.map(p => `<p class="project-hero-context">${escapeHtml(p)}</p>`).join('')}

                            ${features.length ? `
                                <h4 class="project-hero-subtitle">// Fonctionnalités clés</h4>
                                <ul class="project-features-grid">
                                    ${features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}
                                </ul>
                            ` : ''}

                            <h4 class="project-hero-subtitle">// Technologies</h4>
                            <div class="project-tech" aria-label="Technologies du projet">
                                ${project.technologies.map((tech, tIdx) => `
                                    <span class="tech-pill" style="animation-delay: ${tIdx * 45}ms">${escapeHtml(tech)}</span>
                                `).join('')}
                            </div>

                            <div class="project-hero-actions">
                                <button type="button" class="btn btn-neon-primary" data-project-index="${idx}" data-tab="contexte">
                                    <span>Voir le projet</span>
                                    <span aria-hidden="true">→</span>
                                </button>
                                <button type="button" class="btn btn-red" data-project-index="${idx}" data-tab="livrables">
                                    <span>Schéma &amp; Livrables</span>
                                </button>
                                ${hasPdf
                    ? `<a href="${escapeHtml(project.livrables.docPdf)}" download class="btn">↓ Documentation PDF</a>`
                    : `<span class="placeholder-badge">PDF : [À COMPLÉTER]</span>`
                }
                            </div>
                        </div>

                        <aside class="project-hero-summary" aria-label="Architecture et résultats du projet">
                            <h4 class="project-summary-title">// Segmentation VLAN &amp; Adressage IP</h4>
                            <div class="vlan-chips">
                                <div class="vlan-chip"><strong>VLAN 10</strong>Direction<span>192.168.10.0/24</span></div>
                                <div class="vlan-chip"><strong>VLAN 20</strong>Informatique<span>192.168.20.0/24</span></div>
                                <div class="vlan-chip"><strong>VLAN 30</strong>Invités<span>192.168.30.0/24</span></div>
                            </div>

                            ${results.length ? `
                                <h4 class="project-summary-title">// Résultats obtenus</h4>
                                <ul class="project-results-list">
                                    ${results.map(r => `<li>${escapeHtml(r)}</li>`).join('')}
                                </ul>
                            ` : ''}

                            <h4 class="project-summary-title">// Architecture</h4>
                            <ul class="project-pillars">
                                ${project.solutions.slice(0, 4).map(sol => `
                                    <li>
                                        <strong>${escapeHtml(sol.brique)}</strong>
                                        <span>${escapeHtml(sol.detail)}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </aside>
                    </div>
                </article>
            `;
        }).join('');

        // Zone extensible si d'autres projets sont ajoutés ultérieurement dans js/data.js
        const othersHtml = others.length ? `
            <div class="projects-grid">
                ${others.map(project => {
                    const idx = PORTFOLIO_DATA.projects.indexOf(project);
                    const desc = Array.isArray(project.description) ? project.description[0] : (project.contexte || '');
                    return `
                        <article class="project-card reveal">
                            <div class="project-body">
                                <span class="project-domain">${escapeHtml(project.type || 'Projet SISR')}</span>
                                <h3 class="project-title">${escapeHtml(project.title)}</h3>
                                <p class="project-desc">${escapeHtml(desc)}</p>
                                <div class="project-tech">
                                    ${project.technologies.map(t => `<span class="tech-pill">${escapeHtml(t)}</span>`).join('')}
                                </div>
                                <button type="button" class="btn btn-red btn-sm" data-project-index="${idx}" data-tab="contexte">
                                    <span>Voir le projet</span>
                                    <span aria-hidden="true">→</span>
                                </button>
                            </div>
                        </article>
                    `;
        }).join('')}
            </div>
        ` : '';

        container.innerHTML = featuredHtml + othersHtml;

        container.querySelectorAll('[data-project-index]').forEach(btn => {
            btn.addEventListener('click', () => {
                openProjectModal(Number(btn.dataset.projectIndex), btn, btn.dataset.tab || 'contexte');
            });
        });
    }

    function renderE5() {
        const grid = document.getElementById('e5Grid');
        if (!grid) return;

        grid.innerHTML = PORTFOLIO_DATA.e5.map((doc, idx) => {
            const hasPdf = Boolean(doc.pdfUrl && doc.pdfUrl.trim() !== '');
            const linkedIdx = doc.linkedProjectId
                ? PORTFOLIO_DATA.projects.findIndex(p => p.id === doc.linkedProjectId)
                : -1;

            const tagsHtml = Array.isArray(doc.tags) && doc.tags.length
                ? `<div class="e5-tags">${doc.tags.map(t => `<span>${escapeHtml(t)}</span>`).join('')}</div>`
                : '';

            const projectBtnHtml = linkedIdx >= 0
                ? `<button type="button" class="btn btn-cyan-outline btn-sm" data-e5-project="${linkedIdx}" data-e5-tab="${escapeHtml(doc.linkedTab || 'contexte')}">
                        <span>${escapeHtml(doc.projectBtnLabel || 'Voir la fiche du Projet principal')}</span>
                        <span aria-hidden="true">→</span>
                   </button>`
                : '';

            const pdfHtml = hasPdf
                ? `<a href="${escapeHtml(doc.pdfUrl)}" download class="btn btn-solid btn-sm">↓ ${escapeHtml(doc.buttonLabel)}</a>`
                : doc.anchorTarget
                    ? `<a href="${escapeHtml(doc.anchorTarget)}" class="btn btn-cyan-outline btn-sm">${escapeHtml(doc.anchorLabel || 'Consulter')}</a>`
                    : `<span class="placeholder-badge">[À COMPLÉTER : PDF dans js/data.js]</span>`;

            return `
                <article class="e5-card reveal reveal-delay-${(idx % 3) + 1}">
                    <span class="e5-badge">${escapeHtml(doc.badge)}</span>
                    <h3 class="e5-title">${escapeHtml(doc.title)}</h3>
                    <div class="e5-desc">${formatValueOrPlaceholder(doc.description)}</div>
                    ${tagsHtml}
                    <div class="e5-actions">
                        ${projectBtnHtml}
                        ${pdfHtml}
                    </div>
                </article>
            `;
        }).join('');

        grid.querySelectorAll('[data-e5-project]').forEach(btn => {
            btn.addEventListener('click', () => {
                openProjectModal(Number(btn.dataset.e5Project), btn, btn.dataset.e5Tab || 'contexte');
            });
        });

        renderTableauSynthese();
    }

    function renderTableauSynthese() {
        const table = document.getElementById('e5Tableau');
        const meta = document.getElementById('e5TableauMeta');
        const data = PORTFOLIO_DATA.tableauSynthese;
        if (!table || !data) return;

        const resolvedUrl = (data.portfolioUrl && data.portfolioUrl.trim() !== '')
            ? data.portfolioUrl
            : window.location.href.split('#')[0];

        if (meta) {
            const isSisr = String(data.option).toUpperCase() === 'SISR';
            meta.innerHTML = `
                <div class="e5-meta-banner">
                    <span>${escapeHtml(data.diplome)}</span>
                    <span class="e5-meta-session">${escapeHtml(data.session)}</span>
                </div>
                <div class="e5-meta-grid">
                    <div><strong>NOM et prénom :</strong> ${escapeHtml(data.nomPrenom)}</div>
                    <div><strong>N° candidat :</strong> ${escapeHtml(data.numeroCandidat)}</div>
                    <div><strong>Centre de formation :</strong> ${escapeHtml(data.centreFormation)}</div>
                    <div><strong>Option :</strong> <span class="e5-opt ${isSisr ? 'is-selected' : ''}">${isSisr ? '☑' : '☐'} SISR</span> &nbsp; <span class="e5-opt ${!isSisr ? 'is-selected' : ''}">${!isSisr ? '☑' : '☐'} SLAM</span></div>
                    <div class="e5-meta-url"><strong>Adresse URL du portfolio :</strong> <code>${escapeHtml(resolvedUrl)}</code></div>
                </div>
            `;
        }

        const headerCols = data.competences.map(c => `
            <th scope="col" class="e5-col-comp">${escapeHtml(c.label)}</th>
        `).join('');

        const criteriaCols = data.competences.map(c => `
            <th scope="col" class="e5-col-criteria">
                <ul class="e5-criteria-list">
                    ${c.items.map(item => `<li>▸ ${escapeHtml(item)}</li>`).join('')}
                </ul>
            </th>
        `).join('');

        const bodyRows = data.groups.map(group => {
            const groupRow = `
                <tr class="e5-group-row">
                    <th scope="colgroup" colspan="${data.competences.length + 2}">${escapeHtml(group.groupTitle)}</th>
                </tr>
            `;
            const itemRows = group.rows.map(row => `
                <tr>
                    <td class="e5-col-real">
                        <div class="e5-real-title">${escapeHtml(row.intitule)}</div>
                        <div class="e5-real-prod"><strong>Documents &amp; productions :</strong> ${escapeHtml(row.productions)}</div>
                    </td>
                    <td class="e5-col-period">${escapeHtml(row.periode)}</td>
                    ${row.checks.map((checked, i) => `
                        <td class="e5-col-check ${checked ? 'is-checked' : ''}" aria-label="${escapeHtml(data.competences[i].label)} : ${checked ? 'Compétence mise en œuvre' : 'Non concernée'}">
                            ${checked ? '<span class="e5-check" aria-hidden="true">X</span>' : '<span class="e5-uncheck" aria-hidden="true">—</span>'}
                        </td>
                    `).join('')}
                </tr>
            `).join('');
            return groupRow + itemRows;
        }).join('');

        table.innerHTML = `
            <thead>
                <tr>
                    <th scope="col" rowspan="2" class="e5-col-real">
                        Réalisations professionnelles
                        <span class="e5-th-sub">(intitulé et liste des documents et productions associés)</span>
                    </th>
                    <th scope="col" rowspan="2" class="e5-col-period">
                        Période
                        <span class="e5-th-sub">(JJ/MM/AA au JJ/MM/AA)</span>
                    </th>
                    ${headerCols}
                </tr>
                <tr class="e5-criteria-row">
                    ${criteriaCols}
                </tr>
            </thead>
            <tbody>
                ${bodyRows}
            </tbody>
        `;

        const printBtn = document.getElementById('e5PrintBtn');
        if (printBtn && !printBtn.dataset.bound) {
            printBtn.dataset.bound = 'true';
            printBtn.addEventListener('click', () => window.print());
        }
    }

    function renderVeille() {
        const grid = document.getElementById('veilleGrid');
        const timeline = document.getElementById('veilleTimeline');
        if (!grid || !timeline) return;

        grid.innerHTML = PORTFOLIO_DATA.veille.map((item, idx) => {
            const axeLabel = item.axe || item.theme || 'Veille';
            const cardTitle = item.title || item.theme || '';
            const dateLabel = item.date || '';
            return `
                <article class="veille-card reveal reveal-delay-${(idx % 3) + 1}">
                    <div class="veille-head">
                        <span class="veille-tag">${escapeHtml(axeLabel)}</span>
                        ${dateLabel ? `<span class="veille-date">${escapeHtml(dateLabel)}</span>` : ''}
                    </div>
                    <h3 class="veille-card-title">${escapeHtml(cardTitle)}</h3>
                    <div class="veille-details">
                        <p><strong>Résumé :</strong> ${formatValueOrPlaceholder(item.resume)}</p>
                        <p><strong>Sources :</strong> ${formatValueOrPlaceholder(item.sources)}</p>
                        <p><strong>Impact entreprises :</strong> ${formatValueOrPlaceholder(item.impact)}</p>
                        <p><strong>Intérêt personnel :</strong> ${formatValueOrPlaceholder(item.interet)}</p>
                    </div>
                </article>
            `;
        }).join('');

        const steps = Array.isArray(PORTFOLIO_DATA.veilleTimeline) ? PORTFOLIO_DATA.veilleTimeline : [];
        timeline.innerHTML = steps.map(step => `
            <div class="veille-step">
                <div class="veille-step-date">${escapeHtml(step.date || '')}</div>
                <div class="veille-step-title">${escapeHtml(step.title || '')}</div>
                <div class="veille-step-source">${escapeHtml(step.detail || '')}</div>
            </div>
        `).join('');
    }

    /* ----------------------------------------------------------------------
       MODALE PLEIN ÉCRAN À ONGLETS & LIGHTBOX
       ---------------------------------------------------------------------- */
    let lastFocusedTrigger = null;
    let lastLightboxTrigger = null;

    const MODAL_TABS = [
        { id: 'contexte', label: 'Description' },
        { id: 'fonctionnalites', label: 'Fonctionnalités' },
        { id: 'solutions', label: 'Architecture' },
        { id: 'technologies', label: 'Technologies' },
        { id: 'competences', label: 'Compétences' },
        { id: 'difficultes', label: 'Difficultés' },
        { id: 'resultats', label: 'Résultats' },
        { id: 'livrables', label: 'Livrables' }
    ];

    function activateModalTab(tabId) {
        const tabsBar = document.getElementById('modalTabs');
        const bodyEl = document.getElementById('modalBody');
        if (!tabsBar || !bodyEl) return;

        tabsBar.querySelectorAll('.modal-tab-btn').forEach(btn => {
            const active = btn.dataset.tabId === tabId;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', String(active));
        });

        bodyEl.querySelectorAll('.modal-tab-panel').forEach(panel => {
            panel.classList.toggle('active', panel.dataset.tabPanel === tabId);
        });

        bodyEl.scrollTop = 0;
    }

    function buildNetworkSchemaSvg() {
        return `
            <svg viewBox="0 0 880 420" class="network-schema-svg" role="img" aria-label="Schéma réseau : OPNsense et segmentation en VLAN 10 Direction, VLAN 20 Informatique et VLAN 30 Invités">
                <defs>
                    <linearGradient id="opnGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#00E5FF" stop-opacity="0.22" />
                        <stop offset="100%" stop-color="#7C3AED" stop-opacity="0.28" />
                    </linearGradient>
                </defs>

                <!-- WAN / Internet -->
                <rect x="335" y="14" width="210" height="46" rx="8" fill="rgba(0,229,255,0.08)" stroke="#00E5FF" stroke-width="1.5" />
                <text x="440" y="34" text-anchor="middle" fill="#00E5FF" font-family="Fira Code, monospace" font-size="12" font-weight="600">INTERNET / WAN</text>
                <text x="440" y="50" text-anchor="middle" fill="#94A3B8" font-family="Fira Code, monospace" font-size="10">NAT / Bridge VMware-VirtualBox</text>

                <!-- Lien WAN -> OPNsense -->
                <line x1="440" y1="60" x2="440" y2="92" stroke="#00E5FF" stroke-width="2" />

                <!-- OPNsense Pare-feu / Routeur -->
                <rect x="265" y="92" width="350" height="68" rx="10" fill="url(#opnGrad)" stroke="#00E5FF" stroke-width="2" />
                <text x="440" y="116" text-anchor="middle" fill="#E6EDF3" font-family="Fira Code, monospace" font-size="13" font-weight="700">OPNsense — Pare-feu &amp; Routeur Inter-VLAN</text>
                <text x="440" y="134" text-anchor="middle" fill="#00E5FF" font-family="Fira Code, monospace" font-size="10.5">GW : 192.168.10.254 · 192.168.20.254 · 192.168.30.254</text>
                <text x="440" y="150" text-anchor="middle" fill="#A78BFA" font-family="Fira Code, monospace" font-size="10">Filtrage · NAT · Relais DHCP → 192.168.20.10</text>

                <!-- Bus de distribution VLAN -->
                <line x1="440" y1="160" x2="440" y2="190" stroke="#00E5FF" stroke-width="2" />
                <line x1="150" y1="190" x2="730" y2="190" stroke="#7C3AED" stroke-width="2" />
                <line x1="150" y1="190" x2="150" y2="220" stroke="#00E5FF" stroke-width="2" />
                <line x1="440" y1="190" x2="440" y2="220" stroke="#00E5FF" stroke-width="2" />
                <line x1="730" y1="190" x2="730" y2="220" stroke="#D72638" stroke-width="2" stroke-dasharray="5 4" />

                <!-- VLAN 10 : Direction -->
                <rect x="30" y="220" width="240" height="175" rx="10" fill="rgba(14,21,45,0.9)" stroke="#00E5FF" stroke-width="1.6" />
                <text x="150" y="244" text-anchor="middle" fill="#00E5FF" font-family="Fira Code, monospace" font-size="12" font-weight="700">VLAN 10 — DIRECTION</text>
                <text x="150" y="263" text-anchor="middle" fill="#E6EDF3" font-family="Fira Code, monospace" font-size="11">192.168.10.0/24</text>
                <text x="150" y="280" text-anchor="middle" fill="#94A3B8" font-family="Fira Code, monospace" font-size="10">GW : 192.168.10.254</text>
                <rect x="48" y="294" width="204" height="84" rx="6" fill="rgba(0,229,255,0.06)" stroke="rgba(0,229,255,0.3)" />
                <text x="150" y="315" text-anchor="middle" fill="#E6EDF3" font-family="Poppins, sans-serif" font-size="11" font-weight="600">Postes Windows 11</text>
                <text x="150" y="334" text-anchor="middle" fill="#94A3B8" font-family="Fira Code, monospace" font-size="9.5">DHCP : .50 → .150</text>
                <text x="150" y="352" text-anchor="middle" fill="#00E5FF" font-family="Fira Code, monospace" font-size="9.5">AD / DNS / GPO : Autorisé</text>
                <text x="150" y="368" text-anchor="middle" fill="#94A3B8" font-family="Fira Code, monospace" font-size="9.5">Accès VLAN 30 : Bloqué</text>

                <!-- VLAN 20 : Informatique -->
                <rect x="310" y="220" width="260" height="175" rx="10" fill="rgba(14,21,45,0.9)" stroke="#7C3AED" stroke-width="1.8" />
                <text x="440" y="244" text-anchor="middle" fill="#A78BFA" font-family="Fira Code, monospace" font-size="12" font-weight="700">VLAN 20 — INFORMATIQUE</text>
                <text x="440" y="263" text-anchor="middle" fill="#E6EDF3" font-family="Fira Code, monospace" font-size="11">192.168.20.0/24</text>
                <text x="440" y="280" text-anchor="middle" fill="#94A3B8" font-family="Fira Code, monospace" font-size="10">GW : 192.168.20.254</text>
                <rect x="328" y="294" width="224" height="84" rx="6" fill="rgba(124,58,237,0.12)" stroke="rgba(167,139,250,0.45)" />
                <text x="440" y="314" text-anchor="middle" fill="#00E5FF" font-family="Fira Code, monospace" font-size="10.5" font-weight="700">DC01 · Windows Server 2022</text>
                <text x="440" y="331" text-anchor="middle" fill="#E6EDF3" font-family="Fira Code, monospace" font-size="10">IP fixe : 192.168.20.10</text>
                <text x="440" y="349" text-anchor="middle" fill="#94A3B8" font-family="Fira Code, monospace" font-size="9.5">AD DS · DNS · DHCP · OU/GPO</text>
                <text x="440" y="367" text-anchor="middle" fill="#A78BFA" font-family="Fira Code, monospace" font-size="9.5">+ Postes IT (DHCP .50 → .150)</text>

                <!-- VLAN 30 : Invités -->
                <rect x="610" y="220" width="240" height="175" rx="10" fill="rgba(14,21,45,0.9)" stroke="#D72638" stroke-width="1.6" />
                <text x="730" y="244" text-anchor="middle" fill="#D72638" font-family="Fira Code, monospace" font-size="12" font-weight="700">VLAN 30 — INVITÉS</text>
                <text x="730" y="263" text-anchor="middle" fill="#E6EDF3" font-family="Fira Code, monospace" font-size="11">192.168.30.0/24</text>
                <text x="730" y="280" text-anchor="middle" fill="#94A3B8" font-family="Fira Code, monospace" font-size="10">GW : 192.168.30.254</text>
                <rect x="628" y="294" width="204" height="84" rx="6" fill="rgba(215,38,56,0.08)" stroke="rgba(215,38,56,0.35)" />
                <text x="730" y="315" text-anchor="middle" fill="#E6EDF3" font-family="Poppins, sans-serif" font-size="11" font-weight="600">Appareils Invités</text>
                <text x="730" y="334" text-anchor="middle" fill="#94A3B8" font-family="Fira Code, monospace" font-size="9.5">DHCP : .50 → .200</text>
                <text x="730" y="352" text-anchor="middle" fill="#10B981" font-family="Fira Code, monospace" font-size="9.5">Internet (WAN) : Autorisé</text>
                <text x="730" y="368" text-anchor="middle" fill="#D72638" font-family="Fira Code, monospace" font-size="9.5">VLAN 10 &amp; 20 : ISOLÉ / BLOQUÉ</text>
            </svg>
        `;
    }

    function openLightbox(imageUrl, caption, triggerEl, isSchemaDiagram = false) {
        const overlay = document.getElementById('lightboxOverlay');
        const captionEl = document.getElementById('lightboxCaption');
        const contentEl = document.getElementById('lightboxContent');
        if (!overlay || !captionEl || !contentEl) return;

        lastLightboxTrigger = triggerEl || document.activeElement;
        captionEl.textContent = caption || 'Aperçu agrandi';

        if (imageUrl && imageUrl.trim() !== '') {
            contentEl.innerHTML = `<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(caption || 'Aperçu du projet')}" />`;
        } else if (isSchemaDiagram) {
            contentEl.innerHTML = `<div class="schema-svg-wrap schema-svg-lightbox">${buildNetworkSchemaSvg()}</div>`;
        } else {
            contentEl.innerHTML = `
                <div class="placeholder-text" style="max-width:520px;">
                    [À COMPLÉTER] Aucune image renseignée pour cet emplacement.<br />
                    Ajoutez votre fichier image dans <strong>js/data.js</strong> (champ <code>imageUrl</code>) pour l'afficher en plein écran dans cette lightbox.
                </div>
            `;
        }

        overlay.hidden = false;
        document.getElementById('lightboxClose').focus();
    }

    function closeLightbox() {
        const overlay = document.getElementById('lightboxOverlay');
        if (!overlay || overlay.hidden) return;
        overlay.hidden = true;
        if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
            lastLightboxTrigger.focus();
        }
    }

    function openProjectModal(index, triggerEl, initialTab = 'contexte') {
        const project = PORTFOLIO_DATA.projects[index];
        if (!project) return;

        lastFocusedTrigger = triggerEl || document.activeElement;
        const overlay = document.getElementById('modalOverlay');
        const categoryEl = document.getElementById('modalCategory');
        const titleEl = document.getElementById('modalTitle');
        const tabsBar = document.getElementById('modalTabs');
        const bodyEl = document.getElementById('modalBody');

        const livrables = project.livrables || {};
        const schema = livrables.schemaReseau || {};
        const hasSchemaImg = Boolean(schema.imageUrl && schema.imageUrl.trim() !== '');
        const hasPdf = Boolean(livrables.docPdf && livrables.docPdf.trim() !== '');
        const addressingRows = Array.isArray(livrables.planAdressage) ? livrables.planAdressage : [];
        const captures = Array.isArray(livrables.captures) ? livrables.captures : [];
        const descParagraphs = Array.isArray(project.description)
            ? project.description
            : [project.contexte || project.description || ''];
        const features = Array.isArray(project.fonctionnalites)
            ? project.fonctionnalites
            : (Array.isArray(project.objectifs) ? project.objectifs : []);
        const resultsHtml = Array.isArray(project.resultats)
            ? `<ul class="modal-list">${project.resultats.map(r => `<li>${escapeHtml(r)}</li>`).join('')}</ul>`
            : `<div class="modal-text">${formatValueOrPlaceholder(project.resultats)}</div>`;

        categoryEl.textContent = `${project.badge || 'Projet'} · ${project.type}`;
        titleEl.textContent = project.title;

        tabsBar.setAttribute('role', 'tablist');
        tabsBar.innerHTML = MODAL_TABS.map(tab => `
            <button type="button" class="modal-tab-btn" role="tab" data-tab-id="${tab.id}" aria-selected="false">
                ${escapeHtml(tab.label)}
            </button>
        `).join('');

        bodyEl.innerHTML = `
            <!-- Onglet Description (+ Problématique) -->
            <div class="modal-tab-panel" data-tab-panel="contexte" role="tabpanel">
                <div class="modal-block">
                    <h3 class="modal-section-title">Domaine du projet</h3>
                    <p class="modal-text">${escapeHtml(project.type)}</p>
                </div>
                <div class="modal-block">
                    <h3 class="modal-section-title">Description détaillée</h3>
                    ${descParagraphs.map(p => `<p class="modal-text" style="margin-bottom:0.75rem;">${formatValueOrPlaceholder(p)}</p>`).join('')}
                </div>
                ${project.problematique ? `
                    <div class="modal-block">
                        <h3 class="modal-section-title">Problématique</h3>
                        <div class="modal-text">${formatValueOrPlaceholder(project.problematique)}</div>
                    </div>
                ` : ''}
            </div>

            <!-- Onglet Fonctionnalités -->
            <div class="modal-tab-panel" data-tab-panel="fonctionnalites" role="tabpanel">
                <div class="modal-block">
                    <h3 class="modal-section-title">Fonctionnalités mises en œuvre</h3>
                    <ul class="modal-list">
                        ${features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}
                    </ul>
                </div>
            </div>

            <!-- Onglet Architecture / Solutions -->
            <div class="modal-tab-panel" data-tab-panel="solutions" role="tabpanel">
                <div class="solutions-grid">
                    ${project.solutions.map(sol => `
                        <div class="solution-card">
                            <h3 class="solution-card-label">${escapeHtml(sol.brique)}</h3>
                            <p class="solution-card-desc">${escapeHtml(sol.detail)}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Onglet Technologies -->
            <div class="modal-tab-panel" data-tab-panel="technologies" role="tabpanel">
                <div class="modal-block">
                    <h3 class="modal-section-title">Technologies utilisées</h3>
                    <div class="modal-tech">
                        ${project.technologies.map(t => `<span>${escapeHtml(t)}</span>`).join('')}
                    </div>
                </div>
            </div>

            <!-- Onglet Compétences -->
            <div class="modal-tab-panel" data-tab-panel="competences" role="tabpanel">
                <div class="modal-block">
                    <h3 class="modal-section-title">Compétences développées</h3>
                    <ul class="modal-list">
                        ${project.competences.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
                    </ul>
                </div>
            </div>

            <!-- Onglet Difficultés -->
            <div class="modal-tab-panel" data-tab-panel="difficultes" role="tabpanel">
                <div class="modal-block">
                    <h3 class="modal-section-title">Difficultés rencontrées et résolutions</h3>
                    <div class="modal-text">${formatValueOrPlaceholder(project.difficultes)}</div>
                </div>
            </div>

            <!-- Onglet Résultats -->
            <div class="modal-tab-panel" data-tab-panel="resultats" role="tabpanel">
                <div class="modal-block">
                    <h3 class="modal-section-title">Résultats obtenus</h3>
                    ${resultsHtml}
                </div>
            </div>

            <!-- Onglet Livrables -->
            <div class="modal-tab-panel" data-tab-panel="livrables" role="tabpanel">
                <!-- Schéma réseau agrandissable -->
                <div class="deliverable-box">
                    <h3 class="modal-section-title">Schéma réseau (cliquer pour agrandir)</h3>
                    <button type="button" class="schema-preview-btn" id="openSchemaLightbox">
                        ${hasSchemaImg
                ? `<img src="${escapeHtml(schema.imageUrl)}" alt="${escapeHtml(schema.caption || 'Schéma réseau')}" />`
                : `<div class="schema-svg-wrap">${buildNetworkSchemaSvg()}</div>`
            }
                        <span>${escapeHtml(schema.caption || 'Schéma réseau')} — Cliquer pour ouvrir en lightbox ⤢</span>
                    </button>
                </div>

                <!-- Plan d'adressage -->
                <div class="deliverable-box">
                    <h3 class="modal-section-title">Plan d'adressage IP par VLAN</h3>
                    <div class="table-responsive">
                        <table class="addressing-table">
                            <thead>
                                <tr>
                                    <th>VLAN / Service</th>
                                    <th>Sous-réseau</th>
                                    <th>Passerelle</th>
                                    <th>Plage DHCP / IP fixes</th>
                                    <th>Rôle &amp; Politique d'accès</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${addressingRows.map(row => `
                                    <tr>
                                        <td><strong>${escapeHtml(row.vlan)}</strong></td>
                                        <td><code>${formatValueOrPlaceholder(row.subnet)}</code></td>
                                        <td><code>${formatValueOrPlaceholder(row.gateway)}</code></td>
                                        <td><code>${escapeHtml(row.dhcpRange || '—')}</code></td>
                                        <td>${escapeHtml(row.role || '—')}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                ${Array.isArray(livrables.equipements) && livrables.equipements.length ? `
                    <!-- Inventaire des équipements -->
                    <div class="deliverable-box">
                        <h3 class="modal-section-title">Équipements &amp; Adresses IP clés</h3>
                        <div class="table-responsive">
                            <table class="addressing-table">
                                <thead>
                                    <tr>
                                        <th>Équipement</th>
                                        <th>VLAN</th>
                                        <th>Adresse(s) IP</th>
                                        <th>Services assurés</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${livrables.equipements.map(eq => `
                                        <tr>
                                            <td><strong>${escapeHtml(eq.nom)}</strong></td>
                                            <td>${escapeHtml(eq.vlan)}</td>
                                            <td><code>${escapeHtml(eq.ip)}</code></td>
                                            <td>${escapeHtml(eq.service)}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ` : ''}

                <!-- Galerie de captures d'écran -->
                <div class="deliverable-box">
                    <h3 class="modal-section-title">Captures d'écran (galerie avec légendes)</h3>
                    <div class="gallery-grid">
                        ${captures.map((cap, cIdx) => {
                const hasImg = Boolean(cap.imageUrl && cap.imageUrl.trim() !== '');
                return `
                                <figure class="gallery-card">
                                    <button type="button" class="gallery-thumb-btn" data-capture-idx="${cIdx}">
                                        ${hasImg
                        ? `<img src="${escapeHtml(cap.imageUrl)}" alt="${escapeHtml(cap.caption)}" />`
                        : `<span class="placeholder-badge">[À COMPLÉTER]</span><span>Aperçu lightbox ⤢</span>`
                    }
                                    </button>
                                    <figcaption class="gallery-caption">${escapeHtml(cap.caption)}</figcaption>
                                </figure>
                            `;
            }).join('')}
                    </div>
                </div>

                <!-- Documentation PDF -->
                <div class="modal-actions">
                    <span class="modal-section-title" style="margin:0;">Documentation technique PDF téléchargeable</span>
                    ${hasPdf
                ? `<a href="${escapeHtml(livrables.docPdf)}" download class="btn btn-solid btn-sm">↓ Télécharger la documentation PDF</a>`
                : `<span class="placeholder-badge">[À COMPLÉTER : Lien PDF dans js/data.js]</span>`
            }
                </div>
            </div>
        `;

        tabsBar.querySelectorAll('.modal-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => activateModalTab(btn.dataset.tabId));
        });

        const schemaBtn = document.getElementById('openSchemaLightbox');
        if (schemaBtn) {
            schemaBtn.addEventListener('click', () => {
                openLightbox(schema.imageUrl || '', schema.caption || 'Schéma réseau', schemaBtn, true);
            });
        }

        bodyEl.querySelectorAll('[data-capture-idx]').forEach(btn => {
            btn.addEventListener('click', () => {
                const cap = captures[Number(btn.dataset.captureIdx)];
                if (cap) openLightbox(cap.imageUrl || '', cap.caption || 'Capture d\'écran', btn);
            });
        });

        activateModalTab(initialTab);

        overlay.hidden = false;
        requestAnimationFrame(() => overlay.classList.add('open'));
        document.body.style.overflow = 'hidden';
        document.getElementById('modalClose').focus();
    }

    function closeProjectModal() {
        const overlay = document.getElementById('modalOverlay');
        if (overlay.hidden) return;
        overlay.classList.remove('open');
        document.body.style.overflow = '';
        setTimeout(() => {
            overlay.hidden = true;
            if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
                lastFocusedTrigger.focus();
            }
        }, prefersReducedMotion ? 0 : 250);
    }

    function setupModal() {
        const closeBtn = document.getElementById('modalClose');
        const overlay = document.getElementById('modalOverlay');
        const lbCloseBtn = document.getElementById('lightboxClose');
        const lbOverlay = document.getElementById('lightboxOverlay');
        if (!closeBtn || !overlay) return;

        closeBtn.addEventListener('click', closeProjectModal);
        overlay.addEventListener('click', e => {
            if (e.target === overlay) closeProjectModal();
        });

        if (lbCloseBtn && lbOverlay) {
            lbCloseBtn.addEventListener('click', closeLightbox);
            lbOverlay.addEventListener('click', e => {
                if (e.target === lbOverlay) closeLightbox();
            });
        }

        document.addEventListener('keydown', e => {
            if (e.key !== 'Escape') return;
            if (lbOverlay && !lbOverlay.hidden) {
                closeLightbox();
            } else if (!overlay.hidden) {
                closeProjectModal();
            }
        });
    }

    /* ----------------------------------------------------------------------
       THÈME CLAIR / SOMBRE
       ---------------------------------------------------------------------- */
    function setupThemeToggle() {
        const root = document.documentElement;
        const btn = document.getElementById('themeToggle');
        const saved = localStorage.getItem('portfolio_theme');
        if (saved === 'light' || saved === 'dark') {
            root.setAttribute('data-theme', saved);
        }

        if (!btn) return;
        btn.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            root.setAttribute('data-theme', next);
            localStorage.setItem('portfolio_theme', next);
        });
    }

    /* ----------------------------------------------------------------------
       NAVBAR MOBILE, LIEN ACTIF & BOUTON RETOUR EN HAUT
       ---------------------------------------------------------------------- */
    function setupNavigation() {
        const toggle = document.getElementById('navToggle');
        const navLinks = document.getElementById('navLinks');
        const links = document.querySelectorAll('.nav-links a');

        if (toggle && navLinks) {
            toggle.addEventListener('click', () => {
                const isOpen = navLinks.classList.toggle('open');
                toggle.setAttribute('aria-expanded', String(isOpen));
            });

            links.forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('open');
                    toggle.setAttribute('aria-expanded', 'false');
                });
            });
        }

        const sectionIds = ['accueil', 'experiences', 'competences', 'projets', 'e5', 'veille', 'contact'];
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    links.forEach(a => a.classList.toggle('active', a.dataset.section === id));
                }
            });
        }, { rootMargin: '-35% 0px -50% 0px' });

        sectionIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) sectionObserver.observe(el);
        });

        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            window.addEventListener('scroll', () => {
                backToTop.classList.toggle('visible', window.scrollY > 450);
            }, { passive: true });

            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            });
        }
    }

    /* ----------------------------------------------------------------------
       SCROLL REVEAL & PARALLAXE LÉGÈRE
       ---------------------------------------------------------------------- */
    function setupRevealAndParallax() {
        const revealEls = document.querySelectorAll('.reveal');
        if (prefersReducedMotion) {
            revealEls.forEach(el => el.classList.add('visible'));
            return;
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

        revealEls.forEach(el => observer.observe(el));

        const parallaxEls = document.querySelectorAll('[data-parallax]');
        if (parallaxEls.length) {
            window.addEventListener('scroll', () => {
                const y = window.scrollY;
                parallaxEls.forEach(el => {
                    const speed = parseFloat(el.dataset.parallax) || 0;
                    el.style.transform = `translateY(${Math.round(y * speed)}px)`;
                });
            }, { passive: true });
        }
    }

    /* ----------------------------------------------------------------------
       FORMULAIRE DE CONTACT AVEC VALIDATION & EMAILJS
       ---------------------------------------------------------------------- */
    function setupContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        if (typeof window.emailjs !== 'undefined') {
            window.emailjs.init({ publicKey: '6fC6TIIChkeukNd10' });
        }

        const nameEl = document.getElementById('contactName');
        const emailEl = document.getElementById('contactEmail');
        const phoneEl = document.getElementById('contactPhone');
        const msgEl = document.getElementById('contactMsg');
        const errName = document.getElementById('errorName');
        const errEmail = document.getElementById('errorEmail');
        const errMsg = document.getElementById('errorMsg');
        const feedback = document.getElementById('formFeedback');
        const submitBtn = document.getElementById('contactSubmitBtn');

        function setFieldState(input, errorEl, message) {
            const invalid = Boolean(message);
            input.classList.toggle('invalid', invalid);
            input.setAttribute('aria-invalid', String(invalid));
            errorEl.textContent = message;
            return !invalid;
        }

        function validate() {
            const nameVal = nameEl.value.trim();
            const emailVal = emailEl.value.trim();
            const msgVal = msgEl.value.trim();
            const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

            const v1 = setFieldState(nameEl, errName, nameVal.length < 2 ? 'Veuillez saisir votre nom (2 caractères minimum).' : '');
            const v2 = setFieldState(emailEl, errEmail, !emailOk ? 'Veuillez saisir une adresse email valide.' : '');
            const v3 = setFieldState(msgEl, errMsg, msgVal.length < 10 ? 'Veuillez rédiger un message d\'au moins 10 caractères.' : '');

            return v1 && v2 && v3;
        }

        [nameEl, emailEl, msgEl].forEach(input => {
            input.addEventListener('input', () => {
                if (input.classList.contains('invalid')) validate();
            });
        });

        form.addEventListener('submit', e => {
            e.preventDefault();
            feedback.textContent = '';
            feedback.className = 'form-feedback';

            if (!validate()) {
                feedback.textContent = 'Merci de corriger les champs signalés.';
                feedback.classList.add('error');
                return;
            }

            if (typeof window.emailjs === 'undefined') {
                feedback.textContent = 'Service d\'envoi indisponible hors ligne. Utilisez l\'email direct ci-contre.';
                feedback.classList.add('error');
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = 'Envoi en cours...';

            const templateParams = {
                from_name: nameEl.value.trim(),
                from_email: emailEl.value.trim(),
                reply_to: emailEl.value.trim(),
                phone: phoneEl.value.trim(),
                phone_number: phoneEl.value.trim(),
                telephone: phoneEl.value.trim(),
                message: msgEl.value.trim(),
                to_email: 'oumarisid@gmail.com'
            };

            window.emailjs.send('service_dtubd7p', 'template_8pnr8mm', templateParams)
                .then(() => {
                    feedback.textContent = 'Message envoyé avec succès. Merci pour votre retour !';
                    feedback.classList.add('success');
                    form.reset();
                })
                .catch(err => {
                    console.error('EmailJS Error:', err);
                    feedback.textContent = 'Échec de l\'envoi. Vous pouvez écrire directement à oumarisid@gmail.com.';
                    feedback.classList.add('error');
                })
                .finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<span>Envoyer le message</span><span aria-hidden="true">→</span>';
                });
        });
    }

    /* ----------------------------------------------------------------------
       CANVAS BACKGROUND (GRILLE + PARTICULES SOBRES) & CURSEUR
       ---------------------------------------------------------------------- */
    function setupCanvasAndCursor() {
        const cursorGlow = document.getElementById('cursorGlow');
        if (cursorGlow && !prefersReducedMotion) {
            document.addEventListener('mousemove', e => {
                cursorGlow.style.left = `${e.clientX}px`;
                cursorGlow.style.top = `${e.clientY}px`;
            }, { passive: true });
        }

        const canvas = document.getElementById('bg-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let particles = [];

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            const count = Math.min(Math.floor((width * height) / 18000), 65);
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 1.4 + 0.4,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                alpha: Math.random() * 0.45 + 0.1,
                isRed: Math.random() > 0.88
            }));
        }

        function drawFrame() {
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            ctx.clearRect(0, 0, width, height);

            ctx.strokeStyle = isLight ? 'rgba(0, 119, 182, 0.045)' : 'rgba(0, 229, 255, 0.03)';
            ctx.lineWidth = 1;
            const spacing = 64;

            for (let x = 0; x < width; x += spacing) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            for (let y = 0; y < height; y += spacing) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }

            particles.forEach(p => {
                if (!prefersReducedMotion) {
                    p.x += p.vx;
                    p.y += p.vy;
                    if (p.x < 0 || p.x > width) p.vx *= -1;
                    if (p.y < 0 || p.y > height) p.vy *= -1;
                }
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                const rgb = p.isRed
                    ? (isLight ? '200, 30, 50' : '215, 38, 56')
                    : (isLight ? '0, 119, 182' : '0, 229, 255');
                ctx.fillStyle = `rgba(${rgb}, ${isLight ? p.alpha * 0.65 : p.alpha})`;
                ctx.fill();
            });

            if (!prefersReducedMotion) {
                requestAnimationFrame(drawFrame);
            }
        }

        resize();
        window.addEventListener('resize', resize);
        drawFrame();
    }

    /* ----------------------------------------------------------------------
       LOADER INITIAL
       ---------------------------------------------------------------------- */
    function hideLoader() {
        const loader = document.getElementById('pageLoader');
        if (!loader) return;
        const delay = prefersReducedMotion ? 0 : 420;
        setTimeout(() => loader.classList.add('hidden'), delay);
    }

    /* ----------------------------------------------------------------------
       INITIALISATION
       ---------------------------------------------------------------------- */
    document.addEventListener('DOMContentLoaded', () => {
        renderExperiences();
        renderSkills();
        renderProjects();
        renderE5();
        renderVeille();

        setupModal();
        setupThemeToggle();
        setupNavigation();
        setupRevealAndParallax();
        setupContactForm();
        setupCanvasAndCursor();

        const yearEl = document.getElementById('footerYear');
        if (yearEl) yearEl.textContent = String(new Date().getFullYear());

        hideLoader();
    });
})();
