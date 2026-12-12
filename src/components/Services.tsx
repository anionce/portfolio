import type { Content } from '../content';

export const Services = ({ t }: { t: Content }) => (
	<section id='services' className='container section'>
		<h2>{t.services.heading}</h2>
		<p className='services-intro'>{t.services.intro}</p>
		<div className='services-grid'>
			{t.services.items.map(service => (
				<article key={service.title} className='card service'>
					<h3>{service.title}</h3>
					<p>{service.description}</p>
					<strong className='service-price'>{service.price}</strong>
					<small>{t.services.includesLabel}</small>
					<ul>
						{service.includes.map(item => (
							<li key={item}>{item}</li>
						))}
					</ul>
				</article>
			))}
		</div>
		<div className='services-footer'>
			<span>{t.services.price}</span>
			<a className='primary' href='#contact'>
				{t.services.cta}
			</a>
		</div>
	</section>
);
