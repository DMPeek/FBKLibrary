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
            <nav className="home-links" aria-label="Main navigation">
                {homeLinks.map(({ label, href }) => (
                    <a key={label} href={href}>{label}</a>
                ))}
                <span className="home-link-disabled" aria-disabled="true">
                    Hall of Fame (Coming Soon)
                </span>
            </nav>
        </main>
    );
}