import { ExternalLink, Guitar, PlayCircle } from "lucide-react";
import { useState } from "react";

const tracks = [
  {
    id: "DDy6ogEizjM",
    title: "Andy McKee — Drifting (Acoustic Cover)",
    tag: "Percussive Fingerstyle",
    year: "2015",
    notes: "Two-handed tapping, body percussion, and open-tuning acoustic arrangement."
  },
  {
    id: "_OxUqfrQz-E",
    title: "Let It Go — Frozen OST (Acoustic Guitar Cover)",
    tag: "Acoustic Arrangement",
    year: "2015",
    notes: "Solo fingerstyle melody & harmonic accompaniment arrangement."
  },
  {
    id: "goBGFE2p3uA",
    title: "My Heart Will Go On — Sungha Jung (Acoustic Cover)",
    tag: "Fingerstyle Cover",
    year: "2015",
    notes: "Expressive acoustic fingerstyle rendition inspired by Sungha Jung."
  },
  {
    id: "rxDzLcZeih4",
    title: "RiffAlong — Guitar Chord Transposer Demo",
    tag: "App & Guitar",
    year: "2026",
    notes: "Live look at my RiffAlong Android app analyzing guitar chords."
  }
];

function YouTubeShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = tracks[activeIndex];

  return (
    <section id="music" className="section">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-kicker">
            <Guitar size={14} />
            YouTube Guitar Studio &bull; @alexvu3781
          </span>
          <h2>Acoustic Guitar &amp; Video Sessions</h2>
          <p className="section-subtitle">
            Outside of writing code, I play fingerstyle acoustic guitar. Select any session below
            to play it directly in the studio deck.
          </p>
        </div>

        <div className="studio-shell">
          <div className="studio-topbar">
            <div className="studio-channel">
              <div className="studio-channel-icon">
                <PlayCircle size={20} />
              </div>
              <div>
                <h3>Alex Vu Guitar</h3>
                <span>youtube.com/@alexvu3781</span>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div className="eq-bars" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <a
                href="https://www.youtube.com/@alexvu3781?sub_confirmation=1"
                target="_blank"
                rel="noreferrer"
                className="btn secondary"
                style={{ padding: "8px 14px", fontSize: 13 }}
              >
                <ExternalLink size={14} />
                Visit Channel
              </a>
            </div>
          </div>

          <div className="studio-grid">
            <div className="studio-stage">
              <div className="video-frame-wrap">
                <iframe
                  key={current.id}
                  src={`https://www.youtube.com/embed/${current.id}?rel=0`}
                  title={current.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="now-playing-bar">
                <div>
                  <span className="now-playing-meta">
                    NOW PLAYING &bull; {current.tag.toUpperCase()} &bull; {current.year}
                  </span>
                  <h4>{current.title}</h4>
                  <p style={{ color: "var(--text)", fontSize: 14, marginTop: 4 }}>
                    {current.notes}
                  </p>
                </div>

                <a
                  href={`https://www.youtube.com/watch?v=${current.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                >
                  <ExternalLink size={14} />
                  Open on YouTube
                </a>
              </div>
            </div>

            <div className="studio-playlist">
              <div className="playlist-header">
                Tracklist ({tracks.length} Sessions)
              </div>

              {tracks.map((track, idx) => (
                <button
                  key={track.id}
                  type="button"
                  className={`track-item ${idx === activeIndex ? "active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${track.id}/mqdefault.jpg`}
                    alt={track.title}
                    className="track-thumb"
                  />
                  <div className="track-info">
                    <strong>{track.title}</strong>
                    <span>
                      {track.tag} &bull; {track.year}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default YouTubeShowcase;
