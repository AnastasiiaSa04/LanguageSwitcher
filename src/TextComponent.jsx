import React from "react";
import useLanguage from './languageContext/useLanguage';

const TextComponent = () => {
  const { language } = useLanguage();

  const texts = {
    en: "Hello World!",
    ru: "Привет Мир!",
  };

  return <p>{texts[language]}</p>;
};

export default TextComponent;