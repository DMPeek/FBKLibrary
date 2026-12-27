import { useState } from 'react';
import gameLogo from '../assets/00_full_logo_assembled.png';
import './stylings/Home.css';

const webpAnimations = import.meta.glob(
    '../assets/Kaizo monster idles - no card/WebP/*.webp',
    { eager: true, query: '?url', import: 'default' }
);
const gifAnimationsByName = new Map(
    Object.entries(import.meta.glob(
        '../assets/Kaizo monster idles - no card/GIF/*.gif',
        { eager: true, query: '?url', import: 'default' }
    )).map(([path, url]) => [
        path.split('/').pop().replace(/\.gif$/i, ''),
        url,
    ])
);
const monsterAnimations = Object.entries(webpAnimations).map(([path, webp]) => {
    const name = path.split('/').pop().replace(/\.webp$/i, '');
    const gif = gifAnimationsByName.get(name);
    if (!gif) {
        throw new Error(`Missing GIF fallback for monster animation: ${name}`);
    }
    return { name, webp, gif };
});

if (monsterAnimations.length === 0) {
    throw new Error('No WebP monster animations were found.');
}

const homeLinks = [
    { label: 'FBK Labs', href: '/Calculator' },
    { label: 'Level Guides', href: 'https://docs.google.com/spreadsheets/d/1_gngIjRrCRPt5UtrTde_dVIBCFNxgpC15G2oLCHLnH0/edit?gid=0#gid=0' },
    { label: 'Shopping Guide', href: '/Home' },
    { label: 'Spoiler Free Roaming Encounters', href: '/Home' },
    { label: 'Draft League', href: '/Home' },
];

export default function Home() {
    const [monster] = useState(
        () => monsterAnimations[Math.floor(Math.random() * monsterAnimations.length)]
    );

    return (
        <main className="home-page">
            <h1 className="home-title">
                <img src={gameLogo} alt="Yu-Gi-Oh! The Falsebound Kingdom" />
            </h1>
            <div className="home-content">
                <nav className="home-links" aria-label="Main navigation">
                    {homeLinks.map(({ label, href }) => (
                        <a key={label} href={href}>{label}</a>
                    ))}
                    <span className="home-link-disabled" aria-disabled="true">
                        Hall of Fame (Coming Soon)
                    </span>
                </nav>
                <picture>
                    <source srcSet={monster.webp} type="image/webp" />
                    <img className="home-character" src={monster.gif} alt={monster.name} />
                </picture>
            </div>
        </main>
    );
}