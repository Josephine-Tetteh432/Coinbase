// src/components/home/LearnSection.jsx
import crpt_1 from '../assets/images/crpt_1.png'
import crpt_2 from '../assets/images/crpt_2.png'
import crpt_3 from '../assets/images/crypt_3.jpg'
import { Link } from 'react-router-dom';

const articles = [
    {
        id: 1,
        image: crpt_1,
        title: 'USDC: The digital dollar for the global crypto economy',
        desc: 'Coinbase believes crypto will be part of the solution for creating an open financial system that is both more efficient and more...',
        href: 'https://www.coinbase.com/usdc',
    },
    {
        id: 2,
        image: crpt_2,
        title: 'Can crypto really replace your bank account?',
        desc: "If you're a big enough fan of crypto, you've probably heard the phrase \"be your own bank\" or the term \"bankless\" — the idea being that...",
        href: 'https://www.coinbase.com/learn/crypto-basics',
        underlineTitle: true,
    },
    {
        id: 3,
        image: crpt_3,
        title: 'When is the best time to invest in crypto?',
        desc: 'Cryptocurrencies like Bitcoin can experience daily (or even hourly) price volatility. As with any kind of investment, volatility may cause...',
        href: 'https://www.coinbase.com/learn/tips-and-tutorials/dollar-cost-averaging',
    },
];

export default function LearnSection() {
    return (
        <section className="bg-gray-100 py-20">
            <div className="max-w-7xl mx-auto px-6">

                {/* Top — Heading + description + CTA */}
                <div className="flex flex-col lg:flex-row lg:items-start gap-8 mb-12">

                    {/* Left — Heading */}
                    <div className="flex-1">
                        <h2 className="text-4xl lg:text-5xl font-normal text-gray-900 leading-tight tracking-tight">
                            New to crypto? Learn some crypto basics
                        </h2>
                    </div>

                    {/* Right — Desc + button */}
                    <div className="flex-1 flex flex-col gap-6 lg:pt-2">
                        <p className="text-base text-gray-500 leading-relaxed">
                            Beginner guides, practical tips, and market updates for first-timers, experienced investors, and everyone in between
                        </p>
                        <div>
                            <Link to="https://www.coinbase.com/learn">
                                <button className="px-6 py-3 bg-gray-900 hover:bg-black text-white text-[18px] font-semibold rounded-full border-none cursor-pointer transition-colors duration-150">
                                    Read More
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {articles.map((article) => (
                        <Link
                            key={article.id}
                            to={article.href}
                            className="no-underline group"
                        >
                            <div className="flex flex-col gap-4 cursor-pointer">

                                {/* Image */}
                                <div className="rounded-2xl overflow-hidden">
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>

                                {/* Title */}
                                <h3 className={`text-xl font-bold text-gray-900 leading-snug group-hover:underline transition-all`}>
                                    {article.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    {article.desc}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    );
}