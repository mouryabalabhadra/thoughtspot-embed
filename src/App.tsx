import { useState } from 'react';
import {
  getSavedHost,
  getSavedWorksheetId,
  getSavedMode,
  getSavedSearchBarMode,
  getSavedShowPrimaryNavbar,
  saveHost,
  saveWorksheetId,
  saveMode,
  saveSearchBarMode,
  saveShowPrimaryNavbar,
} from './config';
import type { EmbedMode, HomeSearchBarMode } from './config';
import SpotterEmbed from './SpotterEmbed';
import AppEmbed from './AppEmbed';
import './App.css';

function App() {
  const [inputHost, setInputHost] = useState(getSavedHost());
  const [inputWorksheetId, setInputWorksheetId] = useState(getSavedWorksheetId());
  const [mode, setMode] = useState<EmbedMode>(getSavedMode());
  const [searchBarMode, setSearchBarMode] = useState<HomeSearchBarMode>(
    getSavedSearchBarMode()
  );
  const [showPrimaryNavbar, setShowPrimaryNavbar] = useState<boolean>(
    getSavedShowPrimaryNavbar()
  );
  const [activeHost, setActiveHost] = useState(getSavedHost());
  const [activeWorksheetId, setActiveWorksheetId] = useState(getSavedWorksheetId());

  function handleModeChange(next: EmbedMode) {
    setMode(next);
    saveMode(next);
  }

  function handleSearchBarModeChange(next: HomeSearchBarMode) {
    setSearchBarMode(next);
    saveSearchBarMode(next);
  }

  function handleShowNavChange(next: boolean) {
    setShowPrimaryNavbar(next);
    saveShowPrimaryNavbar(next);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedHost = inputHost.trim().replace(/[/#]+$/, '');
    const trimmedWorksheetId = inputWorksheetId.trim();
    saveHost(trimmedHost);
    saveWorksheetId(trimmedWorksheetId);
    setActiveHost(trimmedHost);
    setActiveWorksheetId(trimmedWorksheetId);
  }

  return (
    <div style={styles.root}>
      <header style={styles.header}>
        <span style={styles.title}>ThoughtSpot Embed</span>

        <div style={styles.modeToggle}>
          {(['app', 'spotter'] as EmbedMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handleModeChange(m)}
              style={{
                ...styles.modeBtn,
                ...(mode === m ? styles.modeBtnActive : {}),
              }}
            >
              {m === 'app' ? 'Full App' : 'Spotter'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            value={inputHost}
            onChange={(e) => setInputHost(e.target.value)}
            placeholder="https://your-instance.thoughtspot.cloud"
            style={styles.input}
            spellCheck={false}
          />
          {mode === 'spotter' && (
            <input
              type="text"
              value={inputWorksheetId}
              onChange={(e) => setInputWorksheetId(e.target.value)}
              placeholder="Worksheet ID (GUID)"
              style={{ ...styles.input, maxWidth: '260px' }}
              spellCheck={false}
            />
          )}
          <button type="submit" style={styles.button}>
            Connect
          </button>
        </form>

        {mode === 'app' && (
          <div style={styles.appOptions}>
            <div style={styles.modeToggle}>
              {(['objectSearch', 'aiAnswer'] as HomeSearchBarMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => handleSearchBarModeChange(m)}
                  style={{
                    ...styles.modeBtn,
                    ...(searchBarMode === m ? styles.modeBtnActive : {}),
                  }}
                  title="Home page search bar mode"
                >
                  {m === 'objectSearch' ? 'Object Search' : 'AI Answer'}
                </button>
              ))}
            </div>
            <label style={styles.navToggle}>
              <input
                type="checkbox"
                checked={showPrimaryNavbar}
                onChange={(e) => handleShowNavChange(e.target.checked)}
              />
              Nav
            </label>
          </div>
        )}
      </header>

      <main style={styles.main}>
        {mode === 'app' ? (
          <AppEmbed
            host={activeHost}
            searchBarMode={searchBarMode}
            showPrimaryNavbar={showPrimaryNavbar}
          />
        ) : (
          <SpotterEmbed host={activeHost} worksheetId={activeWorksheetId} />
        )}
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    width: '100vw',
    overflow: 'hidden',
    fontFamily: 'system-ui, sans-serif',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '0.75rem 1.25rem',
    background: '#1a1a2e',
    borderBottom: '1px solid #2a2a4a',
    flexShrink: 0,
  },
  title: {
    color: '#fff',
    fontWeight: 600,
    fontSize: '1rem',
    whiteSpace: 'nowrap',
  },
  modeToggle: {
    display: 'flex',
    gap: '0',
    borderRadius: '4px',
    overflow: 'hidden',
    border: '1px solid #444',
    flexShrink: 0,
  },
  modeBtn: {
    padding: '0.35rem 0.85rem',
    border: 'none',
    background: '#0d0d1a',
    color: '#aaa',
    fontSize: '0.8rem',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  modeBtnActive: {
    background: '#4f6ef7',
    color: '#fff',
  },
  form: {
    display: 'flex',
    gap: '0.5rem',
    flex: 1,
  },
  input: {
    flex: 1,
    padding: '0.4rem 0.75rem',
    borderRadius: '4px',
    border: '1px solid #444',
    background: '#0d0d1a',
    color: '#fff',
    fontSize: '0.875rem',
    outline: 'none',
  },
  button: {
    padding: '0.4rem 1rem',
    borderRadius: '4px',
    border: 'none',
    background: '#4f6ef7',
    color: '#fff',
    fontSize: '0.875rem',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  appOptions: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    flexShrink: 0,
  },
  navToggle: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.35rem',
    color: '#aaa',
    fontSize: '0.8rem',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
  },
};

export default App;
