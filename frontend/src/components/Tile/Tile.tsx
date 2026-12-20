type Props = { title: string; subTitle: string };

const Tile = ({ title, subTitle }: Props) => (
  <div className="metric-tile panel">
    <div className="metric-label">{title}</div>
    <div className="metric-value">{subTitle}</div>
  </div>
);
export default Tile;
