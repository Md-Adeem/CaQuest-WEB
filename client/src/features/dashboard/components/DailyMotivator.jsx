import { IconTile, Surface } from "../../../shared/components/DesignSystem";
import React, { useMemo } from 'react';
import { HiLightningBolt } from 'react-icons/hi';

const QUOTES = [
  "Success is not final, failure is not fatal.",
  "The harder you work for something, the greater you'll feel when you achieve it.",
  "Push yourself, because no one else is going to do it for you.",
  "Sometimes later becomes never. Do it now.",
  "Great things never come from comfort zones.",
  "Dream it. Wish it. Do it.",
  "Success doesn't just find you. You have to go out and get it.",
  "Don't stop when you're tired. Stop when you're done.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Do something today that your future self will thank you for.",
  "Little things make big days.",
  "It's going to be hard, but hard does not mean impossible.",
  "Don't wait for opportunity. Create it.",
  "Education is the passport to the future.",
  "CA is not just a degree, it's a testament to your hard work.",
  "Stay focused, stay determined, and let your success make the noise.",
  "The expert in anything was once a beginner.",
  "You don't have to be great to start, but you have to start to be great.",
  "Believe you can and you're halfway there.",
  "Strive for progress, not perfection."
];

const DailyMotivator = () => {
  const todaysQuote = useMemo(() => {
    const today = new Date();
    const dayOfYear = Math.floor(
      (today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24
    );
    return QUOTES[dayOfYear % QUOTES.length];
  }, []);


  return (
    <Surface as="section" className="cq-motivation">
      <IconTile><HiLightningBolt /></IconTile>
      <div><h3>Daily motivation</h3><blockquote>{todaysQuote}</blockquote></div>
    </Surface>
  );
};

export default DailyMotivator;
