// 読み込み中の動き（書類がふわりと浮く）。見た目だけなので支援技術には読ませない。
export function FancyLoader() {
  return (
    <span aria-hidden="true" className="loader">
      <span className="loader-sheets">
        <span />
        <span />
        <span />
      </span>
      <span className="loader-shadow" />
    </span>
  );
}
