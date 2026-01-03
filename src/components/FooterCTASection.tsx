'use client';

export default function FooterCTASection() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section className="section">
            <div className="glass p-12 text-center relative overflow-hidden">
                {/* Background glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse-glow" />

                <div className="relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Ready to Trade <span className="gradient-text">Smarter</span>?
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto mb-8">
                        Be the first to test Kalki—the prediction markets trading OS built for
                        sophisticated traders who demand edge.
                    </p>
                    <button onClick={scrollToTop} className="btn-primary">
                        Join the Alpha Waitlist
                    </button>
                </div>
            </div>

            {/* Footer */}
            <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">K</span>
                    </div>
                    <span className="font-semibold">Kalki</span>
                </div>

                <p className="text-gray-500 text-sm">
                    © {new Date().getFullYear()} Kalki. Prediction markets trading infrastructure.
                </p>

                <div className="flex items-center gap-6 text-sm text-gray-400">
                    <a href="#" className="hover:text-emerald-400 transition-colors">Twitter</a>
                    <a href="#" className="hover:text-emerald-400 transition-colors">Discord</a>
                    <a href="#" className="hover:text-emerald-400 transition-colors">Docs</a>
                </div>
            </div>
        </section>
    );
}
