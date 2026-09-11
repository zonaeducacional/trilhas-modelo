import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, BookOpen, Rocket } from 'lucide-react';
import { databases, DATABASE_ID } from '../lib/appwrite';
import { Query } from 'appwrite';

const GRADES = ['6', '7', '8', '9'];
const GRADE_LABELS = { '6': '6º Ano', '7': '7º Ano', '8': '8º Ano', '9': '9º Ano' };

const Home = () => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('home');

    useEffect(() => {
        databases.listDocuments(DATABASE_ID, 'activities', [Query.orderAsc('order'), Query.limit(100)])
            .then(res => setActivities(res.documents))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const renderHome = () => (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center py-16 px-4">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1 }}>
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-6 border border-primary/20">
                    <Rocket className="w-12 h-12 text-primary" />
                </div>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Trilhas Digitais</h2>
            <p className="text-secondary/70 text-lg mb-12 max-w-xl mx-auto">Escolha a sua turma para acessar as atividades, desafios e trilhas de aprendizagem.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                {GRADES.map((g, i) => (
                    <motion.button key={g} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }}
                        onClick={() => setActiveTab(g)}
                        className="glass-card p-6 rounded-2xl cursor-pointer group hover:border-primary/40 hover:shadow-primary/10 text-center">
                        <BookOpen className="w-8 h-8 mx-auto mb-3 text-primary group-hover:scale-110 transition-transform" />
                        <span className="text-xl font-bold text-secondary group-hover:text-primary transition-colors">{GRADE_LABELS[g]}</span>
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );

    const renderGrade = (grade) => {
        const gradeActivities = activities.filter(a => a.grade === grade);
        return (
            <motion.div key={grade} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <div className="flex items-center gap-4 mb-8">
                    <button onClick={() => setActiveTab('home')} className="text-secondary/60 hover:text-primary transition-colors text-sm">← Voltar</button>
                    <h2 className="text-3xl font-bold text-gradient">{GRADE_LABELS[grade]}</h2>
                </div>
                {loading ? (
                    <div className="text-center py-16 text-secondary/60">Carregando atividades...</div>
                ) : (
                    <div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {gradeActivities.map((activity, i) => (
                                <motion.a key={activity.$id} href={activity.link} target="_blank" rel="noopener noreferrer"
                                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                                    className="glass-card rounded-2xl overflow-hidden group cursor-pointer block">
                                    <div className="relative aspect-video bg-primary/10 overflow-hidden">
                                        {activity.imageUrl ? (
                                            <img src={activity.imageUrl} alt={activity.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <Gamepad2 className="w-12 h-12 text-primary/30" />
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <span className="bg-primary text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">Acessar</span>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <h4 className="text-lg font-bold text-secondary group-hover:text-primary transition-colors">{activity.title}</h4>
                                        {activity.description && <p className="text-sm text-secondary/70 mt-1 line-clamp-2">{activity.description}</p>}
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                        {gradeActivities.length === 0 && (
                            <div className="col-span-full py-16 text-center text-secondary/50 bg-white/5 rounded-2xl border border-dashed border-white/10">
                                <Gamepad2 className="w-12 h-12 mx-auto mb-4 opacity-40" />
                                <p className="text-xl">Nenhuma atividade disponível no momento.</p>
                                <p className="text-sm mt-1">Aguarde as novidades do professor!</p>
                            </div>
                        )}
                    </div>
                )}
            </motion.div>
        );
    };

    return (
        <div className="min-h-[80vh]">
            {activeTab === 'home' ? renderHome() : renderGrade(activeTab)}
        </div>
    );
};

export default Home;
