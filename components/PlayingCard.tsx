import React from 'react';
import { Suit, Rank } from '../types';
import { Heart, Diamond, Club, Spade } from 'lucide-react';

interface PlayingCardProps {
    rank: Rank;
    suit: Suit;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    hidden?: boolean;
}

const PlayingCard: React.FC<PlayingCardProps> = ({ rank, suit, size = 'md', className = '', hidden = false }) => {
    
    // 4-Color Deck Logic
    const getSuitColor = (s: Suit) => {
        switch (s) {
            case 'hearts': return 'text-[#ef4444]';      // Vibrant Red
            case 'diamonds': return 'text-[#3b82f6]';    // Vibrant Blue
            case 'clubs': return 'text-[#22c55e]';       // Vibrant Green
            case 'spades': return 'text-[#1e293b]';      // Dark Slate (Black)
        }
    };

    const getSuitIcon = (s: Suit, iconSize: number) => {
        const props = { size: iconSize, fill: "currentColor", strokeWidth: 0 };
        switch (s) {
            case 'hearts': return <Heart {...props} />;
            case 'diamonds': return <Diamond {...props} />;
            case 'clubs': return <Club {...props} />;
            case 'spades': return <Spade {...props} />;
        }
    };

    const sizeClasses = {
        sm: 'w-10 h-14 text-sm rounded-[4px]',
        md: 'w-14 h-20 text-lg rounded-[6px]',
        lg: 'w-20 h-28 text-2xl rounded-[8px]',
    };

    const iconSizes = {
        sm: 12,
        md: 18,
        lg: 28,
    };
    
    const smallIconSizes = {
        sm: 8,
        md: 10,
        lg: 14,
    };

    // Container styles
    return (
        <div className={`${sizeClasses[size]} ${className} relative perspective-1000 group cursor-pointer select-none [perspective:1000px]`}>
            {/* Inner Container for 3D Transform */}
            <div className={`relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] ${hidden ? '[transform:rotateY(180deg)]' : ''}`}>
                
                {/* --- FRONT FACE --- */}
                <div className="absolute inset-0 w-full h-full bg-white shadow-md [backface-visibility:hidden] rounded-[inherit] overflow-hidden border border-slate-200">
                    {/* Background subtle gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-slate-100 pointer-events-none"></div>
                    
                    {/* Top Left Rank */}
                    <div className={`absolute top-[8%] left-[8%] z-10 font-display font-bold leading-none flex flex-col items-center ${getSuitColor(suit)}`}>
                        <span>{rank}</span>
                        <span className="mt-0.5 opacity-80">{getSuitIcon(suit, smallIconSizes[size])}</span>
                    </div>

                    {/* Center Big Icon */}
                    <div className={`absolute inset-0 flex items-center justify-center ${getSuitColor(suit)} opacity-20 transform scale-150 pointer-events-none`}>
                        {getSuitIcon(suit, iconSizes[size] * 2)}
                    </div>

                    {/* Bottom Right Rank (Inverted) */}
                    <div className={`absolute bottom-[8%] right-[8%] z-10 font-display font-bold leading-none flex flex-col items-center rotate-180 ${getSuitColor(suit)}`}>
                        <span>{rank}</span>
                        <span className="mt-0.5 opacity-80">{getSuitIcon(suit, smallIconSizes[size])}</span>
                    </div>
                </div>

                {/* --- BACK FACE --- */}
                <div className="absolute inset-0 w-full h-full bg-surface-dark [transform:rotateY(180deg)] [backface-visibility:hidden] rounded-[inherit] overflow-hidden border border-slate-800 shadow-xl">
                     {/* Hexagon Hive Pattern for 'Poker Hive' */}
                     <div className="absolute inset-0 opacity-100" 
                          style={{
                              backgroundColor: '#1F2124',
                              backgroundImage: `
                                radial-gradient(circle at 100% 50%, transparent 20%, rgba(0,230,191,0.15) 21%, rgba(0,230,191,0.15) 34%, transparent 35%, transparent),
                                radial-gradient(circle at 0% 50%, transparent 20%, rgba(0,230,191,0.15) 21%, rgba(0,230,191,0.15) 34%, transparent 35%, transparent)
                              `,
                              backgroundSize: '20px 20px'
                          }}>
                     </div>
                     <div className="absolute inset-1 border-2 border-primary/20 rounded-[inherit] opacity-50"></div>
                     
                     {/* Center Logo/Circle */}
                     <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-1/2 h-1/2 bg-surface-darker rounded-full border border-primary/30 flex items-center justify-center shadow-inner">
                            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                        </div>
                     </div>
                </div>

            </div>
        </div>
    );
};

export default PlayingCard;