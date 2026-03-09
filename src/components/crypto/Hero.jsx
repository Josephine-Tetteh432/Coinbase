// src/components/home/Hero.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../common/Input.jsx';

export default function Hero() {
    const [email, setEmail] = useState('');

    return (
        <section className="pt-16 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* Desktop layout */}
                <div className="flex flex-col lg:flex-row items-center gap-8 my-[70px]">

                    {/* Left — Image */}
                    <div className="hidden lg:flex flex-1 justify-start items-end self-end">
                        <img
                            src="https://images.ctfassets.net/o10es7wu5gm1/4lbSrfvF333XkPz7WycixQ/afbeefb68eab9405594b2e9bfbb9a152/Hero__4_.png?fm=avif&w=1800&h=1800&q=65"
                            alt="Coinbase App"
                            className="w-full object-contain rounded-4xl"
                            style={{
                                borderRadius: '10%',
                            }}
                        />
                    </div>

                    {/* Right — Text + CTA */}
                    <div className="flex-1 flex flex-col gap-6 py-20 lg:py-32">
                        <h1 className="text-5xl lg:text-7xl font-normal text-gray-900 leading-tight tracking-tight">
                            The future of finance is here.
                        </h1>
                        <p className="text-lg text-gray-600">
                            Trade crypto and more on a platform you can trust.
                        </p>

                        {/* Desktop */}
                        <div className="hidden lg:flex items-center gap-3">
                            <Input
                                type="email"
                                placeholder="satoshi@nakamoto.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="max-w-sm"
                            />
                            <Link to="/signup">
                                <button className="shrink-0 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-[18px] font-semibold rounded-full border-none cursor-pointer transition-colors duration-150 whitespace-nowrap">
                                    Sign up
                                </button>
                            </Link>
                        </div>

                        {/* Mobile */}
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
                </div>

                {/* Mobile — Image below */}
                <div className="lg:hidden w-full mt-6">
                    <img
                        src="https://images.ctfassets.net/o10es7wu5gm1/4lbSrfvF333XkPz7WycixQ/afbeefb68eab9405594b2e9bfbb9a152/Hero__4_.png?fm=avif&w=1800&h=1800&q=65"
                        alt="Coinbase App"
                        className="w-full object-contain"
                    />
                </div>
            </div>
        </section>
    );
}