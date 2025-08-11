// Esse reducer será responsável por tratar o todas as informações relacionadas as despesas
import { AnyAction } from 'redux';

const INITIAL_STATE = {
  edit: {
    editing: false,
    expense: {},
  },
  currencies: [],
  expenses: [],
  totalExpenses: 0,
};

const walletReducer = (state = INITIAL_STATE, action: AnyAction) => {
  switch (action.type) {
    case 'SAVE_CURRENCIES':
      return { ...state, currencies: action.payload };
    case 'SAVE_EXPENSES':
      return { ...state, expenses: [...state.expenses, action.payload] };
    case 'REMOVE_EXPENSE':
      return { ...state, expenses: [...action.payload] };
    case 'ADD_TOTAL':
      return { ...state, totalExpenses: state.totalExpenses + action.payload };
    case 'REMOVE_TOTAL':
      return {
        ...state,
        totalExpenses: state.totalExpenses - action.payload < 0.00 ? 0.00 : (
          state.totalExpenses - action.payload
        ),
      };
    case 'HANDLE_EDITING':
      return {
        ...state, edit: { ...state.edit, editing: state.edit.editing === false },
      };
    case 'SAVE_EXPENSE_EDIT':
      return { ...state, edit: { ...state.edit, expense: action.payload } };
    case 'EDIT':
      return {
        ...state,
        expenses: state.expenses.map((obj: any) => (
          obj.id === action.payload.id ? action.payload : obj)),
      };
    default: return state;
  }
};

export default walletReducer;
