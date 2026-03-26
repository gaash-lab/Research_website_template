import '../styles/abstract.css';
import { abstractContent } from '../constants/abstractConstants';

function Abstract() {
  const { leadHtml, paragraphsHtml, keywords } = abstractContent;

  return (
    <section id="abstract">
      <div className="section-container">

        <h2 className="section-title">Abstract</h2>

        <div className="abstract-card">

          {/* Decorative bracket left */}
          <div className="abstract-bracket left" aria-hidden="true">
            <span /><span /><span />
          </div>

          <div className="abstract-body">

            {/* Highlighted lead sentence */}
            <p
              className="abstract-lead"
              dangerouslySetInnerHTML={{ __html: leadHtml }}
            />

            {/* Full text split into readable paragraphs */}
            {paragraphsHtml.map(paragraph => (
              <p
                key={paragraph}
                className="abstract-text"
                dangerouslySetInnerHTML={{ __html: paragraph }}
              />
            ))}

            {/* Keywords */}
            <div className="abstract-keywords">
              <span className="keywords-label">Keywords</span>
              <div className="keywords-list">
                {keywords.map(kw => (
                  <span key={kw} className="keyword-tag">{kw}</span>
                ))}
              </div>
            </div>

          </div>

          {/* Decorative bracket right */}
          <div className="abstract-bracket right" aria-hidden="true">
            <span /><span /><span />
          </div>

        </div>

      </div>
    </section>
  );
}

export default Abstract;
