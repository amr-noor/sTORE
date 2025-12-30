import Product from "../../components/Product/Product.jsx";

const Products = props => <div className="page" id="products">
    <section>
        <h1>Men Wear</h1>
        <div className="boxs">{
            props.data.men?.map((product, i) => <Product onData={props.onData} data={product} key={i} />)
        }</div>
    </section>
    <section>
        <h1>Women Wear</h1>
        <div className="boxs">{
            props.data.women?.map((product, i) => <Product onData={props.onData} data={product} key={i} />)
        }</div>
    </section>
</div>;

export default Products;