import React, { useState, useEffect } from 'react';
import ExplanationPopup from './ExplanationPopup';

const colorVariants = {
  sky: {
    bg: 'bg-sky-600',
    text: 'text-sky-800',
    fontBold: 'font-bold text-sky-800',
  },
  rose: {
    bg: 'bg-rose-600',
    text: 'text-rose-800',
    fontBold: 'font-bold text-rose-800',
  },
  emerald: {
    bg: 'bg-emerald-600',
    text: 'text-emerald-800',
    fontBold: 'font-bold text-emerald-800',
  },
  amber: {
    bg: 'bg-amber-600',
    text: 'text-amber-800',
    fontBold: 'font-bold text-amber-800',
  },
};

type Item = {
    point: string;
    explanation: string;
}

type InfoCardProps = {
    title: string;
    iconPaths: string[];
    items: Item[];
    color: keyof typeof colorVariants;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, iconPaths, items, color }) => {
    const [activeItem, setActiveItem] = useState<Item | null>(null);
    const [isPopupVisible, setIsPopupVisible] = useState(false);

    const handleItemClick = (item: Item, event: React.MouseEvent | React.KeyboardEvent) => {
        event.stopPropagation();
        if (activeItem && activeItem.point === item.point) {
            handleClosePopup();
        } else {
            setActiveItem(item);
            setIsPopupVisible(true);
        }
    };

    const handleClosePopup = () => {
        setIsPopupVisible(false);
        setTimeout(() => {
            setActiveItem(null);
        }, 200);
    };

    useEffect(() => {
        const handleOutsideClick = () => {
            if (isPopupVisible) {
                handleClosePopup();
            }
        };

        document.addEventListener('click', handleOutsideClick);
        return () => {
            document.removeEventListener('click', handleOutsideClick);
        };
    }, [isPopupVisible]);
    
    const variants = colorVariants[color] || colorVariants.sky;

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
            <div className={`p-5 flex items-center space-x-4 ${variants.bg}`}>
                <div className="flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        {iconPaths.map((path, index) => (
                            <path key={index} strokeLinecap="round" strokeLinejoin="round" d={path} />
                        ))}
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-white">{title}</h3>
            </div>
            <div className="p-6 relative">
                <ul className="space-y-3">
                    {items.map((item, index) => (
                        <li 
                            key={index} 
                            className={`flex items-start cursor-pointer group transition-all duration-200 ${activeItem && activeItem.point === item.point ? variants.fontBold : 'text-slate-700 group-hover:text-slate-900'}`}
                            onClick={(e) => handleItemClick(item, e)}
                            role="button"
                            tabIndex={0}
                            onKeyPress={(e) => e.key === 'Enter' && handleItemClick(item, e)}
                        >
                            <svg className={`flex-shrink-0 h-5 w-5 mr-3 mt-1 ${variants.text} group-hover:scale-125 transition-transform ${activeItem && activeItem.point === item.point ? 'scale-125' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                            <span>{item.point}</span>
                        </li>
                    ))}
                </ul>
                {activeItem && (
                    <>
                        <div
                            className={`absolute inset-0 bg-black bg-opacity-25 backdrop-blur-sm rounded-b-xl transition-opacity duration-200 ease-in-out ${isPopupVisible ? 'opacity-100' : 'opacity-0'}`}
                            onClick={(e) => { e.stopPropagation(); handleClosePopup(); }}
                        />
                        <ExplanationPopup
                            explanation={activeItem.explanation}
                            color={color}
                            onClose={handleClosePopup}
                            isVisible={isPopupVisible}
                        />
                    </>
                )}
            </div>
        </div>
    );
};

export default InfoCard;