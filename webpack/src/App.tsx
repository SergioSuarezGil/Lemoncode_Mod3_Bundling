import logoUrl from './assets/logo.svg';

export const App = () => {
  return (
    <main className='home'>
      <img className='home__logo' src={logoUrl} alt='Logo' />
      <h1 className='home__title'>hola mundo</h1>
      <p className='home__env'>{process.env.APP_MESSAGE}</p>
    </main>
  );
};
