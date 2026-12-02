import { Code2, ExternalLink, Music2, Play } from "lucide-react";
import riffAlongIcon from "../assets/riffalong-icon.png";

function RiffAlongSpotlight() {
  return (
    <section id="riffalong" className="section section-elevated">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-kicker">
            <Music2 size={14} />
            Featured Android App &bull; Live on Google Play
          </span>
          <h2>RiffAlong — Guitar Music Transposer</h2>
          <p className="section-subtitle">
            An Android app built to bridge audio signal processing and live guitar practice—turning
            songs into playable chord progressions with a built-in chromatic tuner.
          </p>
        </div>

        <div className="riff-card">
          <div>
            <div className="riff-header">
              <img
                src={riffAlongIcon}
                alt="RiffAlong app icon"
                className="riff-icon"
              />
              <div>
                <span className="riff-badge">Google Play Store &bull; 2026</span>
                <h3>RiffAlong</h3>
              </div>
            </div>

            <p className="riff-desc">
              Built in Android Studio (Kotlin) and backed by a FastAPI audio analysis service.
              RiffAlong analyzes uploaded songs, extracts chord progressions, and includes a
              chromatic tuner plus Ultimate Guitar and Spotify workflow support.
            </p>

            <div className="riff-pipeline">
              <div className="pipeline-step">
                <span>01 / CLIENT</span>
                <strong>Android &amp; Kotlin</strong>
                <p>Built in Android Studio with chromatic tuner &amp; song upload UI.</p>
              </div>
              <div className="pipeline-step">
                <span>02 / BACKEND</span>
                <strong>FastAPI Service</strong>
                <p>Receives audio files and orchestrates chord recognition inference.</p>
              </div>
              <div className="pipeline-step">
                <span>03 / DSP &amp; ML</span>
                <strong>Librosa CQT + Viterbi</strong>
                <p>Beat-synchronous CQT chroma framing with Viterbi chord decoding.</p>
              </div>
              <div className="pipeline-step">
                <span>04 / TRAINING</span>
                <strong>Sonic Visualizer Labs</strong>
                <p>Trained with labeled frequency-to-chord .lab files for higher accuracy.</p>
              </div>
            </div>

            <div className="riff-actions">
              <a
                href="https://play.google.com/store/apps/details?id=riff.along.app"
                target="_blank"
                rel="noreferrer"
                className="btn primary"
              >
                <ExternalLink size={17} />
                Get it on Google Play
              </a>
              <a
                href="https://github.com/Alexvu31/RiffAlong"
                target="_blank"
                rel="noreferrer"
                className="btn secondary"
              >
                <Code2 size={17} />
                View Source
              </a>
            </div>
          </div>

          <div className="riff-demo-panel">
            <div className="riff-demo-label">
              <span>// RIFFALONG_DEMO.MP4</span>
              <span>
                <Play size={12} style={{ display: "inline", marginRight: 4 }} />
                YouTube Preview
              </span>
            </div>

            <div className="video-frame-wrap">
              <iframe
                src="https://www.youtube.com/embed/rxDzLcZeih4?rel=0"
                title="RiffAlong App Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="project-technologies">
              <span>Kotlin</span>
              <span>Android Studio</span>
              <span>FastAPI</span>
              <span>Python</span>
              <span>Librosa</span>
              <span>Microsoft Azure</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RiffAlongSpotlight;
