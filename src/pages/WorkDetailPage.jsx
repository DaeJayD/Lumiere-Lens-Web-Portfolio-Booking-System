import PopImage from '../components/PopImage';

function WorkDetailPage({ project, projects, onNavigate }) {
  const index = projects.findIndex((item) => item.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="detail-page">
      <aside className="detail-copy">
        <h1>{project.title}</h1>
        <p>Scroll to view <span>{String(index + 1).padStart(2, '0')}/{String(projects.length).padStart(2, '0')}</span></p>
        <button onClick={() => onNavigate('work', prev.slug)}>Prev</button>
      </aside>
      <section className="detail-gallery" aria-label={project.title + ' gallery'}>
        {project.images.map((image, imageIndex) => <PopImage key={image} src={image} alt={project.title + ' photograph ' + (imageIndex + 1)} className={'detail-image detail-image-' + (imageIndex + 1)} />)}
      </section>
      <button className="next-work" onClick={() => onNavigate('work', next.slug)}>Next</button>
      <section className="detail-meta">
        <p>{project.category}</p><p>{project.client}</p><p>{project.location}</p><p>{project.info}</p>
      </section>
    </main>
  );
}

export default WorkDetailPage;
