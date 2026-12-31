import logo from '@/assets/origin-logo.svg';
import { buyAHouse, SavingsPlanCard } from '@/features/savings-plan';
import styles from './App.module.scss';

export const App = ({ currentMonth }: { currentMonth: Date }) => (
  <>
    <header className={styles.header}>
      <img src={logo} alt="Origin" className={styles.logo} />
    </header>
    <main className={styles.main}>
      <h1 className={styles.title}>
        Let's plan your <strong>saving goal</strong>.
      </h1>
      <SavingsPlanCard goal={buyAHouse} currentMonth={currentMonth} />
    </main>
  </>
);
