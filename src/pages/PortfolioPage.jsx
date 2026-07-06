import ProjectHoverGrid from '../components/ProjectHoverGrid';

function PortfolioPage({ projects }) {
  return (
    <main className="portfolio-shell">
      <h1>Lumiere Lens</h1>
      <ProjectHoverGrid projects={projects} />
    </main>
  );
}

export default PortfolioPage;
