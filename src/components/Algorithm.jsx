import '../styles/algorithm.css';
import { algorithmContent } from '../constants/algorithmConstants';

function Algorithm() {
  const {
    sectionTitle,
    image,
    descriptionHtml,
    componentTitle,
    algorithmHeading,
    codeHtml,
  } = algorithmContent;

  return (
    <section id="algorithm">
      <div className="section-container">

        {/* Section Title */}
        <h2 className="section-title">{sectionTitle}</h2>

        {/* Architecture Figure */}
        <div className="algorithm-main-image">
          <img
            src={image.src}
            alt={image.alt}
            className="main-algorithm-img"
          />
          <p className="image-caption">
            <strong>Fig. 2:</strong> {image.caption}
          </p>
        </div>

        {/* TAPO Algorithm Block */}
        <div className="algorithm-components">
          <div className="component-card">
            <div className="component-header">
              <h3 className="component-title">{componentTitle}</h3>
            </div>
            <div className="component-content active">

              <p
                className="algorithm-description"
                style={{ textAlign: 'center', color: '#494949' }}
                dangerouslySetInnerHTML={{ __html: descriptionHtml }}
              />

              {/* Algorithm Box */}
              <div className="phase-card" style={{ marginTop: '1.5rem' }}>
                <h4>{algorithmHeading}</h4>
                <div className="phase-content">
                  <div className="code-snippet">
                    <code dangerouslySetInnerHTML={{ __html: codeHtml }} />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Algorithm;
