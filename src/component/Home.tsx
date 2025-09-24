import HeroSection from "./HeroSection";
import MediaVideos from "./MediaVideos";
import styles from './Home.module.css'

const Home = () => {
    const misVideos = ["/public/Golden.mp4", "/public/TheKing.mp4", "/public/NataelCanoBZRP.mp4"]

return (
    <div className={styles.home}>
        <HeroSection title="Welcome" description="Nose we que poner aui XD" />
        <MediaVideos videos={misVideos} title="Videos Destacados" />
    </div>
  );
};
export default Home;