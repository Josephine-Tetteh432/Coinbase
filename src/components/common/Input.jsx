// src/components/common/Input.jsx
export default function Input({ type = 'text', placeholder, value, onChange, className = '' }) {
    return (
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={`w-full px-4 py-3 rounded-xl border border-gray-200 text-[20px] text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-150 ${className}`}
        />
    );
}