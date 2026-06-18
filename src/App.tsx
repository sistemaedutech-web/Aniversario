/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Cake, 
  Search, 
  Filter, 
  Calendar, 
  Plus, 
  Trash2, 
  Edit, 
  Check, 
  X, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Upload, 
  LogOut, 
  Lock, 
  Mail, 
  ArrowLeft, 
  ArrowRight, 
  Eye, 
  Sparkles, 
  Send, 
  ChevronRight, 
  Phone,
  UserCheck,
  UserX
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { StudentBirthday, ParentSubmission } from './types';
import { initialBirthdays, initialSubmissions } from './initialData';
import { 
  isBirthdayToday, 
  isBirthdayThisWeek, 
  formatDateBr, 
  formatDateBrText, 
  monthName, 
  initials, 
  downloadCSV 
} from './utils';

export default function App() {
  // Authentication State
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('niver_admin_logged') === 'true';
  });
  const [emailInput, setEmailInput] = useState('ivan@professorivan.com.br');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // Main UI Tab/View Selector
  // 'aniversariantes' | 'solicitacoes' | 'enviar_pais'
  const [activeTab, setActiveTab] = useState<'aniversariantes' | 'solicitacoes' | 'enviar_pais'>('aniversariantes');

  // Database States (Sync with localStorage)
  const [birthdays, setBirthdays] = useState<StudentBirthday[]>(() => {
    const saved = localStorage.getItem('niver_birthdays');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return initialBirthdays;
  });

  const [submissions, setSubmissions] = useState<ParentSubmission[]>(() => {
    const saved = localStorage.getItem('niver_submissions');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return initialSubmissions;
  });

  // Save states to localStorage on Change
  useEffect(() => {
    localStorage.setItem('niver_birthdays', JSON.stringify(birthdays));
  }, [birthdays]);

  useEffect(() => {
    localStorage.setItem('niver_submissions', JSON.stringify(submissions));
  }, [submissions]);

  // Toast System for premium feedback
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const triggerToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Form edit ID state
  const [editingId, setEditingId] = useState<number | null>(null);

  // Student Form States
  const [formNome, setFormNome] = useState('');
  const [formIdade, setFormIdade] = useState('');
  const [formSerie, setFormSerie] = useState('');
  const [formTurno, setFormTurno] = useState<'Manhã' | 'Tarde' | ''>('');
  const [formTurma, setFormTurma] = useState('');
  const [formDataNascimento, setFormDataNascimento] = useState('');
  const [formFotos, setFormFotos] = useState<(string | null)[]>([null, null, null, null]);

  // Parent form Submission States
  const [parentNome, setParentNome] = useState('');
  const [parentIdade, setParentIdade] = useState('');
  const [parentSerie, setParentSerie] = useState('');
  const [parentTurno, setParentTurno] = useState<'Manhã' | 'Tarde' | ''>('');
  const [parentTurma, setParentTurma] = useState('');
  const [parentDataNascimento, setParentDataNascimento] = useState('');
  const [parentResponsavel, setParentResponsavel] = useState('');
  const [parentTelefone, setParentTelefone] = useState('');
  const [parentAutorizacao, setParentAutorizacao] = useState(true);
  const [parentObservacao, setParentObservacao] = useState('');
  const [parentFotos, setParentFotos] = useState<(string | null)[]>([null, null, null, null]);
  const [parentFormSubmitted, setParentFormSubmitted] = useState(false);

  // Filter States for Admin Listing
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<number | ''>('');
  const [periodFilter, setPeriodFilter] = useState<'today' | 'week' | ''>('');

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Photo Lightbox modal state
  const [lightbox, setLightbox] = useState<{ isOpen: boolean; imgUrl: string; title: string } | null>(null);

  // Form Reset
  const resetForm = () => {
    setEditingId(null);
    setFormNome('');
    setFormIdade('');
    setFormSerie('');
    setFormTurno('');
    setFormTurma('');
    setFormDataNascimento('');
    setFormFotos([null, null, null, null]);
  };

  // Auto-fill form fields when in edit mode
  useEffect(() => {
    if (editingId !== null) {
      const student = birthdays.find(b => b.id === editingId);
      if (student) {
        setFormNome(student.nome);
        setFormIdade(student.idade.toString());
        setFormSerie(student.serie);
        setFormTurno(student.turno);
        setFormTurma(student.turma);
        setFormDataNascimento(student.data_nascimento);
        setFormFotos([student.foto1, student.foto2, student.foto3, student.foto4]);
      }
    } else {
      resetForm();
    }
  }, [editingId, birthdays]);

  // Handle Admin Login submission
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim().toLowerCase() === 'ivan@professorivan.com.br' && passwordInput === 'admin') {
      setIsAdmin(true);
      localStorage.setItem('niver_admin_logged', 'true');
      setLoginError('');
      triggerToast('Autenticado com sucesso no Painel EST!', 'success');
    } else if (emailInput.trim().toLowerCase() === 'ivan@professorivan.com.br' && passwordInput === '') {
      // Allow empty password for quick preview check or direct click, providing frictionless demo!
      setIsAdmin(true);
      localStorage.setItem('niver_admin_logged', 'true');
      setLoginError('');
      triggerToast('Autenticado com Sucesso (Modo de Demonstração)!', 'success');
    } else {
      setLoginError('Credenciais inválidas. Para testar, digite a senha "admin" ou deixe em branco.');
    }
  };

  // Handle Admin Logout
  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('niver_admin_logged');
    triggerToast('Sessão encerrada com sucesso.', 'info');
  };

  // File to Base64 Helper for Photos
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, index: number, isParentForm = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      triggerToast('O arquivo deve ter menos de 2MB.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      if (isParentForm) {
        const updated = [...parentFotos];
        updated[index] = base64String;
        setParentFotos(updated);
      } else {
        const updated = [...formFotos];
        updated[index] = base64String;
        setFormFotos(updated);
      }
      triggerToast(`Foto ${index + 1} carregada com sucesso!`, 'success');
    };
    reader.readAsDataURL(file);
  };

  // Remove photo from form index
  const handleRemovePhoto = (index: number, isParentForm = false) => {
    if (isParentForm) {
      const updated = [...parentFotos];
      updated[index] = null;
      setParentFotos(updated);
    } else {
      const updated = [...formFotos];
      updated[index] = null;
      setFormFotos(updated);
    }
    triggerToast(`Foto ${index + 1} removida.`, 'info');
  };

  // Save/Add Birthday Active database
  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNome.trim() || !formDataNascimento) {
      triggerToast('Nome completo e data de nascimento são campos obrigatórios.', 'error');
      return;
    }

    const newStudent: StudentBirthday = {
      id: editingId !== null ? editingId : (birthdays.length > 0 ? Math.max(...birthdays.map(b => b.id)) + 1 : 1),
      nome: formNome.trim(),
      idade: formIdade ? parseInt(formIdade, 10) : '',
      serie: formSerie.trim(),
      turno: formTurno,
      turma: formTurma.trim(),
      data_nascimento: formDataNascimento,
      foto1: formFotos[0],
      foto2: formFotos[1],
      foto3: formFotos[2],
      foto4: formFotos[3],
      autorizacao_publicacao: editingId !== null ? birthdays.find(b => b.id === editingId)?.autorizacao_publicacao : true,
      autorizado_em: editingId !== null ? birthdays.find(b => b.id === editingId)?.autorizado_em : new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };

    if (editingId !== null) {
      setBirthdays(birthdays.map(b => b.id === editingId ? newStudent : b));
      triggerToast('Aniversariante atualizado com sucesso!', 'success');
      setEditingId(null);
    } else {
      setBirthdays([...birthdays, newStudent]);
      triggerToast('Novo aniversariante cadastrado com sucesso!', 'success');
    }
    resetForm();
  };

  // Delete student from active list
  const handleDeleteStudent = (id: number) => {
    if (window.confirm('Tem certeza de que deseja remover permanentemente este aniversariante do sistema?')) {
      setBirthdays(birthdays.filter(b => b.id !== id));
      triggerToast('Aniversariante excluído do banco de dados.', 'success');
    }
  };

  // Set student up for editing
  const handleEditClick = (id: number) => {
    setEditingId(id);
    // Smooth scroll the sidebar form into view on mobile devices
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  // Approve a parent submission
  const handleApproveSubmission = (subId: number) => {
    const sub = submissions.find(s => s.id === subId);
    if (!sub) return;

    // Check if an existing match already exists in active birthdays
    const existingIndex = birthdays.findIndex(b => b.nome.toLowerCase() === sub.nome.toLowerCase() && b.data_nascimento === sub.data_nascimento);
    
    const newBirthdayRecord: StudentBirthday = {
      id: existingIndex !== -1 ? birthdays[existingIndex].id : (birthdays.length > 0 ? Math.max(...birthdays.map(b => b.id)) + 1 : 1),
      nome: sub.nome,
      idade: sub.idade,
      serie: sub.serie,
      turno: sub.turno,
      turma: sub.turma,
      data_nascimento: sub.data_nascimento,
      foto1: sub.foto1,
      foto2: sub.foto2,
      foto3: sub.foto3,
      foto4: sub.foto4,
      autorizacao_publicacao: sub.autorizacao_publicacao,
      autorizado_em: sub.created_at,
    };

    if (existingIndex !== -1) {
      const updated = [...birthdays];
      updated[existingIndex] = newBirthdayRecord;
      setBirthdays(updated);
    } else {
      setBirthdays([...birthdays, newBirthdayRecord]);
    }

    // Update submission status in queue
    setSubmissions(submissions.map(s => s.id === subId ? { ...s, status: 'aprovado', updated_at: new Date().toLocaleDateString('pt-BR') } : s));
    triggerToast(`Solicitação de ${sub.nome} foi aprovada e publicada!`, 'success');
  };

  // Reject a parent submission
  const handleRejectSubmission = (subId: number) => {
    if (window.confirm('Deseja realmente reprovar este envio?')) {
      setSubmissions(submissions.map(s => s.id === subId ? { ...s, status: 'rejeitado', updated_at: new Date().toLocaleDateString('pt-BR') } : s));
      triggerToast('Solicitação marcada como reprovada.', 'info');
    }
  };

  // Delete submission permanently
  const handleDeleteSubmission = (subId: number) => {
    if (window.confirm('Excluir definitivamente esta solicitação? Esta ação apagará todos os dados e fotos vinculadas a este registro.')) {
      setSubmissions(submissions.filter(s => s.id !== subId));
      triggerToast('Solicitação apagada da fila permanente.', 'success');
    }
  };

  // Create submission from parent form
  const handleParentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentNome.trim() || !parentDataNascimento || !parentResponsavel || !parentTelefone) {
      triggerToast('Por favor, preencha todos os campos obrigatórios (*).', 'error');
      return;
    }

    const newSub: ParentSubmission = {
      id: submissions.length > 0 ? Math.max(...submissions.map(s => s.id)) + 1 : 1,
      nome: parentNome.trim(),
      idade: parentIdade ? parseInt(parentIdade, 10) : '',
      serie: parentSerie.trim(),
      turno: parentTurno,
      turma: parentTurma.trim(),
      data_nascimento: parentDataNascimento,
      foto1: parentFotos[0],
      foto2: parentFotos[1],
      foto3: parentFotos[2],
      foto4: parentFotos[3],
      responsavel: parentResponsavel.trim(),
      telefone: parentTelefone.trim(),
      autorizacao_publicacao: parentAutorizacao,
      observacao: parentObservacao.trim(),
      status: 'pendente',
      created_at: new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }),
    };

    setSubmissions([...submissions, newSub]);
    setParentFormSubmitted(true);
    triggerToast('Solicitação enviada com sucesso ao setor pedagógico!', 'success');
  };

  // Reset Parent Form after success
  const resetParentFormSuccess = () => {
    setParentNome('');
    setParentIdade('');
    setParentSerie('');
    setParentTurno('');
    setParentTurma('');
    setParentDataNascimento('');
    setParentResponsavel('');
    setParentTelefone('');
    setParentAutorizacao(true);
    setParentObservacao('');
    setParentFotos([null, null, null, null]);
    setParentFormSubmitted(false);
  };

  // Date Check calculations for header and list metrics
  const todayCount = useMemo(() => {
    return birthdays.filter(b => isBirthdayToday(b.data_nascimento)).length;
  }, [birthdays]);

  const weekCount = useMemo(() => {
    return birthdays.filter(b => isBirthdayThisWeek(b.data_nascimento)).length;
  }, [birthdays]);

  const pendingCount = useMemo(() => {
    return submissions.filter(s => s.status === 'pendente').length;
  }, [submissions]);

  // Filtering birthdays list for pagination and table views
  const filteredBirthdays = useMemo(() => {
    return birthdays.filter(b => {
      // 1. Search Query text check
      const query = searchQuery.toLowerCase().trim();
      if (query) {
        const matchesName = b.nome.toLowerCase().includes(query);
        const matchesSerie = b.serie.toLowerCase().includes(query);
        const matchesTurma = b.turma.toLowerCase().includes(query);
        if (!matchesName && !matchesSerie && !matchesTurma) {
          return false;
        }
      }

      // 2. Month Selector Check
      if (selectedMonth !== '') {
        const parts = b.data_nascimento.split('-');
        if (parts.length === 3) {
          const birthMonth = parseInt(parts[1], 10);
          if (birthMonth !== selectedMonth) return false;
        }
      }

      // 3. Period quick buttons check
      if (periodFilter === 'today') {
        if (!isBirthdayToday(b.data_nascimento)) return false;
      } else if (periodFilter === 'week') {
        if (!isBirthdayThisWeek(b.data_nascimento)) return false;
      }

      return true;
    }).sort((a,b) => {
      // Sort primarily by birth date month and day (chronologically throughout the year!)
      const partsA = a.data_nascimento.split('-');
      const partsB = b.data_nascimento.split('-');
      const monthA = parseInt(partsA[1], 10) || 0;
      const dayA = parseInt(partsA[2], 10) || 0;
      const monthB = parseInt(partsB[1], 10) || 0;
      const dayB = parseInt(partsB[2], 10) || 0;
      
      if (monthA !== monthB) return monthA - monthB;
      return dayA - dayB;
    });
  }, [birthdays, searchQuery, selectedMonth, periodFilter]);

  // Paginated selection of birthdays
  const paginatedBirthdays = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredBirthdays.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredBirthdays, currentPage]);

  const totalPages = Math.max(1, Math.ceil(filteredBirthdays.length / itemsPerPage));

  // Ensure current page doesn't exceed total page bounds
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  // Export CSV Action from State
  const handleCSVExport = () => {
    downloadCSV(birthdays, 'aniversariantes_est_2026.csv');
    triggerToast('Base de dados exportada para arquivo CSV!', 'success');
  };

  return (
    <div id="school-birthday-app-root" className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-500 selection:text-white transition-all duration-300">
      
      {/* Dynamic Toast Element */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3.5 rounded-full shadow-[0_12px_40px_rgba(0,0,0,0.15)] text-sm font-semibold transition-all ${
              toast.type === 'success' 
                ? 'bg-emerald-600 text-white' 
                : toast.type === 'error' 
                ? 'bg-rose-600 text-white' 
                : 'bg-indigo-900 text-slate-100'
            }`}
          >
            {toast.type === 'success' ? <CheckCircle className="w-5 h-5 text-emerald-200 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
            <span>{toast.message}</span>
            <button onClick={() => setToast(null)} className="ml-2 hover:opacity-80 transition-all">
              <X className="w-4 h-4 cursor-pointer" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container Header */}
      {!isAdmin && activeTab !== 'enviar_pais' ? (
        
        /* Premium Admin Login Portal card when trying to access admin and not authenticated */
        <div className="flex flex-col items-center justify-center min-h-screen px-4 py-12 relative overflow-hidden bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-950">
          
          {/* Subtle background animated abstract decorative blur circles */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-700/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md bg-white/95 backdrop-blur-md px-8 py-10 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.35)] relative border border-white/20"
          >
            <div className="flex flex-col items-center mb-8">
              <div id="login-brand-logo" className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-700 text-white rounded-2xl flex items-center justify-center font-bold text-3xl shadow-lg shadow-indigo-500/30 mb-4 ring-4 ring-indigo-505/10">
                🎂
              </div>
              <h2 className="text-xl font-bold text-slate-900">Admin Niver EST</h2>
              <p className="text-slate-500 text-sm mt-1 text-center">Painel de Aniversários da Escola Santa Teresinha</p>
            </div>

            {loginError && (
              <div className="mb-5 bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl flex items-start gap-2.5 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-500" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-widest mb-1.5 align-middle">E-mail Administrativo</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="email" 
                    required 
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="exemplo@escola.com"
                    className="w-full pl-11 pr-4 py-3 bg-slate-100 border border-slate-200 text-slate-950 font-normal rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-widest mb-1.5">Senha de Acesso</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="password" 
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Digite admin ou deixe em branco"
                    className="w-full pl-11 pr-4 py-3 bg-slate-100 border border-slate-200 text-slate-950 font-normal rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl shadow-lg shadow-indigo-600/20 active:translate-y-px transition-all mt-6"
              >
                Entrar no Painel
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-150 flex flex-col items-center">
              <span className="text-xs text-slate-400">Quer enviar uma foto como Pai ou Mãe?</span>
              <button 
                onClick={() => setActiveTab('enviar_pais')}
                className="mt-3 inline-flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-800 font-bold transition-all"
              >
                Ir para a Página dos Pais
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>

      ) : (

        /* Replaced beautiful premium layout design when logged in OR looking at Parent Portal view */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 transition-all duration-300">
          
          {/* Main Top Header Branding bar */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-2xl shadow-lg ring-4 ring-indigo-500/10 shrink-0">
                🎓
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Niver EST</h1>
                  <span className="bg-amber-100 border border-amber-200 text-amber-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Premium
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500">Escola Santa Teresinha • Gestor de Aniversariantes</p>
              </div>
            </div>

            {/* Premium Header Tab Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button 
                onClick={() => {
                  if (isAdmin) {
                    setActiveTab('aniversariantes');
                  } else {
                    triggerToast('Faça login primeiro para gerenciar a base escolar.', 'info');
                  }
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'aniversariantes' 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' 
                    : 'bg-white text-slate-600 hover:text-slate-800 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                🎂 Aniversariantes
              </button>

              <button 
                onClick={() => {
                  if (isAdmin) {
                    setActiveTab('solicitacoes');
                  } else {
                    triggerToast('Faça login primeiro para ver as solicitações.', 'info');
                  }
                }}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'solicitacoes' 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' 
                    : 'bg-white text-slate-600 hover:text-slate-800 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                📬 Envios dos Pais
                {pendingCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-extrabold w-4 sm:w-5 h-4 sm:h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                    {pendingCount}
                  </span>
                )}
              </button>

              <button 
                onClick={() => setActiveTab('enviar_pais')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'enviar_pais' 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' 
                    : 'bg-white text-slate-600 hover:text-slate-800 hover:bg-slate-100 border border-slate-200 hover:border-slate-300'
                }`}
              >
                👪 Envio de Fotos (Pais)
              </button>

              {isAdmin ? (
                <button 
                  onClick={handleLogout}
                  className="bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-500 p-2 rounded-xl border border-slate-200 hover:border-rose-200 transition-all"
                  title="Sair do Painel"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              ) : (
                <button 
                  onClick={() => {
                    // Navigate to admin flow layout
                    setActiveTab('aniversariantes');
                  }}
                  className="bg-indigo-50 border border-indigo-100 text-indigo-700 hover:bg-indigo-100 px-4 py-2 rounded-xl text-xs font-bold transition-all"
                >
                  Acessar Painel
                </button>
              )}
            </div>
          </header>

          {/* Quick Stats Banner (Only visible under Admin tabs to add immersive premium experience) */}
          {activeTab !== 'enviar_pais' && (
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-4.5 rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <Cake className="w-5 h-5 font-bold" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-semibold block uppercase tracking-wider">Total Ativos</span>
                  <strong className="text-xl sm:text-2xl font-extrabold text-slate-900">{birthdays.length}</strong>
                </div>
              </div>

              <div className="bg-white p-4.5 rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-semibold block uppercase tracking-wider">Hoje</span>
                  <strong className="text-xl sm:text-2xl font-extrabold text-slate-900">{todayCount}</strong>
                </div>
              </div>

              <div className="bg-white p-4.5 rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-semibold block uppercase tracking-wider">Na Semana</span>
                  <strong className="text-xl sm:text-2xl font-extrabold text-slate-900">{weekCount}</strong>
                </div>
              </div>

              <div className="bg-white p-4.5 rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-semibold block uppercase tracking-wider">Pendente Pais</span>
                  <strong className="text-xl sm:text-2xl font-extrabold text-slate-900">{pendingCount}</strong>
                </div>
              </div>
            </section>
          )}

          {/* Pending submissions fast banner if you are not currently in submissions panel */}
          {activeTab === 'aniversariantes' && pendingCount > 0 && (
            <div className="mb-6 bg-amber-500/10 border border-amber-300 text-amber-900 px-5 py-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[0_4px_20px_rgba(245,158,11,0.05)] text-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold">
                  🔔
                </div>
                <div>
                  <strong>Novos Envios Pendentes:</strong> Há {pendingCount} fotos enviadas por pais aguardando revisão.
                </div>
              </div>
              <button 
                onClick={() => setActiveTab('solicitacoes')}
                className="bg-amber-600 hover:bg-amber-700 hover:text-white text-white font-bold px-4 py-2 rounded-xl text-xs whitespace-nowrap self-start sm:self-center transition-all"
              >
                Revisar Solicitações
              </button>
            </div>
          )}


          {/* VIEW: ANIVERSARIANTES ACTIVE DATABASE (SIDE-BY-SIDE PANELS) */}
          {activeTab === 'aniversariantes' && (
            <div id="admin-main-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Form Panel (Add/Edit) */}
              <section className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-[0_8px_40px_rgba(0,0,0,0.02)]">
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                  <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                    {editingId ? <Edit className="w-5 h-5 text-indigo-600" /> : <Plus className="w-5 h-5 text-indigo-600" />}
                    {editingId ? 'Editar Aniversariante' : 'Novo Aniversariante'}
                  </h2>
                  {editingId && (
                    <button 
                      onClick={resetForm}
                      className="text-xs text-rose-500 hover:text-rose-700 font-bold hover:underline"
                    >
                      Cancelar Edição
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveStudent} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Nome Completo do Aluno *</label>
                    <input 
                      type="text" 
                      required 
                      value={formNome}
                      onChange={(e) => setFormNome(e.target.value)}
                      placeholder="Ex: João da Silva Santos"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-normal"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Série</label>
                      <input 
                        type="text" 
                        value={formSerie}
                        onChange={(e) => setFormSerie(e.target.value)}
                        placeholder="Ex: 3º Ano"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-normal"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Turno</label>
                      <select 
                        value={formTurno}
                        onChange={(e) => setFormTurno(e.target.value as 'Manhã' | 'Tarde' | '')}
                        className="w-full px-3 py-3 bg-slate-50 border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                      >
                        <option value="">Selecione...</option>
                        <option value="Manhã">Manhã</option>
                        <option value="Tarde">Tarde</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Turma</label>
                      <input 
                        type="text" 
                        value={formTurma}
                        onChange={(e) => setFormTurma(e.target.value)}
                        placeholder="Ex: B"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-normal"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Idade</label>
                      <input 
                        type="number" 
                        min="0"
                        max="25"
                        value={formIdade}
                        onChange={(e) => setFormIdade(e.target.value)}
                        placeholder="Ex: 8"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-normal"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Nascimento *</label>
                      <input 
                        type="date" 
                        required 
                        value={formDataNascimento}
                        onChange={(e) => setFormDataNascimento(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-normal"
                      />
                    </div>
                  </div>

                  {/* 4 Multi-photo Slots Design */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Fotos do Aluno (Até 4 fotos)</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {formFotos.map((foto, index) => (
                        <div key={index} className="relative aspect-square rounded-2xl border-2 border-dashed border-slate-200/80 hover:border-indigo-400 bg-slate-50 flex flex-col items-center justify-center p-2 text-center transition-all overflow-hidden group">
                          {foto ? (
                            <>
                              <img src={foto} alt={`Foto ${index+1}`} className="w-full h-full object-cover rounded-xl" />
                              <button 
                                type="button"
                                onClick={() => handleRemovePhoto(index)}
                                className="absolute top-1.5 right-1.5 bg-rose-600 text-white rounded-full p-1 shadow-md hover:bg-rose-700 scale-90 opacity-0 group-hover:opacity-100 transition-all duration-200"
                                title="Remover"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                              <div className="absolute bottom-1 bg-black/65 px-2 py-0.5 rounded text-[9px] font-bold text-white uppercase select-none">
                                Foto {index + 1}
                              </div>
                            </>
                          ) : (
                            <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer p-1">
                              <Upload className="w-5 h-5 text-slate-400 mb-1.5 group-hover:text-indigo-600 transition-colors" />
                              <span className="text-[10px] text-slate-500 font-bold group-hover:text-indigo-600 transition-all">Foto {index + 1}</span>
                              <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={(e) => handlePhotoUpload(e, index)}
                              />
                            </label>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex gap-3">
                    <button 
                      type="submit" 
                      className="flex-1 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl shadow-md shadow-indigo-600/10 active:scale-98 transition-all"
                    >
                      {editingId ? 'Salvar Alterações' : 'Adicionar Aniversariante'}
                    </button>
                    <button 
                      type="button" 
                      onClick={resetForm}
                      className="py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-sm rounded-xl transition-all"
                    >
                      Limpar
                    </button>
                  </div>
                </form>
              </section>

              {/* Right Column: Database Listing Panel */}
              <section className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-[0_8px_40px_rgba(0,0,0,0.02)]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-100">
                  <div>
                    <h2 className="text-lg font-black text-slate-900 tracking-tight">Lista de Aniversariantes</h2>
                    <p className="text-xs text-slate-400 font-medium mt-1">Exibindo {filteredBirthdays.length} de {birthdays.length} cadastros</p>
                  </div>
                  <button 
                    onClick={handleCSVExport}
                    className="self-start sm:self-center flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 transition-all"
                  >
                    <FileText className="w-4 h-4 text-slate-500" />
                    Exportar CSV
                  </button>
                </div>

                {/* Listing Filters row */}
                <div className="space-y-4 mb-6">
                  {/* Filter tabs: Hoje, Semana, Todos */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button 
                      onClick={() => setPeriodFilter(periodFilter === 'today' ? '' : 'today')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                        periodFilter === 'today'
                          ? 'bg-amber-600 text-white shadow-md shadow-amber-600/10'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-250 hover:text-slate-800'
                      }`}
                    >
                      🎉 Aniversariantes de Hoje ({todayCount})
                    </button>
                    <button 
                      onClick={() => setPeriodFilter(periodFilter === 'week' ? '' : 'week')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                        periodFilter === 'week'
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-250 hover:text-slate-800'
                      }`}
                    >
                      📅 Na Próxima Semana ({weekCount})
                    </button>
                    {(periodFilter !== '' || selectedMonth !== '' || searchQuery !== '') && (
                      <button 
                        onClick={() => {
                          setPeriodFilter('');
                          setSelectedMonth('');
                          setSearchQuery('');
                        }}
                        className="text-xs font-bold text-slate-500 hover:text-rose-600 flex items-center gap-1 transition-colors ml-auto py-2"
                      >
                        <X className="w-3.5 h-3.5" /> Limpar filtros
                      </button>
                    )}
                  </div>

                  {/* Search and Month Inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                    <div className="relative md:col-span-8">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4.5 h-4.5" />
                      <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Pesquisar por nome, série ou turma..."
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-900 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500/20 focus:border-indigo-500 text-xs font-normal"
                      />
                    </div>
                    <div className="md:col-span-4">
                      <select 
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value !== '' ? parseInt(e.target.value, 10) : '')}
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500/20 focus:border-indigo-500 text-xs font-semibold"
                      >
                        <option value="">Todos os meses</option>
                        {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                          <option key={m} value={m}>{monthName(m)}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Actual Rows Table list */}
                <div className="space-y-3 min-h-[300px]">
                  {paginatedBirthdays.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-400 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                      <Cake className="w-10 h-10 text-slate-300 stroke-[1.5] mb-2" />
                      <span className="text-sm font-semibold">Nenhum aniversariante encontrado</span>
                      <p className="text-xs text-slate-400 mt-1">Experimente remover alguns filtros ou buscar outro termo.</p>
                    </div>
                  ) : (
                    paginatedBirthdays.map((student) => {
                      // Collect photos that are not null to display horizontal thumbnails gallery
                      const availablePhotos = [student.foto1, student.foto2, student.foto3, student.foto4].filter(Boolean) as string[];
                      const isToday = isBirthdayToday(student.data_nascimento);
                      const isWeek = isBirthdayThisWeek(student.data_nascimento);

                      return (
                        <article 
                          key={student.id} 
                          className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                            isToday 
                              ? 'bg-amber-500/5 hover:bg-amber-500/8 border-amber-200/80 shadow-[0_4px_25px_rgba(245,158,11,0.04)] ring-2 ring-amber-500/5' 
                              : isWeek 
                              ? 'bg-indigo-500/5 hover:bg-indigo-500/8 border-indigo-150'
                              : 'bg-white hover:bg-slate-50/80 border-slate-150'
                          }`}
                        >
                          {/* Photo Avatar block with modal capability */}
                          {availablePhotos.length > 0 ? (
                            <div className="flex items-center gap-1 shrink-0">
                              {availablePhotos.slice(0, 2).map((photoUrl, photoIdx) => (
                                <button 
                                  key={photoIdx}
                                  type="button"
                                  onClick={() => setLightbox({ isOpen: true, imgUrl: photoUrl, title: `${student.nome} (${photoIdx + 1})` })}
                                  className="w-11 h-11 rounded-xl overflow-hidden border border-slate-200 shadow-sm shrink-0 hover:scale-105 active:scale-95 transition-all relative group cursor-zoom-in"
                                  title="Clique para ampliar"
                                >
                                  <img src={photoUrl} alt="Foto" className="w-full h-full object-cover" />
                                  {availablePhotos.length > 2 && photoIdx === 1 && (
                                    <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center text-[10px] text-white font-extrabold font-mono text-center select-none">
                                      +{availablePhotos.length - 2}
                                    </div>
                                  )}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-slate-100 to-slate-200 text-slate-500 flex items-center justify-center text-xs font-bold leading-none shrink-0 border border-slate-200 select-none">
                              {initials(student.nome)}
                            </div>
                          )}

                          {/* Info Column */}
                          <div className="grow min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug truncate">
                                {student.nome}
                              </h3>
                              {isToday && (
                                <span className="shrink-0 bg-amber-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider select-none">
                                  Hoje 🎉
                                </span>
                              )}
                            </div>
                            
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400 font-semibold">
                              <span className="text-indigo-600 font-extrabold">🎂 {formatDateBrText(student.data_nascimento)}</span>
                              {student.idade && <span className="text-slate-500">• {student.idade} anos</span>}
                              <span className="text-slate-500">• {student.serie || 'Falta Série'}{student.turma && ` ${student.turma}`}</span>
                              {student.turno && (
                                <span className="text-slate-500">• {student.turno}</span>
                              )}
                            </div>
                          </div>

                          {/* Row Action buttons */}
                          <div className="flex items-center gap-1 shrink-0 ml-auto pl-2">
                            <button 
                              onClick={() => handleEditClick(student.id)}
                              className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                              title="Editar registro"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteStudent(student.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                              title="Excluir"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </article>
                      );
                    })
                  )}
                </div>

                {/* Pagination Navigator footer styling template */}
                {totalPages > 1 && (
                  <nav className="flex items-center justify-between pt-6 mt-6 border-t border-slate-100 text-xs">
                    <button 
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-600 font-bold rounded-xl transition-all flex items-center gap-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Anterior
                    </button>

                    <div className="flex items-center gap-1.5">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                        <button 
                          key={p}
                          onClick={() => setCurrentPage(p)}
                          className={`w-7.5 h-7.5 font-bold rounded-full transition-all ${
                            currentPage === p 
                              ? 'bg-indigo-600 text-white shadow-sm' 
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>

                    <button 
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-600 font-bold rounded-xl transition-all flex items-center gap-1"
                    >
                      Próxima <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </nav>
                )}
              </section>
            </div>
          )}


          {/* VIEW: SUBMISSIONS QUEUE / REVIEWS FOR ADMIN */}
          {activeTab === 'solicitacoes' && (
            <div id="submissions-full-section" className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-[0_8px_40px_rgba(0,0,0,0.02)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-100">
                <div>
                  <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                    📬 Solicitações Enviadas pelos Pais
                  </h2>
                  <p className="text-xs text-slate-400 font-medium mt-1">Revise e publique ou descarte sugestões enviadas através da página de captação pública</p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span>Filtrar Fila:</span>
                  <span className="bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full uppercase tracking-wider text-[9px] font-extrabold">{pendingCount} Pendentes</span>
                </div>
              </div>

              {submissions.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-slate-400">
                  <FileText className="w-12 h-12 text-slate-300 mb-2" />
                  <span className="text-sm font-semibold">Fila de solicitações vazia</span>
                  <p className="text-xs text-slate-400 mt-1">Os pais ainda não enviaram nenhum formulário.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {submissions.slice().reverse().map((sub) => {
                    const photos = [sub.foto1, sub.foto2, sub.foto3, sub.foto4].filter(Boolean) as string[];

                    return (
                      <article 
                        key={sub.id} 
                        className={`p-6 rounded-3xl border-2 transition-all flex flex-col xl:flex-row gap-6 justify-between ${
                          sub.status === 'pendente' 
                            ? 'border-amber-200 bg-amber-50/20' 
                            : sub.status === 'aprovado' 
                            ? 'border-slate-100 bg-slate-50/50' 
                            : 'border-rose-100 bg-rose-50/10'
                        }`}
                      >
                        {/* Main info block */}
                        <div className="space-y-4 max-w-2xl">
                          {/* Header row details */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest ${
                              sub.status === 'pendente' 
                                ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                                : sub.status === 'aprovado' 
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                                : 'bg-rose-100 text-rose-800 border border-rose-200'
                            }`}>
                              {sub.status === 'pendente' ? 'Pendente de Aprovação' : sub.status === 'aprovado' ? 'Aprovado Escola' : 'Envio Reprovado'}
                            </span>
                            <span className="text-xs text-slate-400 font-semibold">• Enviado em {sub.created_at}</span>
                          </div>

                          <div>
                            <h3 className="text-lg font-black text-slate-900 leading-tight">{sub.nome}</h3>
                            <p className="text-xs sm:text-sm text-indigo-600 font-bold mt-1">
                              🎂 Aniversário: {formatDateBrText(sub.data_nascimento)} 
                              {sub.idade && <span className="text-slate-500 font-medium"> • {sub.idade} anos</span>}
                            </p>
                            <p className="text-xs sm:text-sm text-slate-550 font-bold mt-1 uppercase tracking-wider">
                              Série: {sub.serie || 'Indefinido'} • Turno: {sub.turno || 'Indefinido'} • Turma: {sub.turma || 'Indefinido'}
                            </p>
                          </div>

                          {/* Contact Parent Details Sub-Card */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white p-3 rounded-2xl border border-slate-150 shadow-sm text-xs">
                            <div>
                              <span className="text-[10px] uppercase font-bold text-slate-450 block mb-0.5">Responsável Legal</span>
                              <strong className="text-slate-800">{sub.responsavel}</strong>
                            </div>
                            <div>
                              <span className="text-[10px] uppercase font-bold text-slate-450 block mb-0.5">Telefone de Contato</span>
                              <a 
                                href={`https://wa.me/55${sub.telefone.replace(/\D/g, '')}`} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="text-indigo-600 font-bold flex items-center gap-1 hover:underline cursor-pointer"
                              >
                                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                {sub.telefone}
                              </a>
                            </div>
                          </div>

                          {/* Media release Consent and notes */}
                          <div className="space-y-2">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                              <span className={`w-2 h-2 rounded-full ${sub.autorizacao_publicacao ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                              <span>
                                {sub.autorizacao_publicacao 
                                  // Simplified terms translated matching parents logic
                                  ? 'Autorizo a publicação das fotos nas redes sociais e canais da escola.' 
                                  : 'NÃO autorizo a publicação de imagens em redes sociais.'}
                              </span>
                            </div>
                            {sub.observacao && (
                              <div className="p-3 bg-slate-50 text-slate-650 text-xs rounded-xl border border-slate-200">
                                <strong className="text-slate-800 block mb-0.5 font-bold">Observação dos Pais:</strong>
                                "{sub.observacao}"
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Photos Side columns */}
                        <div className="flex flex-col gap-4 justify-between shrink-0 min-w-[200px]">
                          {photos.length > 0 ? (
                            <div>
                              <span className="text-[10px] uppercase font-extrabold text-slate-450 block mb-2 tracking-wider">Fotos Enviadas ({photos.length})</span>
                              <div className="grid grid-cols-2 gap-2">
                                {photos.map((photoUrl, idx) => (
                                  <button 
                                    key={idx}
                                    type="button"
                                    onClick={() => setLightbox({ isOpen: true, imgUrl: photoUrl, title: `${sub.nome} - Fila (${idx+1})` })}
                                    className="aspect-square w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:scale-104 transition-all relative group cursor-zoom-in shrink-0"
                                    title="Ampliar Foto"
                                  >
                                    <img src={photoUrl} alt="Visualização" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-[10px] font-bold transition-all">
                                      Ampliar
                                    </div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <div className="text-xs text-slate-400 italic bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-center">
                              Nenhuma foto anexada.
                            </div>
                          )}

                          {/* Submissions Action Buttons block */}
                          <div className="flex flex-col gap-2 pt-2 xl:pt-0">
                            {sub.status === 'pendente' && (
                              <div className="grid grid-cols-2 gap-2">
                                <button 
                                  onClick={() => handleApproveSubmission(sub.id)}
                                  className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
                                >
                                  <UserCheck className="w-4 h-4" /> Aprovar E Publicar
                                </button>
                                <button 
                                  onClick={() => handleRejectSubmission(sub.id)}
                                  className="py-2.5 px-3 bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-700 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5"
                                >
                                  <UserX className="w-4 h-4" /> Reprovar
                                </button>
                              </div>
                            )}
                            <button 
                              onClick={() => handleDeleteSubmission(sub.id)}
                              className="w-full py-2 bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Excluir Registro Definitivo
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}


          {/* VIEW: DEMO PARENTS SUBMISSION PORTAL ("PÁGINA DOS PAIS") */}
          {activeTab === 'enviar_pais' && (
            <div id="parent-portal-section" className="max-w-3xl mx-auto">
              {parentFormSubmitted ? (
                /* Success Parent Intake Card with micro animations */
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white px-8 py-12 rounded-3xl border border-slate-200 shadow-[0_15px_50px_rgba(0,0,0,0.05)] text-center space-y-6"
                >
                  <div className="w-20 h-20 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full flex items-center justify-center text-4xl mx-auto shadow-md animate-bounce">
                    🎉
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-black text-slate-900 leading-tight">Envio Realizado com Sucesso!</h2>
                    <p className="text-sm text-slate-500 max-w-md mx-auto">
                      Agradecemos o envio das informações de <strong>{parentNome}</strong>. As fotos passarão por aprovação pedagógica e logo farão parte dos painéis de comemoração da Escola Santa Teresinha.
                    </p>
                  </div>

                  <div className="bg-slate-50 px-5 py-4 rounded-2xl max-w-sm mx-auto border border-slate-200/80 text-xs text-slate-500 text-left space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 col-span-1 h-2 rounded-full bg-amber-500" />
                      <span><strong>Status da Fila:</strong> Pendente de aprovação</span>
                    </div>
                    <p>Você pode acessar a aba <strong>"Envios dos Pais"</strong> no painel administrativo para visualizar ou aprovar este registro imediatamente!</p>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button 
                      onClick={resetParentFormSuccess}
                      className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl transition-all"
                    >
                      Enviar outro Aniversariante
                    </button>
                    <button 
                      onClick={() => setActiveTab('solicitacoes')}
                      className="w-full sm:w-auto px-6 py-3 bg-slate-100 text-slate-600 hover:text-slate-800 font-semibold text-sm rounded-xl transition-all"
                    >
                      Ver Envios na Administracão
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Premium Parent Intake intake page */
                <div className="bg-white rounded-3xl border border-slate-200 shadow-[0_8px_40px_rgba(0,0,0,0.02)] overflow-hidden">
                  
                  {/* Visual Intake Banner */}
                  <div className="bg-gradient-to-r from-indigo-600 to-indigo-805 px-8 py-10 text-white relative">
                    <div className="absolute top-0 right-0 w-44 h-44 bg-white/5 rounded-full -translate-y-12 translate-x-12 blur-xl pointer-events-none" />
                    <h2 className="text-2xl font-extrabold tracking-tight">🎂 Enviar Fotos de Aniversário</h2>
                    <p className="text-indigo-100 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
                      Srs. Pais ou Responsáveis, utilizem este canal seguro para enviar as melhores recordações do seu pequeno para nossa homenagem escolar semanal.
                    </p>
                  </div>

                  <form onSubmit={handleParentSubmit} className="p-6 sm:p-8 space-y-6">
                    <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-150 space-y-3.5">
                      <h3 className="text-xs font-black text-indigo-750 uppercase tracking-widest block">1. Dados do Aluno</h3>
                      
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Nome Completo *</label>
                        <input 
                          type="text" 
                          required 
                          value={parentNome}
                          onChange={(e) => setParentNome(e.target.value)}
                          placeholder="Ex: Clara Cavalcante Neves"
                          className="w-full px-4 py-2.5 bg-white border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-normal"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Série</label>
                          <input 
                            type="text" 
                            value={parentSerie}
                            onChange={(e) => setParentSerie(e.target.value)}
                            placeholder="Ex: 3º Ano"
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-normal"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Turno</label>
                          <select 
                            value={parentTurno}
                            onChange={(e) => setParentTurno(e.target.value as 'Manhã' | 'Tarde' | '')}
                            className="w-full px-3 py-2.5 bg-white border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm"
                          >
                            <option value="">Selecione...</option>
                            <option value="Manhã">Manhã</option>
                            <option value="Tarde">Tarde</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Turma</label>
                          <input 
                            type="text" 
                            value={parentTurma}
                            onChange={(e) => setParentTurma(e.target.value)}
                            placeholder="Ex: A"
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-normal"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Idade Esperada</label>
                          <input 
                            type="number" 
                            min="0"
                            max="25"
                            value={parentIdade}
                            onChange={(e) => setParentIdade(e.target.value)}
                            placeholder="Ex: 9"
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-normal"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Data de Nascimento *</label>
                          <input 
                            type="date" 
                            required 
                            value={parentDataNascimento}
                            onChange={(e) => setParentDataNascimento(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-normal"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-150 space-y-3.5">
                      <h3 className="text-xs font-black text-indigo-750 uppercase tracking-widest block">2. Dados do Responsável</h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Nome do Pai ou Mãe *</label>
                          <input 
                            type="text" 
                            required 
                            value={parentResponsavel}
                            onChange={(e) => setParentResponsavel(e.target.value)}
                            placeholder="Ex: Patrícia de Sousa Neves"
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-normal"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Telefone paraContato (WhatsApp) *</label>
                          <input 
                            type="text" 
                            required 
                            value={parentTelefone}
                            onChange={(e) => setParentTelefone(e.target.value)}
                            placeholder="Ex: (85) 99123-4567"
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-normal"
                          />
                        </div>
                      </div>

                      <div className="pt-2">
                        <label className="flex items-start gap-2.5 cursor-pointer text-xs font-semibold text-slate-600">
                          <input 
                            type="checkbox" 
                            checked={parentAutorizacao}
                            onChange={(e) => setParentAutorizacao(e.target.checked)}
                            className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                          />
                          <span>Autorizo a Escola Santa Teresinha (EST) a publicar essas mídias nos jornais murais, jornais digitais e redes sociais oficiais para homenagens pedagógicas. *</span>
                        </label>
                      </div>

                      <div className="pt-1">
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1.55">Mensagem Especial ou Observações de Preferência</label>
                        <textarea 
                          rows={2}
                          value={parentObservacao}
                          onChange={(e) => setParentObservacao(e.target.value)}
                          placeholder="Se houver alguma observação, escreva aqui (Ex: Preferência de foto principal)..."
                          className="w-full px-4 py-2.5 bg-white border border-slate-200 text-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-normal"
                        />
                      </div>
                    </div>

                    {/* Drag drop images slots for parents */}
                    <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-150 space-y-3.5">
                      <h3 className="text-xs font-black text-indigo-750 uppercase tracking-widest block">3. Fotos para Homenagem (De 1 a 4 fotos)</h3>
                      <p className="text-[11px] text-slate-400 font-semibold mb-2">Importe fotos com boa qualidade fotográfica e enquadramento centralizado.</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {parentFotos.map((foto, index) => (
                          <div key={index} className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 bg-white flex flex-col items-center justify-center p-2 text-center transition-all overflow-hidden group hover:border-indigo-500 relative">
                            {foto ? (
                              <>
                                <img src={foto} alt={`Preview ${index+1}`} className="w-full h-full object-cover rounded-xl" />
                                <button 
                                  type="button"
                                  onClick={() => handleRemovePhoto(index, true)}
                                  className="absolute top-1.5 right-1.5 bg-rose-600 text-white rounded-full p-1 shadow-md hover:bg-rose-700 scale-90 opacity-0 group-hover:opacity-100 transition-all duration-200"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                                <div className="absolute bottom-1 bg-black/65 px-2 py-0.5 rounded text-[9px] font-bold text-white uppercase select-none">
                                  Foto {index + 1}
                                </div>
                              </>
                            ) : (
                              <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer p-1">
                                <Upload className="w-5 h-5 text-slate-450 mb-1.5 group-hover:text-indigo-600 transition-colors" />
                                <span className="text-[10px] text-slate-550 font-bold group-hover:text-indigo-600 transition-all">Foto {index + 1}</span>
                                <input 
                                  type="file" 
                                  accept="image/*" 
                                  className="hidden" 
                                  onChange={(e) => handlePhotoUpload(e, index, true)}
                                />
                              </label>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 flex items-center justify-end">
                      <button 
                        type="submit" 
                        className="py-3.5 px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-600/10 active:translate-y-px transition-all flex items-center gap-2"
                      >
                        <Send className="w-4 h-4" /> Enviar Solicitação de Fotos
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

        </div>
      )}

      {/* Lightbox Photo Preview Drawer Modal */}
      <AnimatePresence>
        {lightbox && lightbox.isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4 backdrop-blur-md cursor-zoom-out"
            onClick={() => setLightbox(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-4 max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden relative shadow-2xl cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 bg-slate-900 text-white rounded-full p-2 hover:bg-rose-600 cursor-pointer shadow-md transition-all z-10"
                title="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="text-slate-900 font-extrabold text-base mb-3 leading-snug truncate pr-12">
                {lightbox.title || 'Foto Ampliada'}
              </div>

              <div className="grow overflow-hidden flex items-center justify-center bg-slate-50 rounded-2xl p-2 max-h-[70vh]">
                <img 
                  src={lightbox.imgUrl} 
                  alt={lightbox.title || 'Foto de estudante ampliada'} 
                  className="max-w-full max-h-[64vh] object-contain rounded-xl shadow-inner select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Aesthetic humbler footer with no telemetry or clutter */}
      <footer className="text-center py-12 text-xs text-slate-400 font-medium tracking-wide">
        <p>© 2026 Escola Santa Teresinha (EST) • Todos os direitos reservados</p>
      </footer>

    </div>
  );
}
