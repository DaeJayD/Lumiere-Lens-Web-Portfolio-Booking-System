import { useMemo, useState } from 'react';
import PopImage from '../components/PopImage';
import { categories } from '../data/projects';

function WorksPage({ projects, onNavigate }) {
  const [category, setCategory] = useState('All');
  const visibleProjects = useMemo(() => category === 'All' ? projects : projects.filter((project) => project.category === category), [category, projects]);

  return (
    <main className="works-page">
      <section className="works-runway" aria-label="Model portfolio index">
        {visibleProjects.map((project, index) => (
          <article className={'model-card model-' + (index + 1)} key={project.slug}>
            <PopImage src={project.thumb} alt={project.title + ' portfolio cover'} className="model-image" asButton onClick={() => onNavigate('work', project.slug)} />
            <button className="model-title" onClick={() => onNavigate('work', project.slug)}><span>{project.model}</span></button>
          </article>
        ))}
      </section>
      <div className="category-strip" aria-label="Portfolio categories">
        <strong>Photo</strong>
        {categories.map((item) => <button className={category === item ? 'active' : ''} key={item} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
    </main>
  );
}

export default WorksPage;
