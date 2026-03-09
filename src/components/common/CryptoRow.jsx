// src/components/common/CryptoRow.jsx
import { RiArrowUpSFill, RiArrowDownSFill } from 'react-icons/ri';

export default function CryptoRow({ coin, dark = false }) {
    const isUp = coin.change24h >= 0;

    return (
        <div className={`flex items-center justify-between px-4 py-3 rounded-xl transition-colors duration-150 cursor-pointer ${
            dark ? 'hover:bg-white/10' : 'hover:bg-gray-50'
        }`}>

            {/* Left — icon + name */}
            <div className="flex items-center gap-3">
                <img
                    src={coin.icon}
                    alt={coin.symbol}
                    className="w-9 h-9 rounded-full"
                />
                <span className={`text-[17px] font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>
          {coin.name}
        </span>
            </div>

            {/* Right — price + change */}
            <div className="text-right">
                <p className={`text-[17px] font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>
                    ${coin.price.toLocaleString()}
                </p>
                <div className={`flex items-center justify-end text-xs font-medium ${isUp ? 'text-green-500' : 'text-red-500'}`}>
                    {isUp
                        ? <RiArrowUpSFill className="w-4 h-4" />
                        : <RiArrowDownSFill className="w-4 h-4" />
                    }
                    <span>{Math.abs(coin.change24h)}%</span>
                </div>
            </div>
        </div>
    );
}