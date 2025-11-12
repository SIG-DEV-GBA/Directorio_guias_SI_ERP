import { useState } from 'react';
import GuideCard from './GuideCard';
import SearchBar from './SearchBar';
import Logo from './Logo';
import Footer from './Footer';

interface Guide {
  title: string;
  subtitle: string;
  url: string;
  imageUrl: string;
  primaryColor: string;
  secondaryColor: string;
  badge: string;
  badgeColor: string;
}

interface GuidesGridProps {
  guides: Guide[];
}

export default function GuidesGrid({ guides }: GuidesGridProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGuides = guides.filter((guide) =>
    guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guide.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <div style={{ flex: 1 }}>
        <Logo />
        <SearchBar onSearch={setSearchQuery} />

        <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '1400px', margin: '0 auto' }}>
          {filteredGuides.length > 0 ? (
            filteredGuides.map((guide, index) => (
              <GuideCard
                key={index}
                title={guide.title}
                subtitle={guide.subtitle}
                url={guide.url}
                imageUrl={guide.imageUrl}
                primaryColor={guide.primaryColor}
                secondaryColor={guide.secondaryColor}
                badge={guide.badge}
                badgeColor={guide.badgeColor}
              />
            ))
          ) : (
            <div style={{
              textAlign: 'center',
              color: 'rgba(255, 255, 255, 0.6)',
              fontSize: '1.1rem',
              padding: '4rem 2rem'
            }}>
              No se encontraron guías para "{searchQuery}"
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}