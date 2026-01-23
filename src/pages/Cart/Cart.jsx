import Check from "../../components/Check/Check.jsx";

const Cart = props => <div className="page" id="cart">
    <section>
        {props.products.length ? null : <>
            <h1>No items were added :(</h1>
            <a href="#products" className="btn">Start Shoping NOW!</a>
        </>}
        <div className="boxs">{
            props.products.map((product, i) => {
                const item = Object.values(props.data).flat().find(el => el.id == product.id);

                return <div className="box" key={i}>
                    <div className="img">
                        <img src={item?.imgs[0]} alt="Image" loading="lazy" />
                    </div>
                    <div className="content">
                        <h2>{item?.name}</h2>
                        <div className="needs">
                            <p>Size: {item?.sizes[product.size].size}</p>
                            <div style={{ background: "#" + item?.sizes[product.size].colors[product.color].color }} className="color"></div>
                        </div>
                        <button onClick={() => props.onData({ id: product.id })} className="btn">Remove</button>
                    </div>
                </div>
            })
        }</div>
    </section>
    {props.products.length ? <Check data={props.data} products={props.products} /> : null}
</div>;

export default Cart;