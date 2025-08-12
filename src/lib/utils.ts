export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

export function statusColors(status: string): { text: string; bg: string } {
  switch (status.toLowerCase()) {
    case 'submitted':
      return { text: '#076517', bg: '#e4f7eb' };
    case 'pending':
      return { text: '#a15c00', bg: '#fff7e0' };
    case 'review':
      return { text: '#004085', bg: '#e9f2fb' };
    case 'draft':
      return { text: '#374151', bg: '#f3f4f6' };
    default:
      return { text: '#374151', bg: '#f3f4f6' };
  }
}

export const classNames = (...classes: (string | undefined)[]): string =>
  classes.filter(Boolean).join(' ');