import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TerminalHero } from './pages/TerminalHero';
import { Home } from './pages/Home';
import { Writing } from './pages/Writing';
import { WritingDetail } from './pages/WritingDetail';
import { Favorites } from './pages/Favorites';
import { Helmet } from 'react-helmet';

export default function App() {
  return (
    <Router>
      <Helmet>
        <title>Rohit Boddupalli | Aspiring Data Analyst</title>
        <meta 
          name="description" 
          content="Aspiring Data Analyst passionate about transforming complex datasets into actionable insights. Specialized in creating interactive dashboards and data visualization." 
        />
        <meta name="author" content="Rohit Boddupalli" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <html lang="en" />
        
        {/* Open Graph / Social Media */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Rohit Boddupalli | Aspiring Data Analyst" />
        <meta property="og:description" content="Aspiring Data Analyst passionate about transforming complex datasets into actionable insights. Specialized in creating interactive dashboards and data visualization." />
        <meta property="og:site_name" content="Rohit Boddupalli Portfolio" />
        <meta property="og:url" content="https://rohitboddupalli.com" />
        <meta property="og:image" content="https://rohitboddupalli.com/assets/og-images/og-home.jpg" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content="@rohitquires" />
        <meta name="twitter:site" content="@rohitquires" />
        <meta name="twitter:title" content="Rohit Boddupalli | Aspiring Data Analyst" />
        <meta name="twitter:description" content="Aspiring Data Analyst passionate about transforming complex datasets into actionable insights. Specialized in creating interactive dashboards and data visualization." />
        <meta name="twitter:image" content="https://rohitboddupalli.com/assets/og-images/og-home.jpg" />
        
        {/* Theme color */}
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)" />
        
        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": "https://rohitboddupalli.com/#person",
                "name": "Rohit Boddupalli",
                "alternateName": "Rohit Boddupalli",
                "url": "https://rohitboddupalli.com",
                "image": "https://rohitboddupalli.com/profile-image.jpg",
                "jobTitle": "Aspiring Data Analyst",
                "description": "Aspiring Data Analyst passionate about transforming complex datasets into actionable insights. Specialized in creating interactive dashboards and data visualization.",
                "sameAs": [
                  "https://www.linkedin.com/in/rohit-boddupalli-078a6a2b8",
                  "https://github.com/rohitquires",
                  "https://www.instagram.com/rohittboddupalli",
                  "https://www.youtube.com/@The_Family_Filter_Off"
                ]
              },
              {
                "@type": "WebSite",
                "@id": "https://rohitboddupalli.com/#website",
                "url": "https://rohitboddupalli.com",
                "name": "Rohit Boddupalli - Aspiring Data Analyst",
                "description": "Aspiring Data Analyst passionate about transforming complex datasets into actionable insights. Specialized in creating interactive dashboards and data visualization.",
                "publisher": {
                  "@id": "https://rohitboddupalli.com/#person"
                },
                "inLanguage": "en-US"
              }
            ]
          })}
        </script>
      </Helmet>

      <Routes>
        <Route path="/" element={<TerminalHero />} />
        <Route path="/home" element={<Home />} />
        <Route path="/writing" element={<Writing />} />
        <Route path="/writing/:id" element={<WritingDetail />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </Router>
  );
}