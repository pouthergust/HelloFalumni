import { 
  browserLocalPersistence, 
  setPersistence, 
  signInWithEmailAndPassword 
} from "firebase/auth"
import { FormEvent, useState } from "react"
import { useNavigate } from "react-router-dom"
import { auth } from "../../services/firebase"

function FormLogin()  {
  const navigate = useNavigate()
  const [ email, setEmail ] = useState('')
  const [ password, setPassword ] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    setPersistence(auth, browserLocalPersistence)
      .then(() => {
        return signInWithEmailAndPassword(auth, email, password)
          .then(() => {
            const user = auth.currentUser
            if (user) navigate('/home')
          }).catch((error: unknown) => { throw Error(String(error)) })
      })
      .catch((error: unknown) => { throw Error(String(error)) })
  }

  return (
    <form className="c-forms --login" onSubmit={handleSubmit}>
      <fieldset className="c-fieldset --login">
        <legend className="c-fieldset__legend --login">Seja bem-vindo!</legend>
        <input 
          className="c-input" 
          type="email" 
          placeholder="e-mail" 
          value={email}
          onChange={event => setEmail(event.target.value)}
        />

        <input 
          className="c-input" 
          type="password" 
          placeholder="senha" 
          value={password}
          onChange={event => setPassword(event.target.value)}
        />
        
        <div className="c-buttons__wrapper --pw-recovery">
        <button className="c-button --ter --pw-recovery" type="button">
            <sup className="c-button__content --pw-recovery">Esqueci minha senha</sup>
          </button>
        </div>

        <button className="c-button --pri" type="submit">Entrar</button>
      </fieldset>
    </form>
  );
}

export default FormLogin;
