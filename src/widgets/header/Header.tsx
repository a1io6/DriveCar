import React from 'react'
// import logo from '../../assets/main.photo/Logo.png'
import './header.scss'

export default function Header() {
  return (
 <div className="header">
      <div className="section">
        <div className="logo">
          {/* <img src={logo} alt="" /> */}
        </div>
        <nav className="nav">
          <ul>
            <li><a href="#">Главная</a></li>
            <li><a href="#">О компании</a></li>
            <li><a href="#">Услуги</a></li>
            <li><a href="#">Избранное</a></li>
            <button>Регистрация</button>            
          </ul>
        </nav>
      </div>
    </div>
  )
}
