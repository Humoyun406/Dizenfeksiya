import React from 'react'; 
import rasm1 from './images/logo.png'; 
import './Header.css';              
import { useTranslation } from 'react-i18next';

const Header = () => {
  const { t, i18n } = useTranslation();

  const handleChangeLanguage = (event) => {
    i18n.changeLanguage(event.target.value);
  };


  const currentLanguage = i18n.language ? i18n.language.split('-')[0] : 'ru';

  return (
    <div className="navbar">
      <div className="container">
        <div className="navbar-container">
           <img className='navbar-img' src={rasm1} alt="Logo" /> 
           
           <ul className='navbar-list'>
              <li className='navbar-item'><a className='navbar-link' href="#">{t("header.service")}</a></li>
              <li className='navbar-item'><a className='navbar-link' href="#">{t("header.about")}</a></li>
              <li className='navbar-item'><a className='navbar-link' href="#">{t("header.faq")}</a></li>
              <li className='navbar-item'><a className='navbar-link' href="#">{t("header.contact")}</a></li>
              <li><button className='navbar-btn'>{t("header.button")}</button></li>
           </ul>
           
           <select value={currentLanguage} onChange={handleChangeLanguage}>
            <option value="uz">Uzb</option>
            <option value="ru">Rus</option>
            <option value="en">Eng</option>
           </select>
        </div>
      </div>
    </div>
  );
}

export default Header;