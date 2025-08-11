import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { saveEmail, savePassword, saveCurrencies } from '../redux/actions';
import { FormStateType } from '../types';

function Login() {
  const [state, setState] = useState({
    email: '',
    password: '',
    isDisable: true,
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validation = (nextState: FormStateType) => {
    const { email, password } = nextState;
    const minLength = 6;
    const passwordValidation = password.length >= minLength;
    const emailValidation = email.includes('@') && email.includes('.com');
    const finalValidation = emailValidation && passwordValidation;
    setState((prev) => ({ ...prev, isDisable: !finalValidation }));
  };

  const handleInput = (
    { target: { name, value } }: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setState((prev) => {
      const nextState = { ...prev, [name]: value };
      validation(nextState);
      return { ...prev, [name]: value };
    });
    const saveGlobal = name === 'email' ? (
      dispatch(saveEmail(value))
    ) : (
      dispatch(savePassword(value))
    );
    console.log(saveGlobal);
  };

  const handleBtn = async () => {
    const FETCH_API = await fetch('https://economia.awesomeapi.com.br/json/all');
    const data = await FETCH_API.json();
    const currencies = data;
    delete currencies.USDT;
    console.log(currencies);
    dispatch(saveCurrencies(Object.keys(currencies)));
    navigate('/carteira');
  };

  const { isDisable } = state;
  return (
    <div id="loginPage">
      <form id="loginForm">
        <h2>Login</h2>
        <label id="inputs">
          <label>
            <span>Email: </span>
            <input
              id="email"
              type="email"
              name="email"
              data-testid="email-input"
              onChange={ handleInput }
            />
          </label>
          <label>
            <span>Senha: </span>
            <input
              id="password"
              type="password"
              name="password"
              data-testid="password-input"
              onChange={ handleInput }
            />
          </label>
        </label>
        <button
          type="button"
          id="loginBtn"
          disabled={ isDisable }
          onClick={ handleBtn }
        >
          Entrar
        </button>
      </form>
    </div>
  );
}

export default Login;
