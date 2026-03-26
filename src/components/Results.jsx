import { useState, Fragment } from 'react';
import '../styles/results.css';
import {
  resultsTabs,
  rmot26Columns,
  rmot26Groups,
  rmot26OursRow,
  motColumns,
  motSubtables,
} from '../constants/resultsConstants';

function Results() {
  const [activeTab, setActiveTab] = useState(resultsTabs[0].id);

  const isRmot26 = activeTab === 'rmot26';
  const isMot = activeTab === 'mot';

  return (
    <section id="results">
      <div className="section-container">

        {/* Section Title */}
        <h2 className="section-title">Results</h2>

        {/* Tab Navigation */}
        <div className="results-tabs">
          {resultsTabs.map(tab => (
            <button
              key={tab.id}
              className={`results-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {isRmot26 && (
          <div className="table-section">
            <p className="table-caption">
              <strong>{resultsTabs[0].captionTitle}</strong>{' '}
              {resultsTabs[0].captionBody}
            </p>
            <div className="table-wrapper">
              <table className="results-table">
                <thead>
                  <tr>
                    {rmot26Columns.map(column => (
                      <th key={column}>{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rmot26Groups.map(group => (
                    <Fragment key={group.header}>
                      <tr className={group.className}>
                        <td colSpan={rmot26Columns.length}>{group.header}</td>
                      </tr>
                      {group.rows.map(row => {
                        const rowKey = `${group.header}-${row.cells
                          .map(cell => cell.text)
                          .join('-')}`;
                        return (
                          <tr key={rowKey} className={row.className}>
                            {row.cells.map((cell, index) => (
                              <td key={`${cell.text}-${index}`} className={cell.className}>
                                {cell.bold ? <strong>{cell.text}</strong> : cell.text}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </Fragment>
                  ))}
                  <tr className={rmot26OursRow.className}>
                    {rmot26OursRow.cells.map(cell => (
                      <td key={cell.text} className={cell.className}>
                        {cell.bold ? <strong>{cell.text}</strong> : cell.text}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {isMot && (
          <div className="table-section">
            <p className="table-caption">
              <strong>{resultsTabs[1].captionTitle}</strong>{' '}
              {resultsTabs[1].captionBody}
            </p>
            <div className="mot-grid">
              {motSubtables.map(subtable => (
                <div className="mot-subtable" key={subtable.title}>
                  <h4 className="subtable-title">{subtable.title}</h4>
                  <div className="table-wrapper">
                    <table className="results-table">
                      <thead>
                        <tr>
                          {motColumns.map(column => (
                            <th key={column}>{column}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {subtable.rows.map(row => {
                          const rowKey = `${subtable.title}-${row.cells
                            .map(cell => cell.text)
                            .join('-')}`;
                          return (
                            <tr key={rowKey} className={row.className}>
                              {row.cells.map((cell, index) => (
                                <td key={`${cell.text}-${index}`} className={cell.className}>
                                  {cell.bold ? <strong>{cell.text}</strong> : cell.text}
                                </td>
                              ))}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default Results;
