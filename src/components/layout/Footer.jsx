// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';
import { FaXTwitter, FaLinkedinIn, FaInstagram, FaTiktok } from 'react-icons/fa6';
import { BiGlobe } from 'react-icons/bi';
import { FOOTER_SECTIONS } from '../../data/constants';

const socialLinks = [
    { icon: <FaXTwitter className="w-4 h-4" />, href: '#' },
    { icon: <FaLinkedinIn className="w-4 h-4" />, href: '#' },
    { icon: <FaInstagram className="w-4 h-4" />, href: '#' },
    { icon: <FaTiktok className="w-4 h-4" />, href: '#' },
];

export default function Footer() {
    return (
        <footer className="bg-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">

                {/* Top — Logo + columns */}
                <div className="flex gap-12">

                    {/* Logo */}
                    <div className="shrink-0">
                        <img
                            src="https://static-assets.coinbase.com/ui-infra/illustration/v1/pictogram/svg/light/coinbaseLogoNavigation-4.svg"
                            alt="Coinbase"
                            className="w-10 h-10"
                        />
                    </div>

                    {/* Columns grid */}
                    <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                        {FOOTER_SECTIONS.map((section) => (
                            <div key={section.title}>
                                <h4 className="text-sm font-bold text-gray-900 mb-4">
                                    {section.title}
                                </h4>
                                <ul className="flex flex-col gap-2.5">
                                    {section.links.map((link) => (
                                        <li key={link}>

                                            <a    href="#"
                                                className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-150 no-underline"
                                                >
                                                {link}
                                            </a>
                                        </li>
                                        ))}
                                </ul>
                            </div>
                            ))}
                    </div>
                </div>

                {/* Social icons */}
                <div className="flex items-center gap-4 mt-12 mb-6">
                    {socialLinks.map((social, i) => (

                        <a
                            key={i}
                            href={social.href}
                            className="w-9 h-9 rounded-lg bg-transparent flex items-center justify-center text-gray-700 hover:text-gray-900 transition-colors duration-150"
                        >
                            {social.icon}
                        </a>
                        ))}
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

                    {/* Left — copyright + links */}
                    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
                        <span>© 2026 Coinbase</span>
                        <span>•</span>
                        <a href="#" className="hover:text-gray-900 transition-colors no-underline text-gray-500">
                            Privacy
                        </a>
                        <span>•</span>
                        <a href="#" className="hover:text-gray-900 transition-colors no-underline text-gray-500">
                            Terms & Conditions
                        </a>
                    </div>

                    {/* Right — Globe + language */}
                    <div className="flex items-center gap-1.5 text-sm text-gray-500">
                        <BiGlobe className="w-4 h-4" />
                        <span>Global</span>
                        <span>•</span>
                        <span>English</span>
                    </div>

                </div>
            </div>
        </footer>
    );
}