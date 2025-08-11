import { useSelector } from 'react-redux';
import { ReduxStateType } from '../types';

function Header() {
  const redux = useSelector((state: ReduxStateType) => state);
  const { email } = redux.user;
  const { totalExpenses } = redux.wallet;

  return (
    <header id="header">
      <span data-testid="email-field">{email}</span>
      <span data-testid="header-currency-field">BRL</span>
      <span data-testid="total-field">{totalExpenses.toFixed(2)}</span>
    </header>
  );
}

export default Header;
