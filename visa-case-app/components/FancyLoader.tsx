// 読み込み中の動き（書類が順に重なる絵と、伸び縮みする進み具合の線）。見た目だけなので支援技術には読ませない。
export function FancyLoader() {
  return (
    <span aria-hidden="true" className="loader">
      <span className="loader-sheets">
        <span />
        <span />
        <span />
      </span>
      <span className="loader-bar" />
    </span>
  );
}
