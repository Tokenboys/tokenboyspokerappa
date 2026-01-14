import React, { useState } from 'react';
import PlayingCard from '../components/PlayingCard';
import { CheckCircle, Flag, Save, Sliders, PlayCircle } from 'lucide-react';

const Resolution: React.FC = () => {
    const [score, setScore] = useState(82);

    return (
        <div className="h-full flex flex-col lg:flex-row bg-background-dark overflow-hidden">
            {/* Left: Replay Context */}
            <section className="w-full lg:w-[40%] flex flex-col border-r border-border-dark bg-surface-dark overflow-y-auto custom-scrollbar">
                <div className="p-6 sticky top-0 bg-surface-dark/95 backdrop-blur-sm z-10 border-b border-border-dark">
                     <div className="flex items-center gap-2 text-sm mb-4">
                        <span className="text-slate-400">Cola</span>
                        <span className="text-slate-600">/</span>
                        <span className="text-white font-bold">Mano #8821</span>
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white mb-1">Revisión: AA vs KK</h2>
                    <p className="text-slate-400 text-sm">Jugador: <span className="text-primary">PokerKing99</span> • NL200</p>
                </div>

                <div className="p-6">
                    {/* Visualizer Snapshot */}
                    <div className="aspect-video w-full rounded-xl bg-background-dark border border-border-dark relative overflow-hidden shadow-2xl mb-8 group cursor-pointer">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <PlayCircle size={48} className="text-white opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                        </div>
                        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                             <div className="flex justify-center gap-2">
                                 <PlayingCard rank="K" suit="diamonds" size="sm" />
                                 <PlayingCard rank="7" suit="spades" size="sm" />
                                 <PlayingCard rank="2" suit="hearts" size="sm" />
                                 <PlayingCard rank="J" suit="clubs" size="sm" />
                                 <PlayingCard rank="9" suit="diamonds" size="sm" className="ring-2 ring-primary" />
                             </div>
                        </div>
                    </div>

                    {/* Action Log */}
                    <div className="relative border-l border-border-dark ml-3 space-y-8 pb-10">
                        <div className="ml-6 relative">
                            <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-slate-600 ring-4 ring-surface-dark"></span>
                            <p className="text-xs text-slate-500 font-bold mb-1">PRE-FLOP</p>
                            <div className="text-slate-300 text-sm">Hero sube a $6 (3bb)</div>
                            <div className="text-slate-400 text-sm">Villano iguala $6</div>
                        </div>
                         <div className="ml-6 relative">
                            <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-primary ring-4 ring-surface-dark shadow-[0_0_10px_rgba(0,230,191,0.5)]"></span>
                            <p className="text-xs text-primary font-bold mb-1">FLOP — K♦ 7♠ 2♥</p>
                            <div className="p-3 bg-surface-border/50 rounded-lg border border-border-dark">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="text-slate-300 text-sm">Villano pasa</div>
                                        <div className="text-white text-sm font-bold mt-1">Hero pasa <span className="text-xs font-normal text-slate-400 ml-1">(¿Error?)</span></div>
                                    </div>
                                    <Flag size={16} className="text-yellow-500" />
                                </div>
                            </div>
                        </div>
                        <div className="ml-6 relative">
                            <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-slate-600 ring-4 ring-surface-dark"></span>
                            <p className="text-xs text-slate-500 font-bold mb-1">TURN — J♣</p>
                            <div className="text-slate-300 text-sm">Villano apuesta $9</div>
                            <div className="text-slate-300 text-sm">Hero iguala $9</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Right: Evaluation Form */}
            <section className="flex-1 bg-background-dark flex flex-col relative overflow-hidden">
                <div className="flex-1 overflow-y-auto p-8 pb-32">
                    <div className="max-w-3xl mx-auto space-y-8">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-display font-bold text-white">Evaluación</h2>
                            <div className="flex items-center gap-2 text-xs text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                                Guardado hace 1m
                            </div>
                        </div>

                        {/* Decision Block */}
                        <div className="bg-surface-dark rounded-xl border border-border-dark p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-white font-display font-semibold text-lg flex items-center gap-3">
                                    <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                                    Decisión en Flop
                                </h3>
                                <div className="text-xs font-mono bg-surface-border px-2 py-1 rounded text-slate-300">K♦ 7♠ 2♥</div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-background-dark p-4 rounded-lg border border-border-dark">
                                    <span className="text-xs text-slate-500 uppercase font-bold">Acción del Usuario</span>
                                    <div className="text-white text-lg font-medium mt-1">Pasar (Check)</div>
                                </div>
                                <div>
                                    <span className="text-xs text-slate-500 uppercase font-bold mb-2 block">Línea Óptima</span>
                                    <div className="flex gap-2">
                                        <button className="flex-1 py-2 rounded-lg border border-border-dark text-slate-400 text-sm hover:bg-surface-border">Check</button>
                                        <button className="flex-1 py-2 rounded-lg border border-primary bg-primary/20 text-primary text-sm font-bold shadow-[0_0_10px_rgba(0,230,191,0.1)]">Bet</button>
                                        <button className="flex-1 py-2 rounded-lg border border-border-dark text-slate-400 text-sm hover:bg-surface-border">Fold</button>
                                    </div>
                                    <div className="mt-3 flex items-center gap-2">
                                        <span className="text-xs text-slate-500">Tamaño preferido:</span>
                                        <input type="text" className="w-16 bg-background-dark border border-border-dark rounded text-center text-sm text-white py-1" defaultValue="33%" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Analysis Text Area */}
                        <div className="bg-surface-dark rounded-xl border border-border-dark p-6">
                            <h3 className="text-white font-display font-semibold text-lg mb-4">Análisis del Profesor</h3>
                            <textarea 
                                className="w-full h-32 bg-background-dark border border-border-dark rounded-xl p-4 text-slate-200 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm leading-relaxed resize-none"
                                placeholder="Explica el razonamiento GTO aquí..."
                            ></textarea>
                            <div className="flex flex-wrap gap-2 mt-4">
                                {['+ Línea Pasiva', '+ Error de Tamaño', '+ Buena Disciplina'].map(tag => (
                                    <button key={tag} className="px-3 py-1 rounded-full bg-surface-border border border-border-dark text-xs text-slate-300 hover:text-primary hover:border-primary transition-colors">
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Score Slider */}
                        <div className="bg-gradient-to-br from-surface-dark to-[#001a17] rounded-xl border border-border-dark p-8 relative overflow-hidden">
                             <div className="absolute right-0 top-0 w-32 h-32 bg-primary/5 blur-[50px] rounded-full"></div>
                             <div className="flex items-center gap-8 relative z-10">
                                 <div className="flex-1">
                                     <div className="flex justify-between mb-4">
                                         <span className="text-white font-display font-bold text-lg">Puntuación de Maestría</span>
                                         <span className="text-primary text-2xl font-bold">{score}</span>
                                     </div>
                                     <input 
                                        type="range" 
                                        min="0" 
                                        max="100" 
                                        value={score} 
                                        onChange={(e) => setScore(Number(e.target.value))}
                                        className="w-full h-2 bg-surface-border rounded-lg appearance-none cursor-pointer accent-primary"
                                     />
                                     <div className="flex justify-between text-xs text-slate-500 font-mono mt-2">
                                        <span>0 (Error Grave)</span>
                                        <span>100 (Perfecto)</span>
                                     </div>
                                 </div>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-surface-dark/90 backdrop-blur-xl border-t border-border-dark z-20 flex justify-end gap-4">
                    <button className="px-6 py-3 rounded-xl border border-border-dark text-slate-300 font-medium hover:bg-white/5 transition-colors flex items-center gap-2">
                        <Save size={18} /> Guardar Borrador
                    </button>
                    <button className="px-8 py-3 rounded-xl bg-primary text-background-dark font-bold hover:bg-primary-hover transition-all shadow-[0_0_20px_rgba(0,230,191,0.2)] flex items-center gap-2">
                        <CheckCircle size={20} />
                        Resolver y Notificar
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Resolution;