'use client';
import { useState } from 'react';
import { projects } from '../data/projects';
import Icon from './Icon';

const filters = [['all', 'All'], ['oc', 'OpenCart'], ['py', 'Python']];
const labels = { oc: 'OpenCart', py: 'Python' };

export default function Projects() {
  const [filter, setFilter] = useState('all');

  return (
    <>
      <div className="filters">
        {filters.map(([key, label]) => (
          <button key={key} className={filter === key ? 'active' : ''} onClick={() => setFilter(key)}>{label}</button>
        ))}
      </div>
      <div className="grid g4">
        {projects.filter(p => filter === 'all' || p.type === filter).map(p => (
          <article className="card project" key={p.name}>
            <div className="plate"><img src={`/assets/logos/${p.logo}`} alt="" /></div>
            <div className="body">
              <h3>{p.url ? <a href={p.url} target="_blank" rel="noopener">{p.name} <Icon name="external" size={14} /></a> : p.name}</h3>
              <ul className="chips"><li>{labels[p.type]}</li></ul>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
