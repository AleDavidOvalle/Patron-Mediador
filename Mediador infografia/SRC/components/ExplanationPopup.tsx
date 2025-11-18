import React from 'react';

const colorVariants = {
  sky: {
    border: 'border-sky-500',
    bg: 'bg-sky-600',
    hoverBg: 'hover:bg-sky-700',
  },
  rose: {
    border: 'border-rose-500',
    bg: 'bg-rose-600',
    hoverBg: 'hover:bg-rose-700',
  },
  emerald: {
    border: 'border-emerald-500',
    bg: 'bg-emerald-600',
    hoverBg: 'hover:bg-emerald-700',
  },
  amber: {
    border: 'border-amber-500',
    bg: 'bg-amber-600',
    hoverBg: 'hover:bg-amber-700',
  },
};

type ExplanationPopupProps = {
    explanation: string;
    color: keyof typeof colorVariants;
    onClose: () => void;
    isVisible: boolean;
}

const ExplanationPopup: React.FC<ExplanationPopupProps> = ({ explanation, color, onClose, isVisible }) => {
    
    const stopPropagation = (e: React.MouseEvent) => e.stopPropagation();
    
    const variants = colorVariants[color] || colorVariants.sky;

    return (
        <div 
            className={`absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11/12 max-w-sm p-6 bg-white rounded-lg shadow-2xl border-2 ${variants.border} transform transition-all duration-200 ease-in-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
            onClick={stopPropagation}
        >
            <p className="text-base text-slate-800 text-center">{explanation}</p>
             <button 
                onClick={onClose} 
                className={`absolute -top-3 -right-3 w-7 h-7 ${variants.bg} text-white rounded-full flex items-center justify-center shadow-md ${variants.hoverBg} transition focus:outline-none`}
                aria-label="Cerrar"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    );
};

export default ExplanationPopup;