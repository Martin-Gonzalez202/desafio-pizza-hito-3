import Header from './Header';
import CardPizza from './CardPizza';
import { pizzas } from '../js/pizzas';

const Home = () =>{

    return(
        <>
            <Header title="¡Pizzeria Mamma Mia!" description="¡Tenemos las mejores pizzas que podrás encontrar!" />

            <div className='grilla'>
                {pizzas.map(pizza=> <CardPizza
                    desc={pizza.desc} 
                    key={pizza.id}
                    img={pizza.img} 
                    ingredients= {pizza.ingredients}
                    name= {pizza.name.charAt(0).toLocaleUpperCase() + pizza.name.slice(1)}
                    price= {pizza.price}
                /> )}       
            </div>
        </>
    );
};

export default Home;