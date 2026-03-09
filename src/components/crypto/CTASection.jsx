// src/components/home/CTASection.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../common/Input.jsx';

export default function CTASection() {
    const [email, setEmail] = useState('');

    return (
        <>
            {/* ── CTA Section ── */}
            <section className="bg-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-12">

                        {/* Left — Text + CTA */}
                        <div className="flex-1 flex flex-col gap-6">
                            <h2 className="text-5xl lg:text-6xl font-normal text-gray-900 leading-tight tracking-tight">
                                Take control of your money
                            </h2>
                            <p className="text-base text-gray-500">
                                Start your portfolio today and discover crypto
                            </p>

                            {/* Desktop — side by side */}
                            <div className="hidden lg:flex items-center gap-3">
                                <Input
                                    type="email"
                                    placeholder="satoshi@nakamoto.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="max-w-xs"
                                />
                                <Link to="/signup">
                                    <button className="shrink-0 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-[18px] font-semibold rounded-full border-none cursor-pointer transition-colors duration-150 whitespace-nowrap">
                                        Sign up
                                    </button>
                                </Link>
                            </div>

                            {/* Mobile — stacked */}
                            <div className="flex lg:hidden flex-col gap-3">
                                <Input
                                    type="email"
                                    placeholder="satoshi@nakamoto.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <Link to="/signup">
                                    <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-full border-none cursor-pointer transition-colors duration-150">
                                        Sign up
                                    </button>
                                </Link>
                            </div>
                        </div>

                        {/* Right — Crypto icons image */}
                        <div className="flex-1 flex justify-center lg:justify-end">
                            <img
                                src="https://images.ctfassets.net/o10es7wu5gm1/3Ib1lnukt8MvV4bDjH2jm7/00bd55a880ce264f3b77253b837760b2/image.png?fm=avif&h=3200&q=65"
                                alt="Crypto icons"
                                className="w-full object-contain"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Disclaimer ── */}
            <div className="bg-white pb-16">
                <div className="max-w-4xl mx-auto px-6 flex flex-col gap-4 text-center">
                    <p className="text-sm text-gray-500">
                        DEX trading is offered by Coinbase Bermuda Technologies Ltd.
                    </p>
                    <p className="text-xs text-gray-400 leading-relaxed">
                        Products and features may not be available in all regions. Information is for informational purposes only, and is not (i) an offer, or solicitation of an offer, to invest in, or to buy or sell, any interests or shares, or to participate in any investment or trading strategy or (ii) intended to provide accounting, legal, or tax advice, or investment recommendations. Trading cryptocurrency comes with risk.
                    </p>
                </div>
            </div>
        </>
    );
}