import { useState } from 'react';

const values = [true, false];

export function LogicPreview() {
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const rows = values.flatMap((p) =>
    values.map((q) => ({ p, q, result: !p || q })),
  );

  return (
    <div className="logic-preview">
      <div className="preview-top">
        <span>LogicLab</span>
        <span className="preview-mode">Truth tables</span>
      </div>
      <div className="preview-content">
        <p className="preview-caption">An implication, explored.</p>
        <div className="preview-formula" role="math" aria-label="P implies Q">
          P <span>→</span> Q
        </div>
        <p className="preview-instruction">
          Select a row to inspect the result.
        </p>
        <table className="preview-table">
          <caption className="sr-only">
            An interactive illustration of the truth table for P implies Q
          </caption>
          <thead>
            <tr>
              <th scope="col">P</th>
              <th scope="col">Q</th>
              <th scope="col">P → Q</th>
              <th scope="col">
                <span className="sr-only">Inspect row</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={index}
                className={selectedRow === index ? 'is-selected' : undefined}
              >
                <td>{row.p ? 'T' : 'F'}</td>
                <td>{row.q ? 'T' : 'F'}</td>
                <td className="result-cell">{row.result ? 'T' : 'F'}</td>
                <td>
                  <button
                    type="button"
                    aria-label={`${selectedRow === index ? 'Selected' : 'Inspect'} row ${index + 1}`}
                    aria-pressed={selectedRow === index}
                    onClick={() => setSelectedRow(index)}
                  >
                    {selectedRow === index ? 'Selected' : 'Inspect'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="preview-explanation" aria-live="polite">
          {selectedRow === null
            ? 'A small example of making abstract ideas tangible.'
            : rows[selectedRow].result
              ? 'The conditional is true for this combination.'
              : 'A conditional is false when P is true and Q is false.'}
        </p>
      </div>
      <div className="preview-bottom">
        <span>Interactive illustration</span>
        <span>Propositional logic</span>
      </div>
    </div>
  );
}
