import styles from './Dashboard.module.css'

const dashboard = () => {
    return(
        <div className={styles.Dashboard}>
            <div className={styles.Header}>
                <img src="/avatar.jpg" alt='Avatar' className={styles.Avatar} /> 
                <div className={styles.Buttons}>
                    <button className={styles.Btn}>Productos</button>
                    <button className={styles.Btn}>Ordenes</button>
                    <button className={styles.Btn}>Clientes</button>
                </div>
            </div>
            <div className={styles.Content}>
                <div className={styles.Profile}>
                    <h2 className={styles.Name}>Luis</h2>
                    <p className={styles.Desc}>vendedor de tienda de senati</p>
                </div>
                <div className={styles.Product}>
                    <img src="/producto1.jpg" alt="Producto1" className={styles.ProductImg}/>
                    <h3 className={styles.Name}>Producto1</h3>
                    <p className={styles.Desc}>Descripcion del producto</p>
                </div>
            </div>
        </div>
    );
};

export default dashboard;