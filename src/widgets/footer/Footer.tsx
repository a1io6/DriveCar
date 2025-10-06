import React from "react";
import "./Footer.scss";
import { LiaTelegram } from "react-icons/lia";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";




export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
       
       
        <div className="footer__left">
          <div className="footer__logo">
            {/* <LuSend className="footer__icon" /> */}
            <span>AUTO</span>
          </div>
          <p className="footer__text">
            Мы предлагаем лучшие автомобили самых известных мировых брендов.
          </p>
        </div>

      
        <div className="footer__middle">
          <h3 className="footer__title">Компания</h3>
          <ul className="footer__links">
            <li><a href="#">Главная</a></li>
            <li><a href="#">О компании</a></li>
            <li><a href="#">Услуги</a></li>
          </ul>
        </div>

        
        <div className="footer__right">
          <h3 className="footer__title">Наши социальные сети</h3>
          <div className="footer__socials">
            <a href="#"><LiaTelegram /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><CiTwitter /></a>
          </div>
        </div>
      </div>

      <p className="footer__copy">© Bedimcode. All rights reserved</p>
    </footer>
  );
};
