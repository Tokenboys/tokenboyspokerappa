import React from 'react';
import PlayingCard from '../components/PlayingCard';
import { Wallet, ArrowUpRight, Clock, Plus, Target, Trophy, TrendingUp, Medal } from 'lucide-react';
import { HandHistory } from '../types';

const Dashboard: React.FC = () => {
    
    const recentHands: HandHistory[] = [
        { id: '1', title: 'KK vs AA - NL200', date: 'Hace 2h', result: 'loss', amount: -400, heroCards: [{rank: 'K', suit: 'hearts'}, {rank: 'K', suit: 'clubs'}] },
        { id: '2', title: 'Bluff River - NL500', date: 'Hace 5h', result: 'win', amount: 1250, heroCards: [{rank: 'A', suit: 'spades'}, {rank: 'Q', suit: 'diamonds'}] },
        { id: '3', title: 'Set vs Flush', date: 'Ayer', result: 'pending', amount: 0, heroCards: [{rank: '7', suit: 'hearts'}, {rank: '7', suit: 'spades'}] },
    ];

    const leaderboard = [
        { rank: 1, name: 'AlphaShark', accuracy: 98.5, hands: 1420, trend: 'up' },
        { rank: 2, name: 'PokerPro_99', accuracy: 96.2, hands: 850, trend: 'up' },
        { rank: 3, name: 'GTO_Wizard', accuracy: 95.8, hands: 2100, trend: 'down' },
        { rank: 4, name: 'NitReg23', accuracy: 89.4, hands: 430, trend: 'same' },
        { rank: 5, name: 'LooseCannon', accuracy: 88.1, hands: 620, trend: 'up' },
    ];

    return (
        <div className="h-full flex flex-col overflow-y-auto p-8 custom-scrollbar">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-display font-bold text-white mb-1">Panel de Control</h1>
                    <p className="text-slate-400">Bienvenido de nuevo, PokerPro.</p>
                </div>
                <div className="flex items-center gap-4">
                     <button className="bg-surface-dark border border-border-dark text-white p-2 rounded-lg hover:bg-surface-border transition-colors relative">
                        <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
                        <span className="material-symbols-outlined font-bold text-xl px-1">notifications</span>
                    </button>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-blue-500 border-2 border-surface-border cursor-pointer hover:ring-2 hover:ring-primary hover:ring-offset-2 hover:ring-offset-surface-darker transition-all"></div>
                </div>
            </header>

            {/* Top Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
                {/* Stats Card */}
                <div className="col-span-12 md:col-span-4 bg-surface-dark rounded-xl p-6 border border-border-dark shadow-lg relative overflow-hidden group">
                     <div className="absolute right-0 top-0 w-32 h-32 bg-primary/5 blur-[50px] rounded-full group-hover:bg-primary/10 transition-colors"></div>
                    <div className="flex items-center gap-4 mb-4 relative z-10">
                        <div className="p-3 bg-primary/10 rounded-xl text-primary">
                            <Wallet size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Puntos de Miel</p>
                            <p className="text-3xl font-display font-bold text-white">2,450</p>
                        </div>
                    </div>
                    <div className="w-full bg-surface-darker h-2 rounded-full overflow-hidden mb-2">
                        <div className="bg-primary h-full w-[70%]"></div>
                    </div>
                    <p className="text-xs text-slate-500">Nivel Maestro - 70% completado</p>
                </div>

                <div className="col-span-12 md:col-span-4 bg-surface-dark rounded-xl p-6 border border-border-dark shadow-lg flex flex-col justify-between">
                    <div className="flex items-center gap-3 mb-2">
                        <Target className="text-blue-500" size={24} />
                        <h3 className="text-lg font-bold text-white">Precisión GTO</h3>
                    </div>
                    <div className="flex items-end gap-2">
                        <span className="text-4xl font-display font-bold text-white">92.4%</span>
                        <span className="text-green-500 text-sm font-bold mb-1 flex items-center">
                            <ArrowUpRight size={16} /> +1.2%
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-2">Basado en tus últimas 100 manos resueltas.</p>
                </div>

                <div className="col-span-12 md:col-span-4 bg-surface-dark rounded-xl p-6 border border-border-dark shadow-lg flex items-center justify-center cursor-pointer hover:border-primary/50 transition-colors group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="text-center relative z-10">
                        <div className="w-16 h-16 rounded-full bg-surface-darker border-2 border-dashed border-slate-600 flex items-center justify-center mx-auto mb-3 group-hover:border-primary group-hover:text-primary transition-colors text-slate-400">
                            <Plus size={32} />
                        </div>
                        <h3 className="text-white font-bold">Importar Mano</h3>
                        <p className="text-slate-500 text-sm">Pegar texto o subir archivo</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Activity */}
                <div className="lg:col-span-7">
                    <h2 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-2">
                        <Clock size={20} className="text-primary" />
                        Actividad Reciente
                    </h2>
                    
                    <div className="space-y-3">
                        {recentHands.map((hand) => (
                            <div key={hand.id} className="bg-surface-dark hover:bg-surface-darker border border-border-dark p-4 rounded-xl flex items-center justify-between group transition-all cursor-pointer hover:border-primary/30 hover:shadow-lg hover:translate-x-1">
                                <div className="flex items-center gap-5">
                                    <div className="flex -space-x-8 hover:space-x-1 transition-all duration-300">
                                        <PlayingCard rank={hand.heroCards[0].rank} suit={hand.heroCards[0].suit} size="sm" className="shadow-[-2px_0_10px_rgba(0,0,0,0.5)] rotate-[-6deg] origin-bottom-right" />
                                        <PlayingCard rank={hand.heroCards[1].rank} suit={hand.heroCards[1].suit} size="sm" className="shadow-[-2px_0_10px_rgba(0,0,0,0.5)] rotate-[6deg] origin-bottom-left" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-base group-hover:text-primary transition-colors">{hand.title}</h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs text-slate-500">{hand.date}</span>
                                            <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                                            <span className={`text-xs font-bold ${
                                                hand.result === 'win' ? 'text-green-500' : 
                                                hand.result === 'loss' ? 'text-danger' : 'text-yellow-500'
                                            }`}>
                                                {hand.result === 'win' ? 'Victoria' : hand.result === 'loss' ? 'Derrota' : 'Pendiente'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className={`font-display font-bold text-lg ${hand.amount > 0 ? 'text-green-500' : hand.amount < 0 ? 'text-danger' : 'text-slate-500'}`}>
                                    {hand.amount > 0 ? '+' : ''}{hand.amount === 0 ? '--' : `$${Math.abs(hand.amount)}`}
                                </div>
                            </div>
                        ))}
                         <div className="text-center mt-4">
                            <button className="text-sm text-slate-500 hover:text-white transition-colors">Ver historial completo</button>
                        </div>
                    </div>
                </div>

                {/* Right Column: Leaderboard */}
                <div className="lg:col-span-5">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                            <Trophy size={20} className="text-yellow-500" />
                            Mejores Grinders
                        </h2>
                        <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20">Semanal</span>
                    </div>

                    <div className="bg-surface-dark border border-border-dark rounded-xl overflow-hidden">
                        <div className="grid grid-cols-12 bg-surface-darker px-4 py-3 border-b border-border-dark text-xs font-bold text-slate-500 uppercase tracking-wider">
                            <div className="col-span-2 text-center">Pos</div>
                            <div className="col-span-6">Jugador</div>
                            <div className="col-span-4 text-right">% Acierto</div>
                        </div>
                        
                        <div className="divide-y divide-border-dark">
                            {leaderboard.map((user) => (
                                <div key={user.rank} className="grid grid-cols-12 px-4 py-3 items-center hover:bg-surface-border/50 transition-colors group">
                                    <div className="col-span-2 flex justify-center">
                                        {user.rank === 1 ? (
                                            <div className="w-8 h-8 rounded-full bg-yellow-500/20 text-yellow-500 flex items-center justify-center border border-yellow-500/50 shadow-[0_0_10px_rgba(234,179,8,0.2)]">
                                                <Medal size={16} />
                                            </div>
                                        ) : user.rank === 2 ? (
                                            <div className="w-8 h-8 rounded-full bg-slate-300/20 text-slate-300 flex items-center justify-center border border-slate-300/50">
                                                <span className="font-bold">2</span>
                                            </div>
                                        ) : user.rank === 3 ? (
                                            <div className="w-8 h-8 rounded-full bg-orange-700/20 text-orange-400 flex items-center justify-center border border-orange-700/50">
                                                <span className="font-bold">3</span>
                                            </div>
                                        ) : (
                                            <span className="text-slate-500 font-mono">{user.rank}</span>
                                        )}
                                    </div>
                                    <div className="col-span-6 flex flex-col justify-center">
                                        <div className="text-white font-bold text-sm flex items-center gap-2">
                                            {user.name}
                                            {user.rank <= 3 && <TrendingUp size={12} className="text-green-500" />}
                                        </div>
                                        <div className="text-xs text-slate-500">{user.hands} manos</div>
                                    </div>
                                    <div className="col-span-4 text-right">
                                        <div className={`font-display font-bold text-lg ${user.accuracy >= 95 ? 'text-primary' : user.accuracy >= 90 ? 'text-blue-400' : 'text-white'}`}>
                                            {user.accuracy}%
                                        </div>
                                        <div className="w-full bg-surface-darker h-1.5 rounded-full overflow-hidden mt-1 ml-auto max-w-[80px]">
                                            <div className={`h-full rounded-full ${user.accuracy >= 95 ? 'bg-primary' : 'bg-blue-500'}`} style={{width: `${user.accuracy}%`}}></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-3 text-center border-t border-border-dark bg-surface-darker hover:bg-surface-border transition-colors cursor-pointer">
                            <span className="text-xs text-slate-400 hover:text-white">Ver clasificación global</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;