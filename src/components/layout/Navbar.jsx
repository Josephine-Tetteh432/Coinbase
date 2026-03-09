// src/components/layout/Navbar.jsx
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    BiTransfer, BiGrid, BiInfoCircle, BiDiamond, BiLink, BiBook,
    BiTrendingUp, BiPurchaseTag, BiStar, BiCreditCard, BiWallet,
    BiSearch, BiGlobe, BiX
} from 'react-icons/bi';
import { RiMenu3Line } from 'react-icons/ri';
import { AiOutlineCheck } from 'react-icons/ai';
import {
    NAV_LINKS,
    INDIVIDUALS_DROPDOWN,
    SEARCH_TABS,
    LANGUAGES
} from '../../data/constants';
import { cryptoData } from '../../data/cryptoData';

// Map icons to dropdown items
const iconMap = {
    'Buy and sell': <BiTransfer className="w-4 h-4 text-gray-600" />,
    'Base App': <BiGrid className="w-4 h-4 text-gray-600" />,
    'Coinbase One': <BiInfoCircle className="w-4 h-4 text-gray-600" />,
    'Private Client': <BiDiamond className="w-4 h-4 text-gray-600" />,
    'Onchain': <BiLink className="w-4 h-4 text-gray-600" />,
    'Learn': <BiBook className="w-4 h-4 text-gray-600" />,
    'Advanced': <BiTrendingUp className="w-4 h-4 text-gray-600" />,
    'Earn': <BiPurchaseTag className="w-4 h-4 text-gray-600" />,
    'Coinbase Wealth': <BiStar className="w-4 h-4 text-gray-600" />,
    'Credit Card': <BiCreditCard className="w-4 h-4 text-gray-600" />,
    'Debit Card': <BiWallet className="w-4 h-4 text-gray-600" />,
};

// Loading spinner component
/*function LoadingSpinner() {
    return (
        <div className="fixed inset-0 bg-white z-[9999] flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-4 border-gray-200 border-t-blue-600 animate-spin" />
        </div>
    );
}*/

// Dropdown item component
function DropdownItem({ item, onClick }) {
    return (
        <button
            onClick={onClick}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gray-50 transition-colors duration-150 text-left group"
        >
            <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center shrink-0 group-hover:bg-gray-200 transition-colors">
                {iconMap[item.label]}
            </div>
            <div>
                <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                {item.desc && (
                    <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                )}
            </div>
        </button>
    );
}

