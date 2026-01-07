import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get all MDX files
const contentDir = path.join(__dirname, '../content/writing');
const mdxFiles = fs.readdirSync(contentDir).filter(file =>
  file.endsWith('.mdx') && !file.startsWith('_')
);

// Function to parse frontmatter and content from MDX
const parseMDX = (filePath) => {
  const content = fs.readFileSync(filePath, 'utf-8');
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);

  if (!frontmatterMatch) return null;

  const frontmatter = {};
  const frontmatterLines = frontmatterMatch[1].split('\n');

  frontmatterLines.forEach(line => {
    const match = line.match(/^(\w+):\s*(.+)$/);
    if (match) {
      frontmatter[match[1]] = match[2].trim();
    }
  });

  return {
    metadata: frontmatter,
    content: frontmatterMatch[2].trim()
  };
};

// Generate llms-full.txt content
const generateLLMSTxt = () => {
  let txt = '# rohitboddupalli.com\n\n';
  txt += 'Aspiring Data Analyst passionate about turning data into insights.\n\n';
  txt += '> https://rohitboddupalli.com\n\n';
  txt += '---\n\n';

  txt += '## About\n\n';
  txt += "I'm Rohit Boddupalli, an Aspiring Data Analyst passionate about uncovering insights from data. ";
  txt += "I specialize in Python, SQL, Excel, and business intelligence platforms like Tableau and Power BI.\n\n";
  txt += 'I write about data analytics, data science, and blockchain technology. ';
  txt += 'When not analyzing data, I enjoy photography and traveling.\n\n';
  txt += '---\n\n';

  txt += '## Navigation\n\n';
  txt += '- Home: https://rohitboddupalli.com\n';
  txt += '- Writing: https://rohitboddupalli.com/writing\n';
  txt += '- Favorites: https://rohitboddupalli.com/favorites\n\n';
  txt += '---\n\n';

  txt += '## Articles\n\n';

  // Add each article
  mdxFiles.forEach(file => {
    const filePath = path.join(contentDir, file);
    const article = parseMDX(filePath);

    if (article) {
      const slug = file.replace('.mdx', '');
      txt += `### ${article.metadata.title}\n\n`;
      txt += `URL: https://rohitboddupalli.com/writing/${slug}\n`;
      txt += `Published: ${article.metadata.publishDate}\n`;
      if (article.metadata.description) {
        txt += `Description: ${article.metadata.description}\n`;
      }
      txt += '\n';
      txt += article.content;
      txt += '\n\n---\n\n';
    }
  });

  txt += '## Contact\n\n';
  txt += 'Email: Rohitquires@gmail.com\n';
  txt += 'LinkedIn: https://www.linkedin.com/in/rohitboddupalli/\n';
  txt += 'GitHub: https://github.com/rohitquires\n';
  txt += 'Instagram: https://instagram.com/rohit._.boddupalli\n';
  txt += 'YouTube: https://www.youtube.com/@RohitBoddupalli\n';

  return txt;
};

// Write llms-full.txt to public folder
const llmsTxtPath = path.join(__dirname, '../../public/llms-full.txt');
const llmsTxt = generateLLMSTxt();
fs.writeFileSync(llmsTxtPath, llmsTxt);

console.log(`✅ llms-full.txt generated with ${mdxFiles.length} articles`);
console.log(`📍 Location: public/llms-full.txt`);
