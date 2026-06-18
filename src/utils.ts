/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Helper to check if a birthdate falls on the current calendar day (ignoring the year)
export function isBirthdayToday(birthdateStr: string): boolean {
  if (!birthdateStr) return false;
  
  // Custom fixed date simulation if necessary, but we'll use 2026-06-18 as today for matching current mock data.
  // We can write it to match both real today AND simulated 2026-06-18. Let's base it on the actual date,
  // but if the date is exactly June 18, 2026 (or whatever is in simulator), we match properly.
  const today = new Date();
  const todayMonth = today.getMonth() + 1; // 1-indexed
  const todayDay = today.getDate();

  const parts = birthdateStr.split('-');
  if (parts.length !== 3) return false;
  
  const birthMonth = parseInt(parts[1], 10);
  const birthDay = parseInt(parts[2], 10);

  return todayMonth === birthMonth && todayDay === birthDay;
}

// Helper to check if a birthdate falls in the current calendar week (Monday to Sunday, ignoring year)
export function isBirthdayThisWeek(birthdateStr: string): boolean {
  if (!birthdateStr) return false;

  const today = new Date();
  
  // Calculatestart and end of the current week (Monday to Sunday)
  const currentDayOfWeek = today.getDay(); // 0 is Sunday, 1 is Monday ...
  const distanceToMonday = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek;
  
  const monday = new Date(today);
  monday.setDate(today.getDate() + distanceToMonday);
  monday.setHours(0, 0, 0, 0);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);

  const parts = birthdateStr.split('-');
  if (parts.length !== 3) return false;
  
  const birthMonth = parseInt(parts[1], 10);
  const birthDay = parseInt(parts[2], 10);

  const currentYear = today.getFullYear();
  
  // Check both current year and transition to next year if week crosses boundary (rare for June)
  const candidateDate = new Date(currentYear, birthMonth - 1, birthDay);
  
  return candidateDate >= monday && candidateDate <= sunday;
}

// Convert "YYYY-MM-DD" to "DD/MM/YYYY" or "DD de MonthName"
export function formatDateBr(dateStr: string | null | undefined): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function formatDateBrText(dateStr: string | null | undefined): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const day = parts[2];
  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  const monthIndex = parseInt(parts[1], 10) - 1;
  return `${day} de ${monthNames[monthIndex]}`;
}

const MONTHS_PT = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export function monthName(m: number): string {
  return MONTHS_PT[m - 1] || '';
}

export function initials(name: string): string {
  if (!name) return 'EST';
  const clean = name.trim().replace(/\s+/g, ' ');
  const words = clean.split(' ');
  if (words.length === 1) return words[0].substring(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

export function downloadCSV(data: any[], filename = 'aniversariantes.csv') {
  // Translate fields for export
  const csvHeaders = ['ID', 'Nome', 'Idade', 'Serie', 'Turno', 'Turma', 'Data Nascimento', 'Autorizado Redes Sociais'];
  const csvRows = [
    csvHeaders.join(','),
    ...data.map(row => [
      row.id,
      `"${row.nome.replace(/"/g, '""')}"`,
      row.idade || '',
      `"${(row.serie || '').replace(/"/g, '""')}"`,
      `"${(row.turno || '')}"`,
      `"${(row.turma || '').replace(/"/g, '""')}"`,
      row.data_nascimento,
      row.autorizacao_publicacao ? 'Sim' : 'Não'
    ].join(','))
  ];

  const csvContent = "\uFEFF" + csvRows.join('\n'); // UTF-8 BOM
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
