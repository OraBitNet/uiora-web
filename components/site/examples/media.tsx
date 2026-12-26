import demos from "@/content/generated/examples.json";
import type { Example } from "./types";

const compareCode = `const [orientation, setOrientation] = React.useState<"horizontal" | "vertical">("horizontal");
const [position, setPosition] = React.useState(50);

<figure className="s-media-compare">
  <ImageCompare
    before={<img className="s-media-compare-raw" src="/media/photos/living-room.jpg" alt="Raw capture of the living room" />}
    after={<img src="/media/photos/living-room.jpg" alt="Final grade with warm evening light" />}
    position={position}
    onPositionChange={setPosition}
    orientation={orientation}
    aspectRatio="5 / 3"
  />
  <figcaption className="s-media-compare-bar">
    <div className="s-media-compare-caption">
      <p className="s-media-compare-title">Living room</p>
      <p className="s-media-compare-meta">Raw capture and final grade</p>
    </div>
    <div className="s-media-compare-controls">
      <SegmentedControl
        label="Compare layout"
        value={orientation}
        onValueChange={value => setOrientation(value as "horizontal" | "vertical")}
        options={[
          { value: "horizontal", label: "Side by side" },
          { value: "vertical", label: "Stacked" },
        ]}
      />
      <button type="button" onClick={() => setPosition(50)}>Center</button>
    </div>
  </figcaption>
</figure>`;

const carouselCode = `<Carousel label="From the studio" slideSize="min(74cqw, 256px)" interval={5200}>
  {products.map(product => (
    <figure className="s-media-carousel-card" key={product.name}>
      <img className="s-media-carousel-photo" src={product.src} alt={product.alt} style={{ objectPosition: product.position }} />
      <figcaption className="s-media-carousel-caption">
        <p className="s-media-carousel-name">{product.name}</p>
        <p className="s-media-carousel-price">{product.price}</p>
      </figcaption>
    </figure>
  ))}
</Carousel>`;

const stackCode = `<CardStack
  items={destinations}
  getKey={destination => destination.key}
  getLabel={destination => destination.city}
  renderCard={destination => (
    <div className="s-media-stack-destination">
      <div className="s-media-stack-top">
        <span>{destination.code}</span>
        <span>{destination.dates}</span>
      </div>
      <div className="s-media-stack-name">
        <h3>{destination.city}</h3>
        <p>{destination.country}</p>
      </div>
      <p className="s-media-stack-pitch">{destination.pitch}</p>
      <ul className="s-media-stack-facts">
        {destination.facts.map(fact => (
          <li key={fact.text}>
            {fact.icon}
            {fact.text}
          </li>
        ))}
      </ul>
    </div>
  )}
  labels={{ left: "Skip", right: "Shortlist" }}
  outcomes={{ left: "skipped", right: "shortlisted" }}
  label="Weekend destinations"
  renderEmpty={reset => (
    <div className="s-media-stack-summary">
      <p className="s-media-stack-summary-title">That is the shortlist</p>
      <p className="s-media-stack-summary-text">Four cities, four decisions. Bring them back whenever you want another pass.</p>
      <button type="button" className="s-media-compare-reset" onClick={reset}>
        <RotateCcw aria-hidden />
        Start over
      </button>
    </div>
  )}
/>`;

export const mediaExamples: Record<string, Example[]> = {
  "image-compare": [
    {
      title: "Raw capture and final grade",
      demo: "RawAndGrade",
      code: compareCode,
    },
  ],
  carousel: [
    {
      title: "From the studio",
      demo: "StudioCarousel",
      code: carouselCode,
    },
  ],
  "card-stack": [
    {
      title: "Weekend destinations",
      demo: "WeekendDestinations",
      code: stackCode,
    },
  ],
  "cover-flow": [
    {
      title: "编辑精选封面",
      demo: "EditorialCovers",
      canvas: true,
      code: demos.items["cover-flow"].EditorialCovers,
    },
  ],
  "card-to-article": [
    {
      title: "日志故事",
      demo: "JournalStories",
      canvas: true,
      code: demos.items["card-to-article"].JournalStories,
    },
  ],
  "cursor-trail-draw": [
    {
      title: "评审白板",
      demo: "CursorTrailDrawDemo",
      canvas: true,
      code: demos.items["cursor-trail-draw"].CursorTrailDrawDemo,
    },
  ],
  "dot-grid": [
    {
      title: "点阵透镜与涟漪",
      demo: "DotFieldDemo",
      canvas: true,
      code: demos.items["dot-grid"].DotFieldDemo,
    },
  ],
  "folder-stack": [
    {
      title: "情绪板文件夹",
      demo: "MoodboardFolder",
      canvas: true,
      code: demos.items["folder-stack"].MoodboardFolder,
    },
  ],
  "image-trail": [
    {
      title: "作品集照片尾迹",
      demo: "PortfolioTrail",
      canvas: true,
      code: demos.items["image-trail"].PortfolioTrail,
    },
  ],
  "infinite-moodboard": [
    {
      title: "无限照片板",
      demo: "InspirationBoard",
      canvas: true,
      code: demos.items["infinite-moodboard"].InspirationBoard,
    },
  ],
  "ink-fluid": [
    {
      title: "墨迹首屏",
      demo: "InkHero",
      canvas: true,
      code: demos.items["ink-fluid"].InkHero,
    },
  ],
};
