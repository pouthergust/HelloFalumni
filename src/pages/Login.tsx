import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  browserLocalPersistence,
  GoogleAuthProvider,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
} from 'firebase/auth';

import googleIcon from '../assets/googleIcon.svg';
import logo from '../assets/logo.svg';
import { FormLogin } from '../components/forms';
import { auth } from '../services/firebase';

function Login()  {
  const navigate = useNavigate()
  
  const handleGoogleAuth = () => {
    const provider = new GoogleAuthProvider();

    setPersistence(auth, browserLocalPersistence)
      .then(() => signInWithPopup(auth, provider))
      .then(() => {
        navigate('/home');
      })
      .catch((error: unknown) => { throw Error(String(error)) })
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate('/home');
      }
    });

    return unsubscribe;
  }, [navigate])

  return (
    <div className="background">
      <div className="c-form__background --login">
        <img className="c-logo --ac-login" src={logo} alt="Logo - Alta costura" width="240px" />
        <FormLogin />

        <div className="divider --login">ou</div>

        <button className="c-button --enterWithGoogle" type="button" onClick={handleGoogleAuth}>
          <img className="c-logo --google-login" src={googleIcon} alt="Logo - google" width="15px" />
          <span>Entre com o Google</span>
        </button>

        <button className="c-button --ter" onClick={() => navigate('/cadastro/usuario')}>Cadastrar</button>
      </div>
    </div>
  );
}

export default Login;
