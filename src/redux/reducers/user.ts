// Esse reducer será responsável por tratar as informações da pessoa usuária
import { AnyAction } from 'redux';

const INITIAL_STATE = {
  email: '',
  password: '',
};

const reduceUser = (state = INITIAL_STATE, action: AnyAction) => {
  switch (action.type) {
    case 'SAVE_EMAIL':
      return { ...state, email: action.payload };
    case 'SAVE_PASSWORD':
      return { ...state, password: action.payload };
    default:
      return { ...state };
  }
};

export default reduceUser;
