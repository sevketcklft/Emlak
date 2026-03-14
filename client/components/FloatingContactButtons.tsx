import React from 'react';
import styles from './FloatingContactButtons.module.css';

const FloatingContactButtons = () => {
    return (
        <div className={styles.container}>
            <a href="tel:+905010566767" className={`${styles.btn} ${styles.callBtn}`}>
                <i className={`fa-solid fa-phone ${styles.icon}`}></i>
                <span>Bizi Arayın</span>
            </a>

            <a
                href="https://wa.me/905010566767"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btn} ${styles.whatsappBtn}`}
            >
                <i className={`fa-brands fa-whatsapp ${styles.icon}`}></i>
                <span>Whatsapp</span>
            </a>
        </div>
    );
};

export default FloatingContactButtons;
