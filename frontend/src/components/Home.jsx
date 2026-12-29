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
    { label: 'Level Guides: Yugi, Kaiba, Joey', href: 'https://docs.google.com/spreadsheets/d/1df74hPpq47US1fFB93qKrAvWtf-SsWheCnl0dVLyzqs/edit?pli=1&gid=0#gid=0' },
    { label: 'Shopping Guide', href: 'https://docs.google.com/spreadsheets/d/1uVO4AYOvpv29_KifhgCPxwQ0oBzc4c86ZIuRR2qek4A/edit?gid=0#gid=0' },
    { label: 'Spoiler Free Roaming Encounters', href: 'https://docs.google.com/spreadsheets/d/1oo9WyEisAqQrtzutF2gqJyzYK7Dxp2pMXpVx0GE-8A0/edit?gid=1191218491#gid=1191218491' },
    { label: 'Draft League', href: 'https://docs.google.com/document/d/1hBo7o7mFRMNz9Dsrwv3u09KdnTgSLsVe9hedWx4APqM/edit?tab=t.0' },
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