export default function Navbar() {
    const [activeDropdown, setActiveDropdown] = useState(null); // 'nav' | 'search' | 'globe' | 'mobile'
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeSearchTab, setActiveSearchTab] = useState('Top');
    const [langSearch, setLangSearch] = useState('');
    const [mobileOpen, setMobileOpen] = useState(false);
    const navRef = useRef(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(e) {
            if (navRef.current && !navRef.current.contains(e.target)) {
                setActiveDropdown(null);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Simulate page loading on nav item click
    function handleNavItemClick() {
        setActiveDropdown(null);
        setLoading(true);
        setTimeout(() => setLoading(false), 1200);
    }

    // Filter languages
    const filteredLanguages = LANGUAGES.filter(
        (l) =>
            l.label.toLowerCase().includes(langSearch.toLowerCase()) ||
            l.region.toLowerCase().includes(langSearch.toLowerCase())
    );

    // Filter crypto for search
    const filteredCrypto = cryptoData.filter(
        (c) =>
            c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <>
           {/* {loading && <LoadingSpinner />}*/}

            <nav
                ref={navRef}
                className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100"
            >
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                    {/* ── Logo ── */}
                    <Link to="/" className="shrink-0">
                        <img
                            src="https://static-assets.coinbase.com/ui-infra/illustration/v1/pictogram/svg/light/coinbaseLogoNavigation-4.svg"
                            alt="Coinbase"
                            className="h-8 w-8"
                        />
                    </Link>

                    {/* ── Desktop Nav Links ── */}
                    <div className="hidden lg:flex items-center ">
                        {NAV_LINKS.map((link) => (
                            <div key={link} className="relative">
                                <button
                                    onMouseEnter={() => setActiveDropdown(link)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                    className={`px-4 py-3 text-[17px] font-medium rounded-full transition-colors duration-150 ${
                                        activeDropdown === link
                                            ? 'text-gray-900 bg-gray-50'
                                            : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                                    }`}
                                >
                                    {link}
                                </button>

                                {/* Dropdown — shown for all links using Individuals data */}
                                {activeDropdown === link && link !== 'Cryptocurrencies' && (
                                    <div
                                        className="fixed left-0 right-0 top-16 bg-white border-t border-gray-100 shadow-xl z-50 px-8 py-6"
                                        onMouseEnter={() => setActiveDropdown(link)}
                                        onMouseLeave={() => setActiveDropdown(null)}
                                    >
                                        <div className="max-w-7xl mx-auto flex">

                                            {/* Left Column */}
                                            <div className="flex-1 grid grid-cols-1 gap-1">
                                                {INDIVIDUALS_DROPDOWN.leftColumn.map((item) => (
                                                    <DropdownItem
                                                        key={item.label}
                                                        item={item}
                                                        onClick={handleNavItemClick}
                                                    />
                                                ))}
                                            </div>

                                            {/* Divider */}
                                            <div className="w-px bg-gray-100" />

                                            {/* Right Column */}
                                            <div className="flex-1 grid grid-cols-1 gap-1">
                                                {INDIVIDUALS_DROPDOWN.rightColumn.map((item) => (
                                                    <DropdownItem
                                                        key={item.label}
                                                        item={item}
                                                        onClick={handleNavItemClick}
                                                    />
                                                ))}
                                            </div>

                                            {/* Divider */}
                                            <div className="w-px bg-gray-100" />

                                            {/* Promo */}
                                            <div className="w-56 flex flex-col gap-3">
                                                <img
                                                    src={INDIVIDUALS_DROPDOWN.promo.image}
                                                    alt={INDIVIDUALS_DROPDOWN.promo.title}
                                                    className="w-full rounded-2xl object-cover"
                                                />
                                                <p className="text-sm font-bold text-gray-900">
                                                    {INDIVIDUALS_DROPDOWN.promo.title}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {INDIVIDUALS_DROPDOWN.promo.desc}
                                                </p>

                                                <a href={INDIVIDUALS_DROPDOWN.promo.link}
                                                className="text-xs font-bold text-gray-900 underline hover:text-blue-600 transition-colors"
                                                >
                                                    Learn more
                                                </a>
                                        </div>
                                    </div>
                                    </div>
                                    )}
                            </div>
                            ))}
                    </div>

                    {/* ── Right Actions ── */}
                    <div className="hidden lg:flex items-center gap-2">

                        {/* Search */}
                        <div className="relative">
                            <button
                                onClick={() => setActiveDropdown(activeDropdown === 'search' ? null : 'search')}
                                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-150"
                            >
                                <BiSearch className="w-4 h-4 text-gray-700" />
                            </button>

                            {activeDropdown === 'search' && (
                                <div className="fixed left-0 right-0 top-16 z-50 flex justify-center px-6">
                                    <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">

                                        {/* Search input */}
                                        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
                                            <BiSearch className="w-4 h-4 text-blue-600 shrink-0" />
                                            <input
                                                autoFocus
                                                type="text"
                                                placeholder="Search"
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                className="flex-1 text-sm outline-none text-gray-800 placeholder-gray-400"
                                            />
                                            {searchQuery && (
                                                <button onClick={() => setSearchQuery('')}>
                                                    <BiX className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                                                </button>
                                            )}
                                        </div>

                                        {/* Tabs */}
                                        <div className="flex items-center gap-1 px-4 py-3 border-b border-gray-100">
                                            {SEARCH_TABS.map((tab) => (
                                                <button
                                                    key={tab}
                                                    onClick={() => setActiveSearchTab(tab)}
                                                    className={`px-4 py-1.5 rounded-full text-sm font-normal transition-colors duration-150 border-none cursor-pointer ${
                                                        activeSearchTab === tab
                                                            ? 'bg-gray-900 text-white'
                                                            : 'text-gray-600 hover:bg-gray-100'
                                                    }`}
                                                >
                                                    {tab}
                                                </button>
                                            ))}
                                        </div>

                                        {/* Results */}
                                        <div className="max-h-72 overflow-y-auto">
                                            {/* Crypto section */}
                                            <div className="px-4 py-2">
                                                <p className="text-xs font-normal text-gray-400 uppercase tracking-wider mb-2">
                                                    Crypto
                                                </p>
                                                {filteredCrypto.slice(0, 5).map((coin) => (
                                                    <button
                                                        key={coin.id}
                                                        onClick={handleNavItemClick}
                                                        className="w-full flex items-center justify-between py-2.5 hover:bg-gray-50 rounded-xl px-2 transition-colors"
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <img
                                                                src={coin.icon}
                                                                alt={coin.symbol}
                                                                className="w-8 h-8 rounded-full"
                                                            />
                                                            <div className="text-left">
                                                                <p className="text-sm font-semibold text-gray-900">{coin.name}</p>
                                                                <p className="text-xs text-gray-400">{coin.symbol}</p>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-sm font-semibold text-gray-900">
                                                                ${coin.price.toLocaleString()}
                                                            </p>
                                                            <p className={`text-xs font-medium ${coin.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                                {coin.change24h >= 0 ? '↗' : '↙'} {Math.abs(coin.change24h)}%
                                                            </p>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Globe */}
                        <div className="relative">
                            <button
                                onClick={() => setActiveDropdown(activeDropdown === 'globe' ? null : 'globe')}
                                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-150"
                            >
                                <BiGlobe className="size-5 text-gray-700" />
                            </button>

                            {activeDropdown === 'globe' && (
                                <div className="absolute right-0 top-12 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                                    <div className="px-4 pt-4 pb-2">
                                        <p className="text-sm font-semibold text-gray-900 mb-3">Language and region</p>

                                        {/* Lang search */}
                                        <div className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-2 mb-3">
                                            <BiSearch className="size-5 text-gray-400 shrink-0" />
                                            <input
                                                type="text"
                                                placeholder="Search"
                                                value={langSearch}
                                                onChange={(e) => setLangSearch(e.target.value)}
                                                className="bg-transparent text-sm outline-none text-gray-700 placeholder-gray-400 w-full"
                                            />
                                        </div>
                                    </div>

                                    {/* Languages list */}
                                    <div className="max-h-56 overflow-y-auto px-2 pb-3">
                                        {filteredLanguages.map((lang, i) => (
                                            <button
                                                key={i}
                                                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors"
                                            >
                                                <div className="text-left">
                                                    <p className="text-sm font-semibold text-gray-900">{lang.label}</p>
                                                    <p className="text-xs text-gray-400">{lang.region}</p>
                                                </div>
                                                {lang.active && (
                                                    <AiOutlineCheck className="w-4 h-4 text-green-500" />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sign in */}
                        <Link to="/signin">
                            <div className="inline-flex items-center px-5 py-2 rounded-full border border-gray-200 bg-white text-[17px] font-medium text-gray-800 cursor-pointer hover:bg-gray-50 transition-colors duration-150 select-none shrink-0 whitespace-nowrap">
                                Sign in
                            </div>
                        </Link>

                        {/* Sign up */}
                        <Link to="/signup">
                            <div className="inline-flex items-center px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-[17px] font-medium text-white cursor-pointer transition-colors duration-150 select-none shrink-0 whitespace-nowrap">
                                Sign up
                            </div>
                        </Link>
                    </div>

                    {/* ── Mobile Right ── */}
                    <div className="lg:hidden flex items-center gap-2">
                        <button
                            onClick={() => setActiveDropdown(activeDropdown === 'search' ? null : 'search')}
                            className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center"
                        >
                            <BiSearch className="w-4 h-4 text-gray-700" />
                        </button>
                        <Link to="/signup">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-600 text-sm font-semibold text-white cursor-pointer whitespace-nowrap">
                                Sign up
                            </div>
                        </Link>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center"
                        >
                            {mobileOpen
                                ? <BiX className="w-4 h-4 text-gray-700" />
                                : <RiMenu3Line className="w-4 h-4 text-gray-700" />
                            }
                        </button>
                    </div>
                </div>

                {/* ── Mobile Menu ── */}
                {mobileOpen && (
                    <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-2">
                        {NAV_LINKS.map((link) => (
                            <button
                                key={link}
                                onClick={handleNavItemClick}
                                className="text-left text-sm font-medium text-gray-700 py-2.5 border-b border-gray-50 hover:text-gray-900 bg-transparent border-x-0 border-t-0 cursor-pointer"
                            >
                                {link}
                            </button>
                        ))}
                        <div className="flex gap-3 mt-3">
                            <Link to="/signin" className="flex-1">
                                <div className="w-full text-center py-2.5 rounded-full border border-gray-200 text-sm font-semibold text-gray-800 cursor-pointer hover:bg-gray-50">
                                    Sign in
                                </div>
                            </Link>
                            <Link to="/signup" className="flex-1">
                                <div className="w-full text-center py-2.5 rounded-full bg-blue-600 text-sm font-semibold text-white cursor-pointer hover:bg-blue-700">
                                    Sign up
                                </div>
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
}