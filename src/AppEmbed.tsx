import { useEffect, useState } from 'react';
import { init, AuthType, HomePageSearchBarMode } from '@thoughtspot/visual-embed-sdk';
import { AppEmbed as TSAppEmbed } from '@thoughtspot/visual-embed-sdk/react';
import { Page } from '@thoughtspot/visual-embed-sdk';
import type { HomeSearchBarMode } from './config';

interface AppEmbedProps {
  host: string;
  searchBarMode: HomeSearchBarMode;
  showPrimaryNavbar: boolean;
}

function AppEmbed({ host, searchBarMode, showPrimaryNavbar }: AppEmbedProps) {
  const [initedHost, setInitedHost] = useState<string | null>(null);

  useEffect(() => {
    if (!host) {
      setInitedHost(null);
      return;
    }

    init({
      thoughtSpotHost: host,
      authType: AuthType.None,
    });
    setInitedHost(host);
  }, [host]);

  if (!host) {
    return (
      <div style={styles.placeholder}>
        <p>
          Enter your ThoughtSpot host URL above, then click{' '}
          <strong>Connect</strong> to load the full app.
        </p>
      </div>
    );
  }

  return (
    <div style={styles.embedWrapper} className="ts-embed-wrapper">
      {initedHost === host && (
        <TSAppEmbed
          key={`${searchBarMode}-${showPrimaryNavbar}`}
          pageId={Page.Home}
          homePageSearchBarMode={
            searchBarMode === 'aiAnswer'
              ? HomePageSearchBarMode.AI_ANSWER
              : HomePageSearchBarMode.OBJECT_SEARCH
          }
          showPrimaryNavbar={showPrimaryNavbar}
          frameParams={{ height: '100%', width: '100%' }}
        />
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  embedWrapper: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    height: '100%',
    minHeight: 0,
    overflow: 'hidden',
  },
  placeholder: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#666',
    fontSize: '1rem',
    textAlign: 'center',
    padding: '2rem',
  },
};

export default AppEmbed;
