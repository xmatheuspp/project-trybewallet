import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  saveExpenses,
  addTotalExpenses,
  // edit,
} from '../redux/actions/index';
import { ReduxStateType } from '../types';

function WalletForm() {
  const [walletFormState, setWalletFormState] = useState({
    id: 0,
    value: '',
    description: '',
    currency: '',
    method: '',
    tag: '',
    exchangeRates: {},
  });

  useEffect(() => {
    setWalletFormState((prev) => ({
      ...prev,
      currency: 'USD',
      method: 'Dinheiro',
      tag: 'Alimentação',
    }));
  }, []);

  const redux = useSelector((state: ReduxStateType) => state);
  const dispatch = useDispatch();

  const handleInput = (
    { target }: any,
    // React.ChangeEvent<HTMLTextAreaElement>
    //   | React.ChangeEvent<HTMLInputElement>
    //   | React.ChangeEventHandler<HTMLInputElement>
  ) => {
    const { expenses } = redux.wallet;
    setWalletFormState((prev) => (
      { ...prev, [target.name]: target.value, id: expenses.length }
    ));
  };

  const saveTotalExpenses = (state: any) => {
    const { value, currency, exchangeRates } = state;
    const { ask } = exchangeRates[currency];
    console.log(ask);
    const convertion = Number(value) * ask;
    dispatch(addTotalExpenses(convertion));
  };

  const handleBtn = async () => {
    const FETCH_API = await fetch(
      'https://economia.awesomeapi.com.br/json/all',
    );
    const exchangeRates = await FETCH_API.json();
    delete exchangeRates.USDT;
    setWalletFormState((prev) => {
      dispatch(saveExpenses({ ...prev, exchangeRates }));
      saveTotalExpenses({ ...prev, exchangeRates });
      setWalletFormState((prevState) => ({ ...prevState, value: '', description: '' }));
      return { ...prev, exchangeRates };
    });
  };

  const editExpense = async () => {
    // const { wallet } = redux;
    // const { expense } = wallet.edit
    // const FETCH_API = await fetch(
    //   'https://economia.awesomeapi.com.br/json/all',
    // );
    // const exchangeRates = await FETCH_API.json();
    // delete exchangeRates.USDT;
    // setWalletFormState((prev) => {
    //   dispatch(edit({ ...prev, id: expense.id, exchangeRates }));
    //   saveTotalExpenses({ ...prev, id: expense.id, exchangeRates });
    //   setWalletFormState({ ...prev, value: '', description: '' });
    //   return { ...prev, id: expense.id, exchangeRates }
    // })

    console.log('editando');
  };

  const { currencies, edit } = redux.wallet;
  const { editing } = edit;
  const { value, description } = walletFormState;
  return (
    <div>
      <form>
        <label>
          <span>Valor: </span>
          <input
            name="value"
            type="number"
            onChange={ handleInput }
            data-testid="value-input"
            value={ value }
          />
        </label>
        <br />
        <label>
          <p>Descrição: </p>
          <textarea
            name="description"
            cols={ 30 }
            rows={ 10 }
            onChange={ handleInput }
            data-testid="description-input"
            value={ description }
          />
        </label>
        <br />
        <label>
          <span>Moeda: </span>
          <select
            name="currency"
            onChange={ handleInput }
            data-testid="currency-input"
          >
            {currencies.map((currencie: string, index: number) => (
              <option value={ currencie } key={ index }>{currencie}</option>))}
          </select>
        </label>
        <br />
        <label>
          <span>Método de Pagamento: </span>
          <select
            name="method"
            onChange={ handleInput }
            data-testid="method-input"
          >
            <option value="Dinheiro">Dinheiro</option>
            <option value="Cartão de crédito">Cartão de crédito</option>
            <option value="Cartão de débito">Cartão de débito</option>
          </select>
        </label>
        <br />
        <label>
          <span>Categoria(tag): </span>
          <select name="tag" onChange={ handleInput } data-testid="tag-input">
            <option value="Alimentação">Alimentação</option>
            <option value="Lazer">Lazer</option>
            <option value="Trabalho">Trabalho</option>
            <option value="Transporte">Transporte</option>
            <option value="Saúde">Saúde</option>
          </select>
        </label>
        {
          editing === true ? (
            <button type="button" onClick={ editExpense }>Editar despesa</button>
          ) : (
            <button type="button" onClick={ handleBtn }>Adicionar despesa</button>
          )
        }
      </form>
    </div>
  );
}

export default WalletForm;
