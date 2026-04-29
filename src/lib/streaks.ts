export function calculateCurrentStreak(completions: string[], today?: string): number {
  if (!completions || completions.length === 0) return 0;
  
  const uniqueCompletions = Array.from(new Set(completions)).sort();
  
  const referenceDateStr = today || new Date().toISOString().split('T')[0];
  
  if (!uniqueCompletions.includes(referenceDateStr)) {
    return 0;
  }
  
  let streak = 0;
  
  const parseDate = (d: string) => {
    const [y, m, day] = d.split('-').map(Number);
    return new Date(y, m - 1, day);
  };
  
  const currentDate = parseDate(referenceDateStr);
  
  while (true) {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const day = String(currentDate.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;
    
    if (uniqueCompletions.includes(dateStr)) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }
  
  return streak;
}
