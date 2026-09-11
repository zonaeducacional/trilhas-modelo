import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { databases, DATABASE_ID } from '../lib/appwrite';
import { ID, Query } from 'appwrite';
import { Lock, LogIn, Plus, Trash2, Layout, LogOut, Edit2, Link as LinkIcon, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

// ─────────────────────────────────────────────
// Activities Manager
// ─────────────────────────────────────────────
const ActivitiesManager = () => {
    const [activities, setActivities] = useState([]);
    const [formData, setFormData] = useState({ title: '', description: '', imageUrl: '', link: '', grade: '6', order: 0 });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => { fetchActivities(); }, []);

    const fetchActivities = async () => {
        const res = await databases.listDocuments(DATABASE_ID, 'activities', [Query.orderAsc('grade'), Query.orderAsc('order'), Query.limit(100)]);
        setActivities(res.documents);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = { ...formData, order: Number(formData.order) };
        if (editingId) {
            await databases.updateDocument(DATABASE_ID, 'activities', editingId, data);
        } else {
            await databases.createDocument(DATABASE_ID, 'activities', ID.unique(), data);
        }
        setFormData({ title: '', description: '', imageUrl: '', link: '', grade: '6', order: 0 });
        setEditingId(null);
        fetchActivities();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Remover esta atividade?')) {
            await databases.deleteDocument(DATABASE_ID, 'activities', id);
            fetchActivities();
        }
    };

    return (
        <div className="grid lg:grid-cols-3 gap-8">
            <div className="glass-panel p-6 rounded-xl border border-white/5 h-fit">
                <h2 className="text-xl font-bold text-secondary mb-6 flex items-center gap-2">
                    <Layout className="w-5 h-5 text-primary" /> {editingId ? 'Editar Atividade' : 'Nova Atividade'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <input placeholder="Título" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })}
                        className="w-full bg-surface/50 border border-white/10 rounded-lg p-2 text-secondary" required />
                    <textarea placeholder="Descrição (opcional)" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}
                        className="w-full bg-surface/50 border border-white/10 rounded-lg p-2 text-secondary h-20 resize-none" />
                    <input placeholder="URL da Imagem" value={formData.imageUrl} onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                        className="w-full bg-surface/50 border border-white/10 rounded-lg p-2 text-secondary" />
                    <input placeholder="Link da Atividade" value={formData.link} onChange={e => setFormData({ ...formData, link: e.target.value })}
                        className="w-full bg-surface/50 border border-white/10 rounded-lg p-2 text-secondary" />
                    <div className="grid grid-cols-2 gap-2">
                        <select value={formData.grade} onChange={e => setFormData({ ...formData, grade: e.target.value })}
                            className="bg-surface/50 border border-white/10 rounded-lg p-2 text-secondary">
                            {['6','7','8','9'].map(g => <option key={g} value={g}>{g}º Ano</option>)}
                        </select>
                        <input type="number" placeholder="Ordem" value={formData.order} onChange={e => setFormData({ ...formData, order: e.target.value })}
                            className="bg-surface/50 border border-white/10 rounded-lg p-2 text-secondary" />
                    </div>
                    <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-2 rounded-lg flex items-center justify-center gap-2">
                        <Plus className="w-4 h-4" /> {editingId ? 'Atualizar' : 'Adicionar'}
                    </button>
                    {editingId && (
                        <button type="button" onClick={() => { setEditingId(null); setFormData({ title: '', description: '', imageUrl: '', link: '', grade: '6', order: 0 }); }}
                            className="w-full bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg">Cancelar</button>
                    )}
                </form>
            </div>
            <div className="lg:col-span-2 grid gap-3">
                {activities.map(act => (
                    <div key={act.$id} className="bg-surface/30 p-4 rounded-xl border border-white/5 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                            {act.imageUrl && <img src={act.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0" />}
                            <div className="min-w-0">
                                <h4 className="font-bold text-secondary truncate">{act.title}</h4>
                                <p className="text-xs text-secondary/60">{act.grade}º Ano · Ordem {act.order}</p>
                            </div>
                        </div>
                        <div className="flex gap-2 shrink-0">
                            <button onClick={() => { setFormData({ title: act.title, description: act.description||'', imageUrl: act.imageUrl||'', link: act.link||'', grade: act.grade, order: act.order||0 }); setEditingId(act.$id); }}
                                className="p-2 text-secondary/60 hover:text-yellow-400"><Edit2 className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(act.$id)} className="p-2 text-secondary/60 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                        </div>
                    </div>
                ))}
                {activities.length === 0 && <p className="text-center text-secondary/40 py-8">Nenhuma atividade cadastrada.</p>}
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────
// Links Manager
// ─────────────────────────────────────────────
const LinksManager = () => {
    const [links, setLinks] = useState([]);
    const [formData, setFormData] = useState({ title: '', url: '', icon: '🔗' });
    const [editingId, setEditingId] = useState(null);
    const icons = ['🔗','📘','🎥','🎮','📝','🧩','📊','🌐','📚','🎨','🔬','🎵'];

    useEffect(() => { fetchLinks(); }, []);

    const fetchLinks = async () => {
        const res = await databases.listDocuments(DATABASE_ID, 'links', [Query.limit(100)]);
        setLinks(res.documents);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingId) {
            await databases.updateDocument(DATABASE_ID, 'links', editingId, formData);
        } else {
            await databases.createDocument(DATABASE_ID, 'links', ID.unique(), formData);
        }
        setFormData({ title: '', url: '', icon: '🔗' });
        setEditingId(null);
        fetchLinks();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Remover link?')) {
            await databases.deleteDocument(DATABASE_ID, 'links', id);
            fetchLinks();
        }
    };

    return (
        <div className="grid lg:grid-cols-3 gap-8">
            <div className="glass-panel p-6 rounded-xl border border-white/5 h-fit">
                <h2 className="text-xl font-bold text-secondary mb-6 flex items-center gap-2">
                    <LinkIcon className="w-5 h-5 text-blue-400" /> {editingId ? 'Editar Link' : 'Novo Link'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <input placeholder="Título do Link" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })}
                        className="w-full bg-surface/50 border border-white/10 rounded-lg p-2 text-secondary" required />
                    <input placeholder="URL (https://...)" value={formData.url} onChange={e => setFormData({ ...formData, url: e.target.value })}
                        className="w-full bg-surface/50 border border-white/10 rounded-lg p-2 text-secondary" required />
                    <div className="grid grid-cols-6 gap-2">
                        {icons.map(icon => (
                            <button type="button" key={icon} onClick={() => setFormData({ ...formData, icon })}
                                className={`p-2 rounded text-xl text-center ${formData.icon === icon ? 'bg-primary border border-white' : 'bg-surface/50 border border-white/10'}`}>{icon}</button>
                        ))}
                    </div>
                    <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg">{editingId ? 'Atualizar' : 'Adicionar'}</button>
                    {editingId && <button type="button" onClick={() => { setEditingId(null); setFormData({ title: '', url: '', icon: '🔗' }); }}
                        className="w-full bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg">Cancelar</button>}
                </form>
            </div>
            <div className="lg:col-span-2 grid gap-3">
                {links.map(link => (
                    <div key={link.$id} className="bg-surface/30 p-4 rounded-xl border border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className="text-2xl">{link.icon}</span>
                            <div>
                                <h4 className="font-bold text-secondary">{link.title}</h4>
                                <p className="text-xs text-secondary/60 truncate max-w-xs">{link.url}</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => { setFormData(link); setEditingId(link.$id); }} className="p-2 text-secondary/60 hover:text-yellow-400"><Edit2 className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(link.$id)} className="p-2 text-secondary/60 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────
// Badges Manager
// ─────────────────────────────────────────────
const BadgesManager = () => {
    const [students, setStudents] = useState([]);
    const [formData, setFormData] = useState({ name: '', avatar: '', badges: [] });
    const [editingId, setEditingId] = useState(null);
    const availableBadges = ['historiador','viajante','debate','conexoes','leitor','critico','poeta','arquiteto','palavras','revisor','contador','argumento','colaborador','persistencia','digital'];

    useEffect(() => { fetchStudents(); }, []);

    const fetchStudents = async () => {
        const res = await databases.listDocuments(DATABASE_ID, 'students', [Query.orderAsc('name'), Query.limit(100)]);
        setStudents(res.documents);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingId) {
            await databases.updateDocument(DATABASE_ID, 'students', editingId, formData);
        } else {
            await databases.createDocument(DATABASE_ID, 'students', ID.unique(), formData);
        }
        setFormData({ name: '', avatar: '', badges: [] });
        setEditingId(null);
        fetchStudents();
    };

    const toggleBadge = (badge) => {
        const current = formData.badges || [];
        setFormData({ ...formData, badges: current.includes(badge) ? current.filter(b => b !== badge) : [...current, badge] });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Remover aluno?')) {
            await databases.deleteDocument(DATABASE_ID, 'students', id);
            fetchStudents();
        }
    };

    return (
        <div className="grid lg:grid-cols-2 gap-8">
            <div className="glass-panel p-6 rounded-xl border border-white/5 h-fit">
                <h2 className="text-xl font-bold text-secondary mb-6 flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-400" /> {editingId ? 'Editar Aluno' : 'Cadastrar Aluno'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <input placeholder="Nome do Aluno" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-surface/50 border border-white/10 rounded-lg p-2 text-secondary" required />
                    <input placeholder="URL do Avatar" value={formData.avatar} onChange={e => setFormData({ ...formData, avatar: e.target.value })}
                        className="w-full bg-surface/50 border border-white/10 rounded-lg p-2 text-secondary" />
                    <div>
                        <p className="text-sm text-secondary/70 mb-2">Conquistas:</p>
                        <div className="flex flex-wrap gap-2">
                            {availableBadges.map(badge => (
                                <button type="button" key={badge} onClick={() => toggleBadge(badge)}
                                    className={`px-2 py-1 text-xs rounded border ${formData.badges?.includes(badge) ? 'bg-primary border-primary text-white' : 'bg-transparent border-white/20 text-secondary/70'}`}>
                                    {badge}
                                </button>
                            ))}
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-lg">{editingId ? 'Atualizar Aluno' : 'Cadastrar Aluno'}</button>
                    {editingId && <button type="button" onClick={() => { setEditingId(null); setFormData({ name: '', avatar: '', badges: [] }); }}
                        className="w-full bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg mt-2">Cancelar</button>}
                </form>
            </div>
            <div className="space-y-3">
                {students.map(student => (
                    <div key={student.$id} className="bg-surface/30 p-4 rounded-xl border border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            {student.avatar ? (
                                <img src={student.avatar} alt="" className="w-10 h-10 rounded-full border border-white/10 object-cover" />
                            ) : (
                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">{student.name?.charAt(0)}</div>
                            )}
                            <div>
                                <h4 className="font-bold text-secondary">{student.name}</h4>
                                <p className="text-xs text-yellow-500">{student.badges?.length || 0} conquista(s)</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => { setFormData({ name: student.name, avatar: student.avatar||'', badges: student.badges||[] }); setEditingId(student.$id); }}
                                className="p-2 text-secondary/60 hover:text-yellow-400"><Edit2 className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(student.$id)} className="p-2 text-secondary/60 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────
// Admin Page (Login + Tabs)
// ─────────────────────────────────────────────
const Admin = () => {
    const { currentUser, login, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('activities');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [authError, setAuthError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            setAuthError('');
            setLoading(true);
            await login(email, password);
        } catch {
            setAuthError('Falha ao fazer login. Verifique suas credenciais.');
        }
        setLoading(false);
    };

    if (!currentUser) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="p-8 glass-panel rounded-xl max-w-sm w-full border border-primary/20">
                <div className="flex justify-center mb-6">
                    <div className="p-3 bg-primary/20 rounded-full"><Lock className="w-8 h-8 text-primary" /></div>
                </div>
                <h2 className="text-2xl font-bold text-center mb-6 text-secondary">Área do Professor</h2>
                {authError && <div className="bg-red-500/10 text-red-400 p-3 rounded-lg mb-4 text-sm text-center">{authError}</div>}
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm text-secondary/70 mb-1">Email</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                            className="w-full bg-surface/90 border border-white/10 rounded-lg p-3 text-secondary focus:ring-2 focus:ring-primary outline-none" required />
                    </div>
                    <div>
                        <label className="block text-sm text-secondary/70 mb-1">Senha</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                            className="w-full bg-surface/90 border border-white/10 rounded-lg p-3 text-secondary focus:ring-2 focus:ring-primary outline-none" required />
                    </div>
                    <button type="submit" disabled={loading}
                        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2">
                        {loading ? 'Entrando...' : <><LogIn className="w-5 h-5" /> Entrar</>}
                    </button>
                </form>
            </motion.div>
        </div>
    );

    const tabs = [
        { id: 'activities', label: 'Atividades', icon: Layout },
        { id: 'links',      label: 'Links',       icon: LinkIcon },
        { id: 'badges',     label: 'Badges',      icon: Trophy },
    ];

    return (
        <div>
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-secondary">Painel do Professor</h1>
                    <p className="text-sm text-secondary/60">{currentUser.name || currentUser.email}</p>
                </div>
                <button onClick={logout} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-secondary/60 hover:text-red-400 hover:border-red-400/30 transition-colors text-sm">
                    <LogOut className="w-4 h-4" /> Sair
                </button>
            </div>
            <div className="flex gap-2 mb-8 border-b border-white/10 pb-1">
                {tabs.map(tab => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-t-lg text-sm font-medium transition-colors ${activeTab === tab.id ? 'bg-primary text-white' : 'text-secondary/60 hover:text-secondary'}`}>
                        <tab.icon className="w-4 h-4" />{tab.label}
                    </button>
                ))}
            </div>
            {activeTab === 'activities' && <ActivitiesManager />}
            {activeTab === 'links'      && <LinksManager />}
            {activeTab === 'badges'     && <BadgesManager />}
        </div>
    );
};

export default Admin;
