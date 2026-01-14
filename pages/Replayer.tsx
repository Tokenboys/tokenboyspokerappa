import React, { useState } from 'react';
import PlayingCard from '../components/PlayingCard';
import { Play, Pause, SkipBack, SkipForward, ChevronRight, ChevronLeft, User, RotateCcw, Settings, Layers } from 'lucide-react';

const Replayer: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(65); // 0 to 100

    // Mock Data
    const communityCards = [
        { rank: 'A', suit: 'spades' },
        { rank: 'K', suit: 'hearts' },
        { rank: '10', suit: 'clubs' },
        { rank: '7', suit: 'diamonds' },
    ] as const;

    return (
        <div className="h-full flex flex-col bg-background-dark">
            {/* Top Bar: Minimalist Info */}
            <div className="flex-none px-6 py-3 bg-surface-darker border-b border-border-dark flex justify-between items-center z-20">
                 <div className="flex items-center gap-4">
                     <div className="bg-surface-dark p-2 rounded-lg border border-border-dark">
                        <Layers size={18} className="text-primary" />
                     </div>
                     <div className="flex flex-col">
                         <span className="text-white font-bold font-display leading-tight">Hand #8842-Alpha</span>
                         <span className="text-xs text-slate-500">NL200 • 6-Max • PokerStars</span>
                     </div>
                 </div>
                 <div className="flex gap-3">
                     <button className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors" title="Configuración">
                        <Settings size={18} />
                     </button>
                     <button className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-lg text-xs font-bold hover:bg-primary/20 transition-colors">
                        Exportar
                     </button>
                 </div>
            </div>

            {/* Main Table Area */}
            <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-[#151719]">
                {/* Room Ambience */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800/20 via-background-dark to-black pointer-events-none"></div>

                {/* The Table */}
                <div className="relative w-[95%] max-w-[1100px] aspect-[2/1] rounded-[200px] border-[24px] border-[#25282e] shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)] flex items-center justify-center">
                     {/* Table Felt */}
                     <div className="absolute inset-0 rounded-[170px] bg-[#276e57] shadow-inner overflow-hidden">
                         {/* Felt Texture */}
                         <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/felt.png')]"></div>
                         {/* Vignette */}
                         <div className="absolute inset-0 bg-[radial-gradient(circle,_transparent_30%,_rgba(0,0,0,0.4)_100%)]"></div>
                         
                         {/* Table Logo */}
                         <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                             <span className="font-display font-bold text-6xl text-black tracking-widest">HIVE</span>
                         </div>
                     </div>

                     {/* Dealer Area / Chips */}
                     <div className="absolute top-[28%] flex flex-col items-center z-10">
                        <div className="bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 text-xs text-primary font-bold shadow-lg flex items-center gap-2 mb-4">
                            <span>POT:</span>
                            <span className="text-white text-lg">15,400</span>
                        </div>
                     </div>

                     {/* Community Cards */}
                     <div className="flex gap-2 z-10 mt-8">
                        {communityCards.map((card, idx) => (
                            <PlayingCard key={idx} rank={card.rank} suit={card.suit} size="lg" className="shadow-2xl" />
                        ))}
                        {/* River Placeholder */}
                        <div className="w-20 h-28 border-2 border-white/10 rounded-lg flex items-center justify-center bg-black/10">
                            <div className="w-12 h-16 border-2 border-white/5 rounded border-dashed"></div>
                        </div>
                     </div>

                     {/* --- SEATS --- */}

                     {/* Top Player (Villain) */}
                     <div className="absolute -top-10 flex flex-col items-center">
                         <div className="relative group">
                            <div className="w-16 h-16 rounded-full bg-surface-dark border-4 border-[#25282e] flex items-center justify-center relative z-20 shadow-lg">
                                <User size={24} className="text-slate-400" />
                                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-slate-700 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-[#25282e] text-white">SB</div>
                            </div>
                            {/* Cards */}
                            <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-1 z-10 transition-transform group-hover:-translate-y-4">
                                <PlayingCard rank="A" suit="spades" hidden size="sm" className="shadow-lg origin-bottom-right -rotate-6" />
                                <PlayingCard rank="A" suit="spades" hidden size="sm" className="shadow-lg origin-bottom-left rotate-6" />
                            </div>
                         </div>
                         <div className="mt-8 bg-[#25282e] px-4 py-1 rounded-full border border-border-dark flex flex-col items-center shadow-xl z-20 min-w-[100px]">
                            <span className="text-white font-bold text-xs truncate">SharkFin</span>
                            <span className="text-slate-400 text-[10px] font-mono">125 BB</span>
                         </div>
                     </div>

                     {/* Bottom Player (Hero) */}
                     <div className="absolute -bottom-12 flex flex-col items-center">
                         {/* Action Bubble */}
                         <div className="absolute -top-12 bg-white text-background-dark font-bold px-3 py-1 rounded-full text-xs shadow-lg animate-bounce">
                             Check
                         </div>

                         <div className="relative">
                            <div className="w-20 h-20 rounded-full bg-surface-dark border-4 border-primary flex items-center justify-center relative z-20 shadow-[0_0_30px_rgba(0,230,191,0.3)]">
                                <span className="font-display font-bold text-primary text-xl">HERO</span>
                                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-[#25282e] text-black">D</div>
                            </div>
                         </div>
                         
                         <div className="mt-2 bg-[#25282e] px-5 py-2 rounded-xl border border-primary/30 flex flex-col items-center shadow-xl z-20 min-w-[120px]">
                            <span className="text-primary font-bold text-sm truncate">TÚ</span>
                            <span className="text-white text-xs font-mono">240 BB</span>
                         </div>

                         {/* Hero Cards - Big */}
                         <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-1 z-10 hover:-translate-y-6 transition-transform cursor-pointer">
                             <PlayingCard rank="J" suit="spades" size="md" className="shadow-2xl border-white/20 origin-bottom-right -rotate-3" />
                             <PlayingCard rank="J" suit="hearts" size="md" className="shadow-2xl border-white/20 origin-bottom-left rotate-3" />
                         </div>
                     </div>

                     {/* Left Player (Folded) */}
                     <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center opacity-50">
                        <div className="w-14 h-14 rounded-full bg-surface-dark border-4 border-[#25282e] flex items-center justify-center relative z-20">
                            <User size={20} className="text-slate-500" />
                        </div>
                        <div className="mt-2 bg-[#25282e] px-3 py-1 rounded-full border border-border-dark text-center min-w-[80px]">
                            <div className="text-slate-500 font-bold text-xs">NitReg</div>
                            <div className="text-danger text-[10px] font-bold uppercase">Fold</div>
                        </div>
                     </div>

                     {/* Right Player (Waiting) */}
                     <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full bg-surface-dark border-4 border-[#25282e] flex items-center justify-center relative z-20">
                            <User size={20} className="text-slate-400" />
                        </div>
                        <div className="mt-2 bg-[#25282e] px-3 py-1 rounded-full border border-border-dark text-center min-w-[80px]">
                            <div className="text-slate-300 font-bold text-xs">Maniac</div>
                            <div className="text-slate-400 text-[10px]">88 BB</div>
                        </div>
                         {/* Cards */}
                         <div className="absolute top-1 left-1/2 -translate-x-1/2 flex gap-0.5 z-10 scale-75">
                            <PlayingCard rank="A" suit="spades" hidden size="sm" />
                            <PlayingCard rank="A" suit="spades" hidden size="sm" />
                        </div>
                     </div>
                </div>
            </div>

            {/* Bottom Controls */}
            <div className="bg-surface-darker border-t border-border-dark z-30">
                {/* Timeline Slider */}
                <div className="px-6 pt-4 pb-2">
                    <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={progress}
                        onChange={(e) => setProgress(Number(e.target.value))}
                        className="w-full h-1.5 bg-surface-border rounded-lg appearance-none cursor-pointer accent-primary hover:accent-primary-hover transition-all"
                    />
                    <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">
                        <span className="text-primary cursor-pointer hover:text-white transition-colors">Preflop</span>
                        <span className="text-primary cursor-pointer hover:text-white transition-colors">Flop</span>
                        <span className="text-white cursor-pointer">Turn</span>
                        <span className="cursor-pointer hover:text-white transition-colors">River</span>
                        <span className="cursor-pointer hover:text-white transition-colors">Showdown</span>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-4 px-6 py-4 items-center">
                    
                    {/* Playback Controls */}
                    <div className="col-span-4 flex items-center gap-2">
                        <button className="w-10 h-10 flex items-center justify-center rounded-full text-slate-400 hover:bg-white/5 hover:text-white transition-colors">
                            <RotateCcw size={18} />
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-full text-slate-400 hover:bg-white/5 hover:text-white transition-colors">
                            <ChevronLeft size={24} />
                        </button>
                        <button 
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all"
                        >
                            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-full text-slate-400 hover:bg-white/5 hover:text-white transition-colors">
                            <ChevronRight size={24} />
                        </button>
                    </div>

                    {/* Decision Buttons (Hero Action) */}
                    <div className="col-span-4 flex justify-center gap-3">
                         <button className="flex-1 bg-[#2a1a1a] border border-red-900/50 text-red-500 font-bold py-3 rounded-lg hover:bg-red-900/20 transition-all text-sm uppercase shadow-sm">
                            Fold
                        </button>
                         <button className="flex-1 bg-[#1a2a2a] border border-surface-border text-slate-200 font-bold py-3 rounded-lg hover:bg-white/5 transition-all text-sm uppercase shadow-sm">
                            Check
                        </button>
                         <button className="flex-1 bg-gradient-to-b from-primary to-primary-dark text-background-dark font-extrabold py-3 rounded-lg hover:brightness-110 transition-all text-sm uppercase shadow-[0_0_15px_rgba(0,230,191,0.2)] transform active:scale-95">
                            Bet 33%
                        </button>
                    </div>

                    {/* Stats/Equity */}
                    <div className="col-span-4 flex justify-end items-center gap-6">
                        <div className="text-right">
                            <div className="text-[10px] uppercase font-bold text-slate-500">Equity</div>
                            <div className="text-xl font-display font-bold text-primary">68.2%</div>
                        </div>
                        <div className="w-px h-8 bg-border-dark"></div>
                        <div className="text-right">
                            <div className="text-[10px] uppercase font-bold text-slate-500">Pot Odds</div>
                            <div className="text-xl font-display font-bold text-white">28%</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Replayer;