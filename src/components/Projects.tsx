import type { Content } from '../content';
import { ExternalLink } from './ExternalLink';

type ProjectsProps = {
	t: Content;
	/** Show case studies (problem → solution → result) and put those projects first. */
	asCaseStudies?: boolean;
};

export const Projects = ({ t, asCaseStudies = false }: ProjectsProps) => {
	const items = asCaseStudies
		? [...t.projects.items].sort((a, b) => Number(Boolean(b.caseStudy)) - Number(Boolean(a.caseStudy)))
		: t.projects.items;
	const labels = t.projects.caseLabels;

	return (
		<section id='projects' className='container section'>
			<h2>{t.projects.heading}</h2>
			<div className='projects-grid'>
				{items.map(project => (
					<article key={project.title} className='card'>
						<div className='card-image'>
							<img src={project.image} alt={project.title} loading='lazy' />
						</div>
						<h3>{project.title}</h3>
						{asCaseStudies && project.caseStudy ? (
							<dl className='case-study'>
								<dt>{labels.problem}</dt>
								<dd>{project.caseStudy.problem}</dd>
								<dt>{labels.solution}</dt>
								<dd>{project.caseStudy.solution}</dd>
								<dt>{labels.result}</dt>
								<dd>{project.caseStudy.result}</dd>
							</dl>
						) : (
							<p>{project.description}</p>
						)}
						<div className='tags'>
							{project.tech.map(tech => (
								<span key={tech}>{tech}</span>
							))}
						</div>
						<div className='links'>
							{project.demo && <ExternalLink href={project.demo}>{t.projects.liveDemo}</ExternalLink>}
							<ExternalLink href={project.github}>{t.projects.github}</ExternalLink>
						</div>
					</article>
				))}
			</div>
		</section>
	);
};
