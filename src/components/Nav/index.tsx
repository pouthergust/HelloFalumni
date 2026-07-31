import React, { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';

import userIcon from '../../assets/account_circle.svg'
import menuIcon from '../../assets/sandwich.svg'
import closeIcon from '../../assets/close.svg'
import ellipse from '../../assets/Ellipse.svg'
import { signOut } from 'firebase/auth';
import { auth } from '../../services/firebase';

type NavMenuItem = {
  title: string
  navigateTo: string
}

function Nav() { 
  const options: NavMenuItem[] = [
    { title: 'alunos', navigateTo: '/lista/alunos'},
    { title: 'cursos', navigateTo: '/lista/cursos'},
    { title: 'turmas', navigateTo: '/lista/turmas'},
  ]

  const [ isMenuExpanded, setIsMenuExpanded] = useState(false);
  const userName = auth.currentUser?.displayName || auth.currentUser?.email || 'Usuário';

  const linkStyle = {
    textDecoration: 'none',
    color: '#fff'
  }

  const hiddenNav = {
    transform: 'translateY(-55px)'
  }

  const logoff = () => {
    signOut(auth)
  }

  return (
    <div className="c-navigation__background --expanded" style={isMenuExpanded ? {} : hiddenNav}>
      <nav className="c-navigation">
        <ul className="c-navigation__list">
          {options.map((element, index) => {
            return (
              <Fragment key={index}>
                <li><Link style={linkStyle} to={element.navigateTo}>{element.title}</Link></li>
                <img src={ellipse} alt="bullet" />
              </Fragment>
            )
          })}
          <li><Link style={linkStyle} to="/login" onClick={logoff}>sair</Link></li>
        </ul>
      </nav>
      <div className="divider --nav"></div>
      <div className="c-menu">
        <img width="45px" src={userIcon} alt="imagem do usuario" />
        <div className="c-menu__userInfo">
          <h2 className="c-menu__greetings">Olá, {userName}</h2>
          <span className="c-menu__occupation">Área administrativa</span>
        </div>
        <button className="c-button --ter" onClick={() => setIsMenuExpanded(!isMenuExpanded)}>
          <img src={isMenuExpanded ? closeIcon : menuIcon} alt="menu Toggle" />
        </button>
      </div>
    </div>
  );
}

export default Nav;
