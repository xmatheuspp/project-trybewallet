// Coloque aqui suas actions

export const saveEmail = (payload: string) => ({
  type: 'SAVE_EMAIL',
  payload,
});

export const savePassword = (payload: string) => ({
  type: 'SAVE_PASSWORD',
  payload,
});

export const saveCurrencies = (payload: any) => ({
  type: 'SAVE_CURRENCIES',
  payload,
});

// export const requestCurrencies = () => async (dispatch: any) => {
//   const FETCH_API = await fetch('https://economia.awesomeapi.com.br/json/all');
//   const data = await FETCH_API.json();
//   const currencies = data;
//   delete currencies.USDT;
//   console.log(currencies);
//   return dispatch(saveCurrencies(Object.keys(currencies)));
// };

export const saveExpenses = (payload: any) => ({
  type: 'SAVE_EXPENSES',
  payload,
});

export const removeExpense = (payload: any) => ({
  type: 'REMOVE_EXPENSE',
  payload,
});

export const addTotalExpenses = (payload: any) => ({
  type: 'ADD_TOTAL',
  payload,
});

export const removeTotalExpenses = (payload: any) => ({
  type: 'REMOVE_TOTAL',
  payload,
});

export const handleEditing = () => ({
  type: 'HANDLE_EDITING',
});

export const saveExpenseEdit = (payload: any) => ({
  type: 'SAVE_EXPENSE_EDIT',
  payload,
});

export const edit = (payload: any) => ({
  type: 'EDIT',
  payload,
});
