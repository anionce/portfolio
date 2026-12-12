import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { content } from './content';

describe('Freelance mode', () => {
	it('keeps the services section hidden by default', () => {
		render(<App />);
		expect(screen.queryByRole('heading', { name: 'Services' })).not.toBeInTheDocument();
		expect(screen.queryByText('The problem')).not.toBeInTheDocument();
		expect(screen.getByText(content.en.projects.items[0].description)).toBeInTheDocument();
	});

	it('shows services, a nav link and case studies when turned on', () => {
		render(<App showServices />);
		expect(screen.getByRole('heading', { name: 'Services' })).toBeInTheDocument();
		for (const service of content.en.services.items) {
			expect(screen.getByRole('heading', { name: service.title })).toBeInTheDocument();
		}
		expect(screen.getAllByRole('link', { name: 'Services' })[0]).toHaveAttribute('href', '#services');
		expect(screen.getByRole('link', { name: content.en.services.cta })).toHaveAttribute('href', '#contact');
		expect(screen.getAllByText('The problem')).toHaveLength(
			content.en.projects.items.filter(project => project.caseStudy).length
		);
	});

	it('translates the services section', async () => {
		const user = userEvent.setup();
		render(<App showServices />);
		await user.click(screen.getAllByRole('button', { name: 'ES' })[0]);
		expect(screen.getByRole('heading', { name: 'Servicios' })).toBeInTheDocument();
		expect(screen.getAllByText('El problema').length).toBeGreaterThan(0);
	});
});
