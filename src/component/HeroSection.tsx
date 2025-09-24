import styles from './HeroSection.module.css'

interface HeroSectionProps {
    title: string;
    description: string;
}

const HeroSection = ({ title, description}: HeroSectionProps) => {
    return (
        <section className={styles.hero}>
            <div className={styles.heroContent}>
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
        </section>
    );
};

export default HeroSection;