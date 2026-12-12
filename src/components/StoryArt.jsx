import React from "react";
import {ART} from "../assets";

const ALT={
  listening:"Girl reading a glowing storybook filled with imagination",
  reading:"Girl reading a glowing storybook filled with imagination",
  flying:"Girl flying joyfully with open storybook wings",
  workshop:"Children gathered around a storyteller in a workshop",
  dreaming:"Girl imagining new story ideas with books and pencils"
};

export function StoryArt({kind="listening",className=""}){
  const src=ART[kind]||ART.reading;
  const isFloat=kind==="flying"||kind==="listening"||kind==="reading";
  return <div className={"sart "+className}>
    <img src={src} alt={ALT[kind]||"StoryHour illustration"} className={"sart-img"+(isFloat?" art-float":"")} loading="lazy"/>
  </div>;
}
