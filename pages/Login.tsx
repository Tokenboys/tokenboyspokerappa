import React from 'react';
import { Hexagon, ArrowRight } from 'lucide-react';

interface LoginProps {
    onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin();
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-background-dark relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px]"></div>

            <div className="w-full max-w-md p-8 relative z-10">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surface-dark border border-border-dark shadow-2xl mb-6 text-primary">
                        <Hexagon size={40} strokeWidth={2} />
                    </div>
                    <h1 className="text-4xl font-display font-bold text-white mb-2">Bienvenido</h1>
                    <p className="text-slate-400">Ingresa a Poker Hive para analizar tus manos.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email</label>
                        <input 
                            type="email" 
                            defaultValue="pro@pokerhive.com"
                            className="w-full bg-surface-darker border border-border-dark text-white rounded-xl px-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-slate-600"
                            placeholder="nombre@ejemplo.com"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Contraseña</label>
                        <input 
                            type="password" 
                            defaultValue="password123"
                            className="w-full bg-surface-darker border border-border-dark text-white rounded-xl px-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-slate-600"
                            placeholder="••••••••"
                        />
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-primary hover:bg-primary-hover text-background-dark font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(0,230,191,0.2)] hover:shadow-[0_0_30px_rgba(0,230,191,0.4)] active:scale-[0.98]"
                    >
                        Ingresar
                        <ArrowRight size={20} />
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-slate-500">
                    ¿No tienes cuenta? <span className="text-primary cursor-pointer hover:underline">Regístrate</span>
                </p>
            </div>
        </div>
    );
};

export default Login;