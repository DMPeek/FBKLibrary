import '../styles.css';
import { glossaryCategories } from '../assets/glossary';

export default function Glossary() {
    return (
        <div>
            <header className="header-bar">
                <div className="header-left">
                    <a href="/" className="logo">FBK Labs</a>
                </div>
                <nav className="header-right">
                    <a href="/">Calculator</a>
                    <a href="/Orbs">Orbs</a>
                    <a href="/TeamBuilder">Team Builder</a>
                    <a href="/Glossary">Glossary</a>
                    <a href="/MarshallStats">Marshall Stats</a>
                </nav>
            </header>
            <main className="main-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100vw', minHeight: 'calc(100vh - 56px)', boxSizing: 'border-box', marginTop: '56px', padding: '32px 24px' }}>
                <h1 id="glossary-title" style={{ width: 'min(100%, 1080px)', padding: '0 0 20px', color: '#ffb300', fontSize: '1.5rem', textAlign: 'left' }}>FBK Vocabulary Glossary</h1>
                {glossaryCategories.map(({ id, title, entries }) => (
                    <section key={id} aria-labelledby={`${id}-title`} style={{ width: 'min(100%, 1080px)', marginBottom: '28px', border: '1px solid rgba(255, 255, 255, 0.2)', borderTop: '4px solid #ffb300', background: 'rgba(24, 20, 62, 0.88)', boxShadow: '0 12px 36px rgba(0, 0, 0, 0.24)' }}>
                        <h2 id={`${id}-title`} style={{ padding: '20px 24px 16px', color: '#ffb300', fontSize: '1.3rem', textAlign: 'left' }}>{title}</h2>
                        <table style={{ width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse', color: '#fff', fontSize: '1rem', lineHeight: 1.5 }}>
                            <colgroup>
                                <col style={{ width: '20%' }} />
                                <col style={{ width: '80%' }} />
                            </colgroup>
                            <thead style={{ background: 'linear-gradient(90deg, #6a1b9a 0%, #283593 100%)', color: '#ffb300', textAlign: 'left' }}>
                                <tr>
                                    <th scope="col" style={{ padding: '16px 20px' }}>Term</th>
                                    <th scope="col" style={{ padding: '16px 20px' }}>Definition</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* Preserve entry IDs so existing glossary links still jump to the right row. */}
                                {entries.map(({ id: entryId, term, definition }, index) => (
                                    <tr id={entryId} key={term} className="glossary-entry-row" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.16)', background: index % 2 === 1 ? 'rgba(255, 255, 255, 0.045)' : 'transparent' }}>
                                        <th scope="row" style={{ width: '20%', padding: '16px 20px', borderRight: '1px solid rgba(255, 179, 0, 0.38)', color: '#ffd45b', textAlign: 'left', verticalAlign: 'top', overflowWrap: 'anywhere' }}>{term}</th>
                                        <td style={{ width: '80%', padding: '16px 20px', verticalAlign: 'top', overflowWrap: 'anywhere' }}>{definition}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                ))}
            </main>
        </div>
    );
};


















