import React from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import TextComponent from "./TextComponent";
import styles from './styles.module.css'

const MainComponent = () => {
    return (
        <div className={styles.appContainer}>
            <h1>language switcher App</h1>
            <LanguageSwitcher/>
            <TextComponent/>
        </div>
    )
}

export default MainComponent;