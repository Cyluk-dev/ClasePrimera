import styles from './MediaVideos.module.css'

interface MediaVideosProps {
    videos: string[];
    title?: string;
}

const MediaVideos = ({ videos, title = "Mis Videos"}: MediaVideosProps) => {
    return (
        <section>
            <h2 className={styles.title}>{title}</h2>
            <div className={styles.videoContainer}>
                {videos.map((src, index) => (
                    <video key={index} className={styles.video} controls>
                        <source src={src} type="video/mp4" />
                        Tu navegador no soporta videos
                    </video>
                ))}
            </div>
        </section>
    );
};

export default MediaVideos;