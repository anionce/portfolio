import { useState } from 'react';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { TagSection } from './components/TagSection';
import { content, STACK, type Lang } from './content';
import { SHOW_SERVICES } from './lib/features';
import { storedLanguage, storeLanguage } from './lib/language';
import './index.css';

export const App = ({ showServices = SHOW_SERVICES }: { showServices?: boolean }) => {
	const [lang, setLang] = useState<Lang>(storedLanguage);
	const t = content[lang];

	const changeLang = (next: Lang) => {
		setLang(next);
		storeLanguage(next);
	};

	return (
		<div className='app'>
			<Header t={t} lang={lang} onLangChange={changeLang} showServices={showServices} />
			<main>
				<Hero t={t} />
				<div className='divider container' />
				{showServices && <Services t={t} />}
				<Projects t={t} asCaseStudies={showServices} />
				<About t={t} />
				<Experience t={t} />
				<TagSection heading={t.stack.heading} items={STACK} />
				<TagSection heading={t.languages.heading} items={t.languages.items} />
			</main>
			<Footer t={t} />
		</div>
	);
};
