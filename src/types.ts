/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StudentBirthday {
  id: number;
  nome: string;
  idade: string | number;
  serie: string;
  turno: 'Manhã' | 'Tarde' | '';
  turma: string;
  data_nascimento: string; // YYYY-MM-DD
  foto1: string | null;
  foto2: string | null;
  foto3: string | null;
  foto4: string | null;
  autorizacao_publicacao?: boolean;
  autorizado_em?: string | null;
}

export interface ParentSubmission {
  id: number;
  nome: string;
  idade: string | number;
  serie: string;
  turno: 'Manhã' | 'Tarde' | '';
  turma: string;
  data_nascimento: string; // YYYY-MM-DD
  foto1: string | null;
  foto2: string | null;
  foto3: string | null;
  foto4: string | null;
  responsavel: string;
  telefone: string;
  autorizacao_publicacao: boolean;
  autorizado_em?: string | null;
  observacao: string;
  status: 'pendente' | 'aprovado' | 'rejeitado';
  created_at: string;
  updated_at?: string;
}
