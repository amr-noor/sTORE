const Check = props => {
    const total = props.products.reduce((sum, product) => {
        const item = Object.values(props.data).flat().find(el => el.id == product.id);
        return sum + (product.num * (item?.price || 0));
    }, 0);

    return <div className="check">
        <h2>sTORE Check</h2>
        <div className="head">
            <div>Name</div>
            <div>Price per item</div>
            <div>No. of items</div>
            <div>Total price</div>
        </div>
        {props.products.map((product, i) => {
            const item = Object.values(props.data).flat().find(el => el.id == product.id);

            return <div key={i}>
                <div>{item?.name}</div>
                <div>{item?.price}</div>
                <div>{product.num}</div>
                <div>{(product.num * item?.price) || 0}</div>
            </div>;
        })}
        <div className="total">
            <p>Total: {total} <sub>EGP</sub> ONLY.</p>
        </div>
    </div>;
}

export default Check;