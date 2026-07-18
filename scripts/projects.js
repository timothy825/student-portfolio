const projectsData = [
    {
        title: "PortScanner Pro",
        desc: "A network port scanning tool that identifies open ports and vulnerabilities layout surfaces efficiently.",
        tech: ["HTML", "CSS", "JavaScript", "Python"],
        status: "completed",
        badgeClass: "badge-complete",
        statusText: "Completed",
        icon: "📡"
    },
    {
        title: "Password Analyzer",
        desc: "A password strength analyzer that checks password complexity, mathematical entropy thresholds and system breaches.",
        tech: ["HTML", "CSS", "JavaScript"],
        status: "completed",
        badgeClass: "badge-complete",
        statusText: "Completed",
        icon: "🔑"
    },
    {
        title: "Firewall Monitor",
        desc: "Real-time firewall monitoring interface infrastructure displaying live simulation packets via clean layout hooks.",
        tech: ["HTML", "CSS", "JavaScript", "D3.js"],
        status: "in-progress",
        badgeClass: "badge-progress",
        statusText: "In Progress",
        icon: "🧱"
    },
    {
        title: "Encryption Tool",
        desc: "Simple encryption/decryption tool using various standard algorithms including Caesar cipher, Base64, and XOR encoding blocks.",
        tech: ["HTML", "CSS", "JavaScript"],
        status: "planning",
        badgeClass: "badge-progress",
        statusText: "Planning",
        icon: "🔐"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('projects-container');
    const searchInput = document.getElementById('project-search');
    const filterBtns = document.querySelectorAll('.filter-btn');

    if (!grid) return;

    function renderProjects(filter = 'all', query = '') {
        grid.innerHTML = '';
        const lowerQuery = query.toLowerCase();

        const filtered = projectsData.filter(p => {
            const matchesFilter = filter === 'all' || p.status === filter;
            const matchesSearch = p.title.toLowerCase().includes(lowerQuery) || 
                                  p.desc.toLowerCase().includes(lowerQuery) ||
                                  p.tech.some(t => t.toLowerCase().includes(lowerQuery));
            return matchesFilter && matchesSearch;
        });

        if (filtered.length === 0) {
            grid.innerHTML = `<div class="empty-state" style="grid-column: 1/-1;">No data clusters match your search queries.</div>`;
            return;
        }

        filtered.forEach(p => {
            const card = document.createElement('article');
            card.className = 'project-card';
            
            const techTagsHTML = p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

            card.innerHTML = `
                <div class="project-img-holder">
                    <span class="project-icon-placeholder">${p.icon}</span>
                    <span class="badge ${p.badgeClass} project-status-tag">${p.statusText}</span>
                </div>
                <div class="project-content">
                    <h3>${p.title}</h3>
                    <p>${p.desc}</p>
                    <div class="tech-tags">${techTagsHTML}</div>
                    <a href="#" class="btn btn-secondary" style="margin-top:auto; font-size:0.8rem; padding:0.5rem 1rem; text-align:center; justify-content:center;">Explore Source Repository</a>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.getAttribute('data-filter'), searchInput.value);
        });
    });

    searchInput.addEventListener('input', () => {
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        renderProjects(activeFilter, searchInput.value);
    });

    renderProjects();
});