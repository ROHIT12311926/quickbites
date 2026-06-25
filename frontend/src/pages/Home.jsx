import Hero from "../components/home/Hero";
import FeaturedRestaurants from "../components/home/FeaturedRestaurants";
import MoodShortcuts from "../components/home/MoodShortcuts";
import FeatureGrid from "../components/home/FeatureGrid";
import StatsBand, { CtaBand } from "../components/home/StatsBand";

const Home = () => (
  <div>
    <Hero />
    <StatsBand />
    <FeaturedRestaurants />
    <MoodShortcuts />
    <FeatureGrid />
    <CtaBand />
  </div>
);

export default Home;
