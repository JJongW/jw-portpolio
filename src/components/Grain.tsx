// 화면 전체에 얹는 필름 그레인. 예전에는 매 3프레임마다 화면 크기의 캔버스를
// 다시 그렸는데, SVG 노이즈 타일 한 장이면 같은 질감을 훨씬 싸게 낼 수 있다.
export default function Grain() {
  return <div id="grain" aria-hidden="true" />;
}
