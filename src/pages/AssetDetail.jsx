// src/components/home/FeaturesSection.jsx
import { Link } from 'react-router-dom';

const features = [
    {
        id: 'advanced',
        badge: null,
        heading: 'Powerful tools, designed for the advanced trader.',
        desc: 'Powerful analytical tools with the safety and security of Coinbase deliver the ultimate trading experience. Tap into sophisticated charting capabilities, real-time order books, and deep liquidity across hundreds of markets.',
        cta: 'Start trading',
        ctaLink: 'https://www.coinbase.com/advanced-trade',
        image: 'https://images.ctfassets.net/o10es7wu5gm1/3FwiGvu5fYVsludi8jgOY7/14e7039558786f182123e658c6940151/Advanced.png?fm=avif&w=2014&h=1612&q=65',
        imgBg: 'bg-gray-950',
        imageLeft: true,
    },
    {
        id: 'coinbase-one',
        badge: 'COINBASE ONE',
        heading: 'Zero trading fees, more rewards.',
        desc: 'Get more out of crypto with one membership: zero trading fees, boosted rewards, priority support, and more.',
        cta: 'Claim free trial',
        ctaLink: 'https://www.coinbase.com/one?referrer=logged_out',
        image: 'https://images.ctfassets.net/o10es7wu5gm1/4CyfFj8M0X8tKnzh8AgdxT/f0fa52750499d9b1691f62880906ff3e/zero_fees_us.png?fm=avif&w=1320&h=1320&q=65',
        imgBg: 'bg-gray-100',
        imageLeft: false,
    },
    {
        id: 'base-app',
        badge: 'BASE APP',
        heading: 'Countless ways to earn crypto with the Base App.',
        desc: 'An everything app to trade, create, discover, and chat, all in one place.',
        cta: 'Learn more',
        ctaLink: 'https://join.base.app/',
        image: 'https://images.ctfassets.net/o10es7wu5gm1/5bELGzAuqD4Kh1UhKOOuut/c1f4c17cc78ce3505ec04b0eb0522895/CB_LOLP__1_.png?fm=avif&w=1200&h=960&q=65',
        imgBg: 'bg-gray-100',
        imageLeft: true,
    },
];

export default function FeaturesSection() {
    return (
        <section className="bg-white py-12 mb-7">
            <div className="max-w-7xl mx-auto px-6 flex flex-col gap-32">
                {features.map((feature) => (
                    <div
                        key={feature.id}
                        className={`flex flex-col ${
                            feature.imageLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                        } items-center gap-12`}
                    >
                        {/* Image */}
                        <div className={`flex-1 w-full rounded-[10%] border-1 border-gray-300 overflow-hidden ${feature.imgBg}`}>
                            <img
                                src={feature.image}
                                alt={feature.heading}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Text */}
                        <div className="flex-1 flex flex-col gap-6">
                            {/* Badge */}
                            {feature.badge && (
                                <div className="flex items-center gap-2 w-fit border border-gray-200 rounded-2xl px-3 py-1.5">
                                    <img
                                        src="https://static-assets.coinbase.com/ui-infra/illustration/v1/pictogram/svg/light/coinbaseLogoNavigation-4.svg"
                                        alt="Coinbase"
                                        className="w-4 h-4"
                                    />
                                    <span className="text-xs font-semibold text-gray-700 tracking-wider">
                                        {feature.badge}
                                    </span>
                                </div>
                            )}

                            {/* Heading */}
                            <h2 className="text-4xl lg:text-5xl font-normal text-gray-900 leading-tight tracking-tight">
                                {feature.heading}
                            </h2>

                            {/* Description */}
                            <p className="text-base text-gray-500 leading-relaxed">
                                {feature.desc}
                            </p>

                            {/* CTA */}
                            <div>
                                <Link to={feature.ctaLink}>
                                    <button className="px-6 py-3 bg-gray-900 hover:bg-black text-white text-[18px] font-semibold rounded-full border-none cursor-pointer transition-colors duration-150">
                                        {feature.cta}
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}