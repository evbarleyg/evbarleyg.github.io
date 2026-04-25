const grid = document.querySelector('#project-grid');

function tagList(tags) {
  return tags.map((tag) => `<span>${tag}</span>`).join('');
}

function card(project) {
  return `
    <article class="project-card">
      <div class="placeholder" aria-hidden="true"></div>
      <div>
        <p class="type">${project.type}</p>
        <h3>${project.name}</h3>
      </div>
      <p class="description">${project.description}</p>
      <div class="tags" aria-label="${project.name} stack">${tagList(project.stack)}</div>
      <p class="demo-status">${project.demoStatus}</p>
      <div class="links">
        <a href="${project.repoUrl}">GitHub repo</a>
        <a href="${project.demoUrl}">Live demo</a>
      </div>
    </article>
  `;
}

async function loadProjects() {
  try {
    const response = await fetch('./projects.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const projects = await response.json();
    grid.innerHTML = projects.map(card).join('');
  } catch (error) {
    grid.innerHTML = `
      <article class="project-card">
        <p class="type">Portfolio data</p>
        <h3>Projects unavailable</h3>
        <p class="description">The project list could not be loaded. Run this site through a local web server so the JSON file can be fetched.</p>
      </article>
    `;
  }
}

loadProjects();
