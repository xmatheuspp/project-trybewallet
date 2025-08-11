import { useSelector, useDispatch } from 'react-redux';
import {
  removeExpense,
  removeTotalExpenses,
  handleEditing,
  saveExpenseEdit,
} from '../redux/actions';

function Table() {
  const dispatch = useDispatch();
  const redux = useSelector((state: any) => state);
  const { expenses } = redux.wallet;

  const handleDelete = (expense: any, convertion: any) => {
    const expensesFiltered = expenses.filter((obj: any) => obj !== expense);
    dispatch(removeExpense(expensesFiltered));
    dispatch(removeTotalExpenses(convertion));
  };

  const handleEditBtn = (expense: any) => {
    dispatch(saveExpenseEdit(expense));
    dispatch(handleEditing());
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Descrição</th>
          <th>Tag</th>
          <th>Método de pagamento</th>
          <th>Valor</th>
          <th>Moeda</th>
          <th>Câmbio utilizado</th>
          <th>Valor convertido</th>
          <th>Moeda de conversão</th>
          <th>Editar/Excluir</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((expense: any) => {
          const { id, description, tag,
            method, value, currency,
            exchangeRates } = expense;
          const { name, ask } = exchangeRates[currency];
          console.log(ask);
          const convertion = value * ask;
          return (
            <tr key={ id }>
              <td>{description}</td>
              <td>{tag}</td>
              <td>{method}</td>
              <td>{Number(value).toFixed(2)}</td>
              <td>{name}</td>
              <td>{Number(ask).toFixed(2)}</td>
              <td>{convertion.toFixed(2)}</td>
              <td>Real</td>
              <td id="table-btns">
                <button
                  type="button"
                  data-testid="edit-btn"
                  onClick={ () => handleEditBtn(expense) }
                >
                  Editar
                </button>
                <button
                  type="button"
                  data-testid="delete-btn"
                  onClick={ () => handleDelete(expense, convertion) }
                >
                  Excluir
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default Table;
