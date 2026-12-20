type Column<T> = { label: string; render: (row: T) => React.ReactNode };
type Props<T> = { config: Column<T>[]; data: T[] };

const Table = <T,>({ config = [], data = [] }: Props<T>) => (
  <div className="panel table-panel">
    <p className="table-hint">Scroll horizontally to see more columns.</p>
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Financial statement table">
      <table className="financial-table">
        <thead><tr>{config.map((column) => <th scope="col" key={column.label}>{column.label}</th>)}</tr></thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              {config.map((column) => <td key={column.label}>{column.render(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && <p className="empty-state">No statement data available.</p>}
    </div>
  </div>
);
export default Table;
