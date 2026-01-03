export default function RiskMonitoringSection() {
    const metrics = [
        { label: 'Total P&L', value: '+$12,847', change: '+15.2%', positive: true },
        { label: 'Win Rate', value: '68.4%', change: '+2.1%', positive: true },
        { label: 'Exposure', value: '$45,200', change: '75%', positive: null },
        { label: 'Max Drawdown', value: '-4.2%', change: 'Within limits', positive: true },
    ];

    const riskFeatures = [
        { title: 'Max Daily Loss', description: 'Automatic trading halt when daily loss limit is reached' },
        { title: 'Position Limits', description: 'Cap exposure per market and across all positions' },
        { title: 'Circuit Breakers', description: 'Emergency stops triggered by unusual market conditions' },
        { title: 'Real-time Alerts', description: 'Instant notifications for limit breaches and opportunities' },
    ];

    return (
        <section className="section bg-[rgba(16,16,24,0.3)]" id="risk">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    <span className="gradient-text">Risk & Performance</span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Professional-grade risk management and real-time performance monitoring.
                    Trade with confidence knowing your capital is protected.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Fake Dashboard Preview */}
                <div className="glass p-6 space-y-6">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                        <h3 className="text-lg font-semibold">Performance Dashboard</h3>
                        <span className="px-3 py-1 rounded-full text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                            Live
                        </span>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        {metrics.map((metric, index) => (
                            <div key={index} className="glass-sm p-4">
                                <p className="text-gray-500 text-sm mb-1">{metric.label}</p>
                                <p className="text-2xl font-bold mb-1">{metric.value}</p>
                                <span className={`text-xs ${metric.positive === true ? 'text-emerald-400' :
                                        metric.positive === false ? 'text-red-400' : 'text-gray-400'
                                    }`}>
                                    {metric.change}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Mini Chart Placeholder */}
                    <div className="glass-sm p-4">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-sm text-gray-400">P&L Curve (7 days)</span>
                            <span className="text-emerald-400 text-sm font-medium">↑ Trending up</span>
                        </div>
                        <div className="h-20 flex items-end gap-1">
                            {[35, 40, 38, 52, 48, 65, 72, 68, 80, 75, 88, 85, 92].map((height, i) => (
                                <div
                                    key={i}
                                    className="flex-1 bg-gradient-to-t from-emerald-500/50 to-emerald-400/80 rounded-t"
                                    style={{ height: `${height}%` }}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Risk Features */}
                <div className="space-y-4">
                    {riskFeatures.map((feature, index) => (
                        <div key={index} className="glass p-5 card-hover flex items-start gap-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-400">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1">{feature.title}</h4>
                                <p className="text-gray-400 text-sm">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
