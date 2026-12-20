type MetricConfig<T> = {
  label: React.ReactNode;
  subTitle?: string;
  render: (data: T) => React.ReactNode;
};

type Props<T> = { config: MetricConfig<T>[]; data: T | undefined };

const RatioList = <T,>({ config = [], data }: Props<T>) => (
  <div className="panel ratio-panel">
    <ul className="ratio-list">
      {config.map((row, index) => (
        <li key={index}>
          <div className="ratio-copy">
            <p className="ratio-label">{row.label}</p>
            {row.subTitle && <p className="ratio-description">{row.subTitle}</p>}
          </div>
          <span className="ratio-value">{data && row.render(data)}</span>
        </li>
      ))}
    </ul>
  </div>
);
export default RatioList;
