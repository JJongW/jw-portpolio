import hatch from "../assets/cases/hatch-home.jpg";
import last1 from "../assets/cases/lastone-1.jpg";
import last2 from "../assets/cases/lastone-2.jpg";
import last3 from "../assets/cases/lastone-3.jpg";
import roam1 from "../assets/cards/roam-feed.jpg";
import roam2 from "../assets/cards/roam-home.jpg";
import roam3 from "../assets/cards/roam-map.jpg";
import nower1 from "../assets/cards/nower-1.jpg";
import nower2 from "../assets/cards/nower-2.jpg";
import nower3 from "../assets/cards/nower-3.jpg";
import akkin1 from "../assets/cards/akkin-1.jpg";
import akkin2 from "../assets/cards/akkin-2.jpg";
import akkin3 from "../assets/cards/akkin-3.jpg";
import odiga from "../assets/cards/odiga.jpg";
import artnerIcon from "../assets/cards/artner-icon.png";
import artnerBanner from "../assets/cards/artner-t1.png";
import "../styles/cover.css";

// 화면은 실제 서비스, 앱스토어, 저장소에서 가져온 것. 배경색은 각 제품의 색을 따른다.
type Cover =
  | { kind: "phones" | "panels"; bg: string; images: [string, string, string] }
  | { kind: "browser"; bg: string; image: string; url: string }
  | { kind: "artner"; bg: string }
  | { kind: "dodam"; bg: string };

const COVERS: Record<string, Cover> = {
  hatch: { kind: "browser", bg: "#DEDAF6", image: hatch, url: "Hatch" },
  lastone: { kind: "phones", bg: "#17171C", images: [last1, last2, last3] },
  roam: { kind: "phones", bg: "#DCE0E8", images: [roam1, roam2, roam3] },
  artner: { kind: "artner", bg: "#271A15" },
  odiga: { kind: "browser", bg: "#F9DFC6", image: odiga, url: "오늘 오디가?" },
  nower: { kind: "panels", bg: "#F6C9BA", images: [nower2, nower1, nower3] },
  akkin: { kind: "panels", bg: "#C9372B", images: [akkin1, akkin2, akkin3] },
  dodam: { kind: "dodam", bg: "#F6E1DC" },
};

export default function CardCover({ id }: { id: string }) {
  const c = COVERS[id];
  if (!c) return null;
  return (
    <div className={`cover cover--${c.kind} cover--${id}`} style={{ background: c.bg }} aria-hidden="true">
      {(c.kind === "phones" || c.kind === "panels") &&
        c.images.map((src) => (
          <span className="cover-shot" key={src}>
            <img src={src} alt="" loading="lazy" />
          </span>
        ))}
      {c.kind === "browser" && (
        <div className="cover-win">
          <div className="cover-bar"><i /><i /><i /><b>{c.url}</b></div>
          <img src={c.image} alt="" loading="lazy" />
        </div>
      )}
      {c.kind === "artner" && (
        <>
          <img className="cover-icon" src={artnerIcon} alt="" loading="lazy" />
          <strong>Artner</strong>
          <img className="cover-banner" src={artnerBanner} alt="" loading="lazy" />
        </>
      )}
      {c.kind === "dodam" && (
        <>
          <strong>도담도담</strong>
          <ul><li>명상</li><li>정책</li><li>병원 지도</li></ul>
        </>
      )}
    </div>
  );
}
