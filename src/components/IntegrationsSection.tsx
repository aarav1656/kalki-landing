export default function IntegrationsSection() {
    const platforms = [
        {
            name: 'Polymarket',
            description: 'The largest crypto prediction market',
            badge: 'On-chain',
        },
        {
            name: 'Limitless',
            description: 'Novel prediction market primitives',
            badge: 'On-chain',
        },
        {
            name: 'Myriad',
            description: 'Community-driven markets',
            badge: 'On-chain',
        },
        {
            name: 'Kalshi',
            description: 'CFTC-regulated event contracts',
            badge: 'Regulated',
        },
    ];

    return (
        <section className="section" id="integrations">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    <span className="gradient-text">Integrated Platforms</span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Built for traders operating across both on-chain prediction markets and regulated venues.
                    One brain, multiple venues.
                </p>
            </div>

            <div className="grid-4">
                {platforms.map((platform, index) => (
                    <div key={index} className="glass-sm p-6 card-hover text-center">
                        {/* Platform Logo Placeholder */}
                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-white/10 flex items-center justify-center">
                            <span className="text-2xl font-bold gradient-text">{platform.name[0]}</span>
                        </div>

                        <h3 className="text-lg font-semibold mb-1">{platform.name}</h3>
                        <p className="text-gray-500 text-sm mb-3">{platform.description}</p>

                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${platform.badge === 'Regulated'
                                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            }`}>
                            {platform.badge}
                        </span>
                    </div>
                ))}
            </div>

            {/* API Badge */}
            <div className="mt-12 text-center">
                <div className="inline-flex items-center gap-3 glass-sm px-6 py-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-400">
                        <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                    </svg>
                    <span className="text-gray-300">Powered by <span className="text-emerald-400 font-medium">Dome API</span> for unified market access</span>
                </div>
            </div>
        </section>
    );
}
