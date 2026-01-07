export interface Favorite {
  id: string;
  name: string;
  description: string;
  url: string;
  category: 'Product' | 'People' | 'Site' | 'Font';
  nofollow?: boolean; // Optional: if false, nofollow won't be added
}

export const favorites: Favorite[] = [
  {
    id: 'tableau',
    name: 'Tableau',
    description: 'Data visualization platform I use daily',
    url: 'https://tableau.com',
    category: 'Product'
  },
  {
    id: 'python',
    name: 'Python',
    description: 'My go-to programming language for data analysis',
    url: 'https://python.org',
    category: 'Product'
  },
  {
    id: 'kaggle',
    name: 'Kaggle',
    description: 'Platform for learning and practicing data science',
    url: 'https://kaggle.com',
    category: 'Site'
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    description: 'Business intelligence and visualization tool',
    url: 'https://powerbi.microsoft.com',
    category: 'Product'
  },
  {
    id: 'github',
    name: 'GitHub',
    description: 'Where I share my data projects and code',
    url: 'https://github.com',
    category: 'Site'
  },
  {
    id: 'towards-data-science',
    name: 'Towards Data Science',
    description: 'Great resource for data science articles',
    url: 'https://towardsdatascience.com',
    category: 'Site'
  }
];
