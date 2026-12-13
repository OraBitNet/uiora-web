"use client";

import * as React from "react";
import { BadgeEuro, CloudSun, Plane, RotateCcw } from "lucide-react";

import { ImageCompare } from "@/components/uiora/image-compare/image-compare";
import { Carousel } from "@/components/uiora/carousel/carousel";
import { CardStack } from "@/components/uiora/card-stack/card-stack";
import { SegmentedControl } from "@/components/uiora/segmented-control/segmented-control";

import type { Example } from "./types";

const photo = (name: string) => `/media/photos/${name}.jpg`;

function ImageCompareDemo() {
  const [orientation, setOrientation] = React.useState<"horizontal" | "vertical">("horizontal");
  const [position, setPosition] = React.useState(50);
  return (
    <figure className="s-media-compare">
      <ImageCompare
        before={<img className="s-media-compare-raw" src={photo("living-room")} alt="Raw capture of the living room" />}
        after={<img src={photo("living-room")} alt="Final grade with warm evening light" />}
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
          <button type="button" className="s-media-compare-reset" onClick={() => setPosition(50)}>
            <RotateCcw aria-hidden />
            Center
          </button>
        </div>
      </figcaption>
    </figure>
  );
}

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

const products = [
  { name: "Oak lounge chair", price: "$1,450", src: photo("lounge-chair"), alt: "Oak lounge chair with a linen cushion", position: "50% 62%" },
  { name: "Opal table lamp", price: "$640", src: photo("table-lamp"), alt: "Opal glass table lamp switched on", position: "50% 55%" },
  { name: "Stonewashed linen throw", price: "$180", src: photo("linen-throw"), alt: "Stonewashed linen throw folded on a bench", position: "50% 50%" },
  { name: "Ribbed glass carafe", price: "$95", src: photo("glass-carafe"), alt: "Ribbed glass carafe on a pale table", position: "50% 50%" },
  { name: "Sea at dusk", price: "$220", src: photo("sea-at-dusk"), alt: "Calm sea at dusk under a heavy sky", position: "50% 50%" },
];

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

interface Destination {
  key: string;
  code: string;
  dates: string;
  city: string;
  country: string;
  pitch: string;
  facts: { icon: React.ReactNode; text: string }[];
}

const destinations: Destination[] = [
  {
    key: "lis",
    code: "LIS",
    dates: "14–17 Oct",
    city: "Lisbon",
    country: "Portugal",
    pitch: "Tiled hills, long lunches, and a riverside workshop space for eighteen.",
    facts: [
      { icon: <Plane aria-hidden />, text: "3h 35m direct from Berlin" },
      { icon: <CloudSun aria-hidden />, text: "22° and mostly sunny" },
      { icon: <BadgeEuro aria-hidden />, text: "From €780 per person" },
    ],
  },
  {
    key: "cph",
    code: "CPH",
    dates: "21–24 Oct",
    city: "Copenhagen",
    country: "Denmark",
    pitch: "Harbour saunas, bikes for everyone, and a studio loft in Nørrebro.",
    facts: [
      { icon: <Plane aria-hidden />, text: "1h 10m direct from Berlin" },
      { icon: <CloudSun aria-hidden />, text: "11° with light rain" },
      { icon: <BadgeEuro aria-hidden />, text: "From €1,140 per person" },
    ],
  },
  {
    key: "opo",
    code: "OPO",
    dates: "14–17 Oct",
    city: "Porto",
    country: "Portugal",
    pitch: "A river-view warehouse by day and dinners in Ribeira by night.",
    facts: [
      { icon: <Plane aria-hidden />, text: "3h 20m direct from Berlin" },
      { icon: <CloudSun aria-hidden />, text: "19° and clear" },
      { icon: <BadgeEuro aria-hidden />, text: "From €690 per person" },
    ],
  },
  {
    key: "kix",
    code: "KIX",
    dates: "3–9 Nov",
    city: "Kyoto",
    country: "Japan",
    pitch: "Temple mornings, ryokan evenings, and a long flight to earn them.",
    facts: [
      { icon: <Plane aria-hidden />, text: "15h 40m with one stop" },
      { icon: <CloudSun aria-hidden />, text: "17° and dry" },
      { icon: <BadgeEuro aria-hidden />, text: "From €2,380 per person" },
    ],
  },
];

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
      node: <ImageCompareDemo />,
      code: compareCode,
    },
  ],
  carousel: [
    {
      title: "From the studio",
      node: (
        <div className="s-media-carousel">
          <Carousel label="From the studio" slideSize="min(74cqw, 256px)" interval={5200}>
            {products.map(product => (
              <figure className="s-media-carousel-card" key={product.name}>
                <img
                  className="s-media-carousel-photo"
                  src={product.src}
                  alt={product.alt}
                  style={{ objectPosition: product.position }}
                />
                <figcaption className="s-media-carousel-caption">
                  <p className="s-media-carousel-name">{product.name}</p>
                  <p className="s-media-carousel-price">{product.price}</p>
                </figcaption>
              </figure>
            ))}
          </Carousel>
        </div>
      ),
      code: carouselCode,
    },
  ],
  "card-stack": [
    {
      title: "Weekend destinations",
      node: (
        <div className="s-media-stack">
          <CardStack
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
                <p className="s-media-stack-summary-text">
                  Four cities, four decisions. Bring them back whenever you want another pass.
                </p>
                <button type="button" className="s-media-compare-reset" onClick={reset}>
                  <RotateCcw aria-hidden />
                  Start over
                </button>
              </div>
            )}
          />
        </div>
      ),
      code: stackCode,
    },
  ],
};