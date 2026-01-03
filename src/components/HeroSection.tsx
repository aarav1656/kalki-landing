'use client';

import { useState, FormEvent } from 'react';

export default function HeroSection() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setMessage('');

        try {
            const response = await fetch('/api/waitlist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email }),
            });

            const data = await response.json();

            if (!response.ok) {
                setStatus('error');
                setMessage(data.error || 'Something went wrong. Please try again.');
                return;
            }

            setStatus('success');
            setMessage("You're on the list! We'll reach out before launch.");
            setName('');
            setEmail('');
        } catch {
            setStatus('error');
            setMessage('Network error. Please check your connection and try again.');
        }
    };

    return (
        <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-radial-glow">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Left: Content */}
                <div className="space-y-8">
                    <div className="badge-pill">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                        </svg>
                        Prediction Markets Trading OS
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                        <span className="gradient-text">Kalki:</span> Trade Polymarket, Limitless, and Kalshi with One Brain
                    </h1>

                    <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
                        A sophisticated trading infrastructure that connects to all major prediction markets.
                        Execute cross-platform arbitrage, ride momentum signals, copy top performers,
                        and manage risk—all from one unified system.
                    </p>

                    <ul className="space-y-4">
                        {[
                            'Cross-platform arbitrage across Polymarket, Limitless/Myriad, Kalshi',
                            'Momentum & sentiment-aware trading signals',
                            'Copy top performers automatically',
                            'Built-in risk management and performance monitoring',
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center mt-0.5">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </span>
                                <span className="text-gray-300">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right: Waitlist Form */}
                <div className="glass p-8 animate-float" style={{ animationDelay: '0.5s' }}>
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl font-semibold mb-2">Join the Alpha Waitlist</h3>
                            <p className="text-gray-400">Get early access to Kalki before public launch.</p>
                        </div>

                        {status === 'success' ? (
                            <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center">
                                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                                <p className="text-emerald-400 font-medium text-lg">{message}</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-300">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Your name"
                                        className="input-glass"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-300">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@example.com"
                                        className="input-glass"
                                        required
                                    />
                                </div>

                                {status === 'error' && (
                                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                                        {message}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="btn-primary w-full flex items-center justify-center gap-2"
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <div className="spinner" />
                                            Joining...
                                        </>
                                    ) : (
                                        'Join the Alpha Waitlist'
                                    )}
                                </button>
                            </form>
                        )}

                        <p className="text-xs text-gray-500 text-center">
                            We respect your privacy. No spam, ever.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
