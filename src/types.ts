export type FormStateType = {
  email: string,
  password: string,
};

export type ReduxStateType = {
  user: {
    email: string,
    password: string,
  },
  wallet: {
    edit: {
      editing: boolean,
      expense: ExpensesType,
    },
    currencies: CurrenciesType[],
    expenses: ExpensesType[],
    totalExpenses: number
  },
};

export type CurrenciesType = string;

export type ExpensesType = {
  id: number,
  value: string,
  description: string,
  currency: string,
  method: string,
  tag: string,
};
