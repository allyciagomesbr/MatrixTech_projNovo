
import { Link } from 'react-router-dom';

function Header() {
    return (
        <header>
            <h1>Linda Fashion</h1>

            <nav>
                <Link to="/">Início</Link>
                <Link to="/roupas">Roupas</Link>
                <Link to="/carrinho">Carrinho</Link>
            </nav>
        </header>
    );
}

export default Header;
