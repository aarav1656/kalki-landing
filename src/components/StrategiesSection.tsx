export default function StrategiesSection() {
    const strategies = [
        {
            title: 'Arbitrage',
            description: 'Exploit price discrepancies across Polymarket, Limitless, and Kalshi. Capture risk-free spreads when the same event is mispriced on different venues.',
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M8 3v3a2 2 0 0 1-2 2H3" />
                    <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
                    <path d="M3 16h3a2 2 0 0 1 2 2v3" />
                    <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
                </svg>
            ),
            gradient: 'from-emerald-500 to-teal-500',
        },
        {
            title: 'Momentum',
            description: 'Ride price trends using volume spikes, sentiment shifts, and technical signals. Enter early on directional moves before the crowd catches on.',
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                </svg>
            ),
            gradient: 'from-cyan-500 to-blue-500',
        },
        {
            title: 'Copy Trading',
            description: 'Mirror the positions of top-performing traders automatically. Our social signals track proven winners and execute their moves in your portfolio.',
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ),
            gradient: 'from-purple-500 to-pink-500',
        },
        {
            title: 'Market Making',
            description: 'Provide liquidity and earn the bid-ask spread. Automated quoting with dynamic pricing based on volatility and inventory risk.',
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
            ),
            gradient: 'from-orange-500 to-amber-500',
        },
    ];

    return (
        <section className="section bg-[rgba(16,16,24,0.3)]" id="strategies">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    <span className="gradient-text">Trading Strategies</span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Four proven approaches to prediction markets, engineered for sophisticated traders.
                </p>
            </div>

            <div className="grid-2">
                {strategies.map((strategy, index) => (
                    <div key={index} className="glass p-8 card-hover">
                        {/* Icon */}
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${strategy.gradient} bg-opacity-20 flex items-center justify-center mb-5`}
                            style={{ background: `linear-gradient(135deg, ${strategy.gradient.includes('emerald') ? 'rgba(16, 185, 129, 0.2)' : strategy.gradient.includes('cyan') ? 'rgba(6, 182, 212, 0.2)' : strategy.gradient.includes('purple') ? 'rgba(168, 85, 247, 0.2)' : 'rgba(249, 115, 22, 0.2)'}, transparent)` }}>
                            <span className={`text-${strategy.gradient.split('-')[1]}-400`} style={{ color: strategy.gradient.includes('emerald') ? '#34d399' : strategy.gradient.includes('cyan') ? '#22d3ee' : strategy.gradient.includes('purple') ? '#c084fc' : '#fb923c' }}>
                                {strategy.icon}
                            </span>
                        </div>

                        <h3 className="text-xl font-semibold mb-3">{strategy.title}</h3>
                        <p className="text-gray-400 leading-relaxed">{strategy.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
