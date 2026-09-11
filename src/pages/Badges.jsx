import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Loader } from 'lucide-react';
import { databases, DATABASE_ID } from '../lib/appwrite';
import { Query } from 'appwrite';

const badgesData = {
    'historiador': { name: 'Historiador(a) Investigativo(a)', url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_1o0oh11o0oh11o0o.png' },
    'viajante':    { name: 'Viajante do Tempo',               url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_23uuf123uuf123uu.png' },
    'debate':      { name: 'Guardião/Guardiã do Debate',      url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_3od0ct3od0ct3od0.png' },
    'conexoes':    { name: 'Mestre das Conexões',             url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_7fue387fue387fue.png' },
    'leitor':      { name: 'Leitor(a) Voraz',                 url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_8rl7cd8rl7cd8rl7.png' },
    'critico':     { name: 'Crítico(a) Literário(a)',         url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_dkxxrpdkxxrpdkxx.png' },
    'poeta':       { name: 'Poeta Revelação',                 url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_gu9j15gu9j15gu9j.png' },
    'arquiteto':   { name: 'Arquiteto(a) de Mundos',          url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_iv4loriv4loriv4l.png' },
    'palavras':    { name: 'Mestre das Palavras',             url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_oe7724oe7724oe77.png' },
    'revisor':     { name: 'Revisor(a) Implacável',           url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_pal527pal527pal5.png' },
    'contador':    { name: 'Contador(a) de Histórias',        url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_par0fppar0fppar0.png' },
    'argumento':   { name: 'Poder do Argumento',              url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_rntrmmrntrmmrntr.png' },
    'colaborador': { name: 'Colaborador(a) Incrível',         url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_uo499wuo499wuo49.png' },
    'persistencia':{ name: 'Mestre da Persistência',          url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_wts3jewts3jewts3.png' },
    'digital':     { name: 'Entusiasta Digital',              url: 'https://oda.nekoweb.org/badges/Gemini_Generated_Image_yg4ur4yg4ur4yg4u.png' },
};

const Badges = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        databases.listDocuments(DATABASE_ID, 'students', [Query.orderAsc('name'), Query.limit(100)])
            .then(res => setStudents(res.documents))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <div className="flex justify-center items-center py-24">
            <Loader className="w-8 h-8 animate-spin text-primary" />
        </div>
    );

    return (
        <div>
            <div className="mb-10 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-500/10 mb-4 border border-yellow-500/20">
                    <Trophy className="w-8 h-8 text-yellow-500" />
                </div>
                <h2 className="text-3xl font-bold text-gradient-gold">Mural das Conquistas</h2>
                <p className="text-secondary/60 mt-2">As medalhas conquistadas pelos alunos até agora.</p>
            </div>

            {students.length === 0 ? (
                <div className="text-center py-16 text-secondary/50">
                    <Award className="w-12 h-12 mx-auto mb-4 opacity-40" />
                    <p className="text-xl">Nenhum aluno cadastrado ainda.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {students.map((student, i) => (
                        <motion.div key={student.$id}
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                            className="glass-card rounded-2xl p-6">
                            <div className="flex items-center gap-4 mb-5">
                                {student.avatar ? (
                                    <img src={student.avatar} alt={student.name} className="w-14 h-14 rounded-full border-2 border-primary/30 object-cover" />
                                ) : (
                                    <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">
                                        {student.name?.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <div>
                                    <h3 className="font-bold text-secondary text-lg leading-tight">{student.name}</h3>
                                    <p className="text-sm text-yellow-600 font-medium">{student.badges?.length || 0} conquista{student.badges?.length !== 1 ? 's' : ''}</p>
                                </div>
                            </div>
                            {student.badges && student.badges.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {student.badges.map(badgeKey => {
                                        const badge = badgesData[badgeKey];
                                        return badge ? (
                                            <div key={badgeKey} className="flex flex-col items-center gap-1 group" title={badge.name}>
                                                <img src={badge.url} alt={badge.name} className="w-12 h-12 rounded-full border border-yellow-500/30 object-cover group-hover:scale-110 transition-transform" />
                                            </div>
                                        ) : null;
                                    })}
                                </div>
                            ) : (
                                <p className="text-sm text-secondary/40 italic">Nenhuma conquista ainda.</p>
                            )}
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Badges;
