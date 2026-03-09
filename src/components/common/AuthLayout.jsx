// src/components/common/AuthLayout.jsx

// Coinbase logo SVG from inspector
function CoinbaseLogo() {
    return (
        <svg
            aria-label="Coinbase logo"
            height="32"
            role="img"
            viewBox="0 0 48 48"
            width="32"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M24,36c-6.63,0-12-5.37-12-12s5.37-12,12-12c5.94,0,10.87,4.33,11.82,10h12.09C46.89,9.68,36.58,0,24,0 C10.75,0,0,10.75,0,24s10.75,24,24,24c12.58,0,22.89-9.68,23.91-22H35.82C34.87,31.67,29.94,36,24,36z"
                fill="#FFFFFF"
            />
            <title>Coinbase logo</title>
        </svg>
    );
}

export default function AuthLayout({ children }) {
    return (
        <div className="min-h-screen bg-black flex flex-col">

            {/* Top left logo */}
            <div className="px-8 py-6">
                <CoinbaseLogo />
            </div>

            {/* Centered form */}
            <div className="flex-1 flex items-center justify-center px-4">
                <div className="w-full max-w-md flex flex-col gap-6">
                    {children}
                </div>
            </div>

            {/* Cookie banner */}
            <div className="fixed bottom-0 left-0 right-0 bg-gray-900 px-6 py-4 flex items-center justify-between gap-6">
                <p className="text-sm text-gray-300">
                    We use strictly necessary cookies to enable essential functions, such as security and authentication. For more information, see our{' '}
                    <a href="#" className="text-blue-400 hover:underline">Cookie Policy</a>.
                </p>
                <button className="shrink-0 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-full border-none cursor-pointer transition-colors">
                    Dismiss
                </button>
            </div>
        </div>
    );
}