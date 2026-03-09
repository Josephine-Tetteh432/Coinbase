// src/components/home/ExploreSection.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import CryptoRow from '../components/common/CryptoRow';
import { cryptoData } from '../data/cryptoData';

const tabs = ['Tradable', 'Top gainers', 'New on Coinbase'];

export default function ExploreSection() {
    const [activeTab, setActiveTab] = useState('Tradable');

    // Show first 5 coins
    const visibleCoins = cryptoData.slice(0, 8);

    return (
        <section className="bg-gray-100 py-20">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12">

                    {/* Left — Text */}
                    <div className="flex-1 flex flex-col gap-6">
                        <h2 className="text-4xl lg:text-5xl font-normal text-gray-900 leading-tight tracking-tight">
                            Explore crypto like Bitcoin, Ethereum, and Dogecoin.
                        </h2>
                        <p className="text-base text-gray-500">
                            Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
                        </p>
                        <div>
                            <Link to="https://www.coinbase.com/explore">
                                <button className="px-6 py-3 bg-gray-900 hover:bg-black text-white text-[18px] font-semibold rounded-full border-none cursor-pointer transition-colors duration-150">
                                    See more assets
                                </button>
                            </Link>
                        </div>
                    </div>

                    {/* Right — Dark Card */}
                    <div className="flex-1 w-full bg-gray-900 rounded-[10%] overflow-hidden shadow-2xl px-7 py-8 ">

                        {/* Tabs */}
                        <div className="flex items-center gap-2 px-[20px] pt-5 pb-3">
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-4 py-2 rounded-full text-[17px] font-semibold border-none cursor-pointer transition-colors duration-150 whitespace-nowrap ${
                                        activeTab === tab
                                            ? 'bg-gray-700 text-white'
                                            : 'bg-transparent text-gray-400 hover:text-gray-200'
                                    }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* Crypto Rows */}
                        <div className="px-2 pb-4 flex flex-col ">
                            {visibleCoins.map((coin) => (
                                <CryptoRow key={coin.id} coin={coin} dark={true} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}