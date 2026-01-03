export default function HowItWorksSection() {
    const steps = [
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                </svg>
            ),
            title: 'Scan',
            description: 'Aggregate real-time market data across Polymarket, Limitless/Myriad, and Kalshi to identify opportunities.',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 20V10" />
                    <path d="M18 20V4" />
                    <path d="M6 20v-4" />
                </svg>
            ),
            title: 'Decide',
            description: 'Our strategy engine analyzes arbitrage spreads, momentum signals, and top trader activity to generate high-conviction trades.',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
            ),
            title: 'Execute',
            description: 'Smart order routing with built-in risk rules—position limits, max daily loss, and circuit breakers to protect your capital.',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect width="20" height="14" x="2" y="5" rx="2" />
                    <path d="M2 10h20" />
                </svg>
            ),
            title: 'Monitor',
            description: 'Track P&L, exposure, win rate, and drawdown in real-time. Get alerts when markets move or limits are hit.',
        },
    ];

    return (
        <section className="section" id="how-it-works">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    How <span className="gradient-text">Kalki</span> Works
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    From market scanning to trade execution—a complete prediction markets trading OS.
                </p>
            </div>

            <div className="grid-4">
                {steps.map((step, index) => (
                    <div key={index} className="glass p-6 card-hover relative">
                        {/* Step number */}
                        <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center text-sm font-bold">
                            {index + 1}
                        </div>

                        {/* Icon */}
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 flex items-center justify-center text-emerald-400 mb-4">
                            {step.icon}
                        </div>

                        <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
