import gameLogo from '../assets/00_full_logo_assembled.png';
import gilfordFallback from '../assets/gilford_idle.gif';
import gilfordAnimation from '../assets/gilford_idle.webp';
import './stylings/Home.css';

const homeLinks = [
    { label: 'FBK Labs', href: '/Calculator' },
    { label: 'Level Guides', href: '/Home' },
    { label: 'Shopping Guide', href: '/Home' },
    { label: 'Spoiler Free Roaming Encounters', href: '/Home' },
    { label: 'Draft League', href: '/Home' },
];

export default function Home() {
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
                    <source srcSet={gilfordAnimation} type="image/webp" />
                    <img className="home-character" src={gilfordFallback} alt="" />
                </picture>
            </div>
        </main>
    );
}