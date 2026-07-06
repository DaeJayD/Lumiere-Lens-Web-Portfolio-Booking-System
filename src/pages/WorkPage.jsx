import EditableInfoCard from '../components/EditableInfoCard';

function WorkPage({ projects }) {
  return (
    <main className="work-page">
      <section className="work-intro">
        <p>Selected work</p>
        <h1>Scrollable shoot archive with editable project information.</h1>
      </section>
      <section className="work-list" aria-label="Photographer work archive">
        {projects.map((project, index) => (
          <article className="work-item" key={`${project.title}-${index}`}>
            <div className="work-gallery">
              <img className="work-gallery__hero" src={project.images[0]} alt={`${project.title} main photograph`} />
              <div className="work-gallery__strip">
                {project.images.slice(1).map((image, imageIndex) => (
                  <img src={image} alt={`${project.title} photograph ${imageIndex + 2}`} key={image} />
                ))}
              </div>
            </div>
            <div className="work-copy">
              <p>{String(index + 1).padStart(2, '0')}</p>
              <h2>{project.title}</h2>
              <EditableInfoCard project={project} />
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default WorkPage;
