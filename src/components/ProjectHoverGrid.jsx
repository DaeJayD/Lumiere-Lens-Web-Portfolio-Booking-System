function ProjectHoverGrid({ projects }) {
  return (
    <section className="preview-field" aria-label="Portfolio projects">
      {projects.map((project, index) => (
        <article className={`project-card project-${index + 1}`} key={`${project.title}-${index}`}>
          <button className="project-preview" type="button" aria-label={`Preview ${project.title}`}>
            <img src={project.thumb} alt={`${project.title} photoshoot preview`} />
            <span>{project.title}</span>
          </button>
          <div className="shoot-reveal" aria-hidden="true">
            <img className="shot shot-one" src={project.images[0]} alt="" />
            <img className="shot shot-two" src={project.images[1]} alt="" />
            <img className="shot shot-three" src={project.images[2]} alt="" />
            <img className="shot shot-four" src={project.images[3]} alt="" />
            <img className="shot shot-five" src={project.images[4]} alt="" />
            <div className="shoot-title">
              <p>{project.category}</p>
              <h2>{project.title}</h2>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export default ProjectHoverGrid;
