import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Landing from "./pages/Landing/Landing.jsx";
import Products from "./pages/Products/Products.jsx";
import Cart from "./pages/Cart/Cart.jsx";

const App = () => {
    const [cart, setCart] = React.useState([]),
        [data, setData] = React.useState({});

    React.useEffect(() => {
        try {
            fetch("./src/data/products.json")
                .then(res => res.json())
                .then(setData)
                .catch(console.error);
        } catch (err) { throw err; }

        const newCart = localStorage.getItem("cart");
        setCart(newCart ? JSON.parse(atob(newCart)) : []);
    }, []);

    const add = data => {
        const product = cart.find(item => item.id == data.id);
        const newCart = [...cart.filter(el => el != product), data];
        setCart(newCart);
        localStorage.setItem("cart", btoa(JSON.stringify(newCart)));
    }

    const remove = data => {
        const newCart = [...cart.filter(el => el.id != data.id)];
        setCart(newCart);
        localStorage.setItem("cart", btoa(JSON.stringify(newCart)));
    }

    return <>
        <Header />
        <Landing />
        <Products onData={add} data={data} />
        <Cart onData={remove} data={data} products={cart} />
        <Footer />
    </>;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);