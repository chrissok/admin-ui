import LoginComponent from '@/components/Login/LoginComponent';
import classes from './page.module.scss';

export default function Home() {
  return (
    <main className={classes.wrap}>
      <LoginComponent />
    </main>
  );
}
