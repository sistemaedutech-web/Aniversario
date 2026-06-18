/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StudentBirthday, ParentSubmission } from './types';

// Beautiful children avatars from Unsplash (safe, public, free vectors / high-quality photos)
export const initialBirthdays: StudentBirthday[] = [
  {
    id: 1,
    nome: "Lucas Almeida Ramos",
    idade: 8,
    serie: "3º Ano",
    turno: "Tarde",
    turma: "A",
    data_nascimento: "2018-06-18", // Hoje! June 18
    foto1: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=300&q=80",
    foto2: null,
    foto3: null,
    foto4: null,
    autorizacao_publicacao: true,
    autorizado_em: "15/06/2026 14:32"
  },
  {
    id: 2,
    nome: "Mariana Silva Bezerra",
    idade: 9,
    serie: "4º Ano",
    turno: "Manhã",
    turma: "B",
    data_nascimento: "2017-06-19", // Amanhã! June 19
    foto1: "https://images.unsplash.com/photo-1544129476-7eff41247da6?auto=format&fit=crop&w=300&q=80",
    foto2: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=300&q=80",
    foto3: null,
    foto4: null,
    autorizacao_publicacao: true,
    autorizado_em: "12/06/2026 10:15"
  },
  {
    id: 3,
    nome: "Pedro de Souza Santos",
    idade: 7,
    serie: "2º Ano",
    turno: "Tarde",
    turma: "A",
    data_nascimento: "2019-06-15", // Esta semana! June 15
    foto1: "https://images.unsplash.com/photo-1484820540004-14229fe36ca4?auto=format&fit=crop&w=300&q=80",
    foto2: null,
    foto3: null,
    foto4: null,
    autorizacao_publicacao: true,
    autorizado_em: "14/06/2026 09:40"
  },
  {
    id: 4,
    nome: "Sofia Helena Oliveira",
    idade: 6,
    serie: "1º Ano",
    turno: "Manhã",
    turma: "C",
    data_nascimento: "2020-07-12", // Mês que vem
    foto1: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=300&q=80",
    foto2: null,
    foto3: null,
    foto4: null,
    autorizacao_publicacao: true,
    autorizado_em: "10/06/2026 17:01"
  },
  {
    id: 5,
    nome: "Enzo Ferreira Lima",
    idade: 10,
    serie: "5º Ano",
    turno: "Tarde",
    turma: "B",
    data_nascimento: "2016-08-05",
    foto1: "https://images.unsplash.com/photo-1502781252888-9143ba7f074e?auto=format&fit=crop&w=300&q=80",
    foto2: null,
    foto3: null,
    foto4: null,
    autorizacao_publicacao: true,
    autorizado_em: "11/06/2026 08:22"
  },
  {
    id: 6,
    nome: "Beatriz Costa Rodrigues",
    idade: 8,
    serie: "3º Ano",
    turno: "Manhã",
    turma: "A",
    data_nascimento: "2018-05-10",
    foto1: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    foto2: null,
    foto3: null,
    foto4: null,
    autorizacao_publicacao: true,
    autorizado_em: "05/05/2026 11:12"
  }
];

export const initialSubmissions: ParentSubmission[] = [
  {
    id: 1,
    nome: "Gustavo Mendes Rocha",
    idade: 8,
    serie: "3º Ano",
    turno: "Tarde",
    turma: "B",
    data_nascimento: "2018-06-20", // Esta semana! June 20
    foto1: "https://images.unsplash.com/photo-1471286174890-9c112ffca514?auto=format&fit=crop&w=300&q=80",
    foto2: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=300&q=80",
    foto3: null,
    foto4: null,
    responsavel: "Patrícia Mendes Rocha",
    telefone: "(85) 99123-4567",
    autorizacao_publicacao: true,
    autorizado_em: "17/06/2026 19:30",
    observacao: "Por favor utilizar a foto 1 como principal. Ele gosta de balões azuis!",
    status: "pendente",
    created_at: "17/06/2026 19:30"
  },
  {
    id: 2,
    nome: "Alice Cavalcante Gomes",
    idade: 7,
    serie: "2º Ano",
    turno: "Manhã",
    turma: "A",
    data_nascimento: "2019-06-18", // Hoje! June 18
    foto1: "https://images.unsplash.com/photo-1508808785741-97ba559b15b8?auto=format&fit=crop&w=300&q=80",
    foto2: null,
    foto3: null,
    foto4: null,
    responsavel: "Carlos Cavalcante Gomes",
    telefone: "(85) 98877-6655",
    autorizacao_publicacao: true,
    autorizado_em: "18/06/2026 06:10",
    observacao: "É aniversário hoje da Alice! Ela está muito ansiosa para ver sua foto na escola.",
    status: "pendente",
    created_at: "18/06/2026 06:10"
  },
  {
    id: 3,
    nome: "Matheus Borges Nogueira",
    idade: 11,
    serie: "5º Ano",
    turno: "Tarde",
    turma: "A",
    data_nascimento: "2015-05-25",
    foto1: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=300&q=80",
    foto2: null,
    foto3: null,
    foto4: null,
    responsavel: "Juliana Nogueira",
    telefone: "(85) 99654-3210",
    autorizacao_publicacao: true,
    autorizado_em: "20/05/2026 15:45",
    observacao: "Festa na sala de aula à tarde.",
    status: "aprovado",
    created_at: "20/05/2026 15:45",
    updated_at: "21/05/2026 08:30"
  },
  {
    id: 4,
    nome: "Clara Martins Neves",
    idade: 9,
    serie: "4º Ano",
    turno: "Tarde",
    turma: "C",
    data_nascimento: "2017-06-10",
    foto1: null,
    foto2: null,
    foto3: null,
    foto4: null,
    responsavel: "Sandro Neves",
    telefone: "(85) 98111-2222",
    autorizacao_publicacao: false,
    observacao: "Foto não pôde ser carregada pelo pai",
    status: "rejeitado",
    created_at: "08/06/2026 11:20",
    updated_at: "08/06/2026 11:45"
  }
];
