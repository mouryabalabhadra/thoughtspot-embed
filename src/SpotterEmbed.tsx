import { useEffect, useState } from "react";
import { init, AuthType } from "@thoughtspot/visual-embed-sdk";
import { SpotterEmbed as TSSpotterEmbed } from "@thoughtspot/visual-embed-sdk/react";

interface SpotterEmbedProps {
  host: string;
  worksheetId: string;
}

function SpotterEmbed({ host, worksheetId }: SpotterEmbedProps) {
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (!host) return;

    init({
      thoughtSpotHost: host,
      authType: AuthType.TrustedAuthToken,
      getAuthToken: async () => {
        const res = await fetch(
          `/api/get-token?host=${encodeURIComponent(host)}`,
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Failed to get auth token");
        return data.token;
      },
    });
    setInitialized(true);
  }, [host]);

  if (!host || !worksheetId) {
    return (
      <div style={styles.placeholder}>
        <p>
          Enter your ThoughtSpot host URL and Worksheet ID above, then click{" "}
          <strong>Connect</strong> to load Spotter.
        </p>
      </div>
    );
  }

  if (!initialized) return null;

  return (
    <div style={styles.embedWrapper} className="ts-embed-wrapper">
      <TSSpotterEmbed
        worksheetId={worksheetId}
        frameParams={{ height: "100%", width: "100%" }}
        updatedSpotterChatPrompt
      />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  embedWrapper: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    width: "100%",
    height: "100%",
    minHeight: 0,
    overflow: "hidden",
  },
  placeholder: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#666",
    fontSize: "1rem",
    textAlign: "center",
    padding: "2rem",
  },
};

export default SpotterEmbed;
