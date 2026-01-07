export interface Article {
  id: string;
  title: string;
  date: string;
}

export const articles: Article[] = [
  {
    id: 'when-data-starts-talking',
    title: 'When Data Starts Talking',
    date: '06.Jan.2026'
  },
  {
    id: 'blockchain-meets-data-intelligence',
    title: 'Where Blockchain Meets Data Intelligence',
    date: '05.Jan.2026'
  }
];

// Sort articles by date (newest first)
export const sortedArticles = [...articles].sort((a, b) => {
  const dateA = new Date(a.date);
  const dateB = new Date(b.date);
  return dateB.getTime() - dateA.getTime();
});
