import React from "react";
import useLanguage from './languageContext/useLanguage';
import styles from './styles.module.css'

const LanguageSwitcher = () => {
    const { toggleLanguage, language } = useLanguage();
    return (
        <button className={styles.btn} onClick={toggleLanguage}>{language === "en" ? "Сменить язык на русский" : "Switch to English"}</button>
    )

}

export default LanguageSwitcher;