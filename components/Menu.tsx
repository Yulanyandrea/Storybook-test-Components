import { useRouter } from 'next/router';

const Menu = () => {
  const router = useRouter();

  const handlePersonal = (e:any) => {
    e.preventDefault();
    router.push('/Personal/Personal');
  };

  const handleBocado = (e :any) => {
    e.preventDefault();
    router.push('/HalfCake/HalfCake');
  };

  const handleTorta = (e:any) => {
    e.preventDefault();
    router.push('/Cake/Cake');
  };
  return (
    <section className="{menu.menu}">
      <section className="{menu.menu__btn}">
        <button type="submit" className="" onClick={handleBocado}>Bocado</button>
      </section>

      <section className="{menu.menu__btn}">
        <button type="submit" className="" onClick={handlePersonal}>Personal</button>
      </section>

      <section className="{menu.menu__btn}">
        <button type="submit" className="" onClick={handleTorta}>Torta</button>
      </section>
    </section>

  );
};
export default Menu;