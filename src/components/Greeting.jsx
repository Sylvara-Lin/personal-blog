import { useState } from 'preact/hooks';

export default function Greeting({ messages }) {

    const randomMessage = () => messages[(Math.floor(Math.random() * messages.length))];

    const [greeting, setGreeting] = useState(messages[0]);

    return (
        <div class="greeting-wrapper">
            <h3>{greeting}！感谢来访！</h3>
            <button class="liquid-glass-btn" onClick={() => setGreeting(randomMessage())}>
                新的欢迎语
            </button>
            <style jsx>{`
                .greeting-wrapper {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 0.75rem;
                }

                .liquid-glass-btn {
                    padding: 0.55rem 1.25rem;
                    border-radius: 9999px;
                    border: 1px solid rgba(255, 255, 255, 0.35);
                    background: rgba(255, 255, 255, 0.22);
                    backdrop-filter: blur(16px) saturate(180%);
                    -webkit-backdrop-filter: blur(16px) saturate(180%);
                    color: #4a5568;
                    font-size: 0.9rem;
                    font-weight: 500;
                    cursor: pointer;
                    box-shadow:
                        0 4px 12px rgba(0, 0, 0, 0.06),
                        inset 0 1px 0 rgba(255, 255, 255, 0.45);
                    transition: all 0.3s ease;
                }

                .liquid-glass-btn:hover {
                    background: rgba(255, 255, 255, 0.32);
                    transform: translateY(-2px);
                    box-shadow:
                        0 8px 20px rgba(0, 0, 0, 0.1),
                        inset 0 1px 0 rgba(255, 255, 255, 0.55);
                }

                .liquid-glass-btn:active {
                    transform: translateY(0);
                }

                :global(html.dark) .liquid-glass-btn {
                    background: rgba(30, 30, 30, 0.35);
                    border-color: rgba(255, 255, 255, 0.18);
                    color: #e2e8f0;
                    box-shadow:
                        0 4px 12px rgba(0, 0, 0, 0.2),
                        inset 0 1px 0 rgba(255, 255, 255, 0.1);
                }

                :global(html.dark) .liquid-glass-btn:hover {
                    background: rgba(30, 30, 30, 0.45);
                    box-shadow:
                        0 8px 20px rgba(0, 0, 0, 0.3),
                        inset 0 1px 0 rgba(255, 255, 255, 0.15);
                }
            `}</style>
        </div>
    );
}
