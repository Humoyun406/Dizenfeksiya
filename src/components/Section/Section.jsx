import React from 'react'
import "./Section.css";
import { useTranslation } from 'react-i18next';

import rasm5 from "./images/miyya.png";
import daftar from "./images/daftar.png";
import qol from "./images/qol.png";

const Section = () => {
    const { t } = useTranslation();
  return (
    <div className='Section'>
        <div className="container">
            <div className="Section-container">
                <h2 className='Section-title'>{t("Section.title")}</h2>
                <ul className='Section-list'>
                    <li className='Section-item'>
                        <img src={rasm5} alt="" />
                        <h4 className='Section-titlee'>{t("Section.xizmat")}</h4>
                        <p>{t("Section.text")}</p>
                    </li>
                    <li className='Section-item'>
                        <img src={daftar} alt="" />
                        <h4 className='Section-titlee'>{t("Section.yetuk")}</h4>
                        <p className='Section-text'>{t("Section.malumot")}</p>
                    </li>
                    <li className='Section-item'>
                        <img src={qol} alt="" />
                        <h4 className='Section-titlee'>{t("Section.vaqtda")}</h4>
                        <p className='Section-text'>{t("Section.mamnun")}</p>
                    </li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Section