const Product = props => {
    const [required, setRequired] = React.useState({
        size: 0,
        color: 0,
        num: 0
    });

    const update = (key, value) => setRequired(prev => ({ ...prev, [key]: value }));

    return <>
        <div className="box">
            <div className="img">
                <img src={props.data.imgs[0]} alt="Image" />
            </div>
            <div className="content">
                <h2>{props.data.name}</h2>
                <p className="price">{props.data.price} <sub>EGP</sub></p>
                <button className="btn" popovertarget={props.data.id}>More details</button>
            </div>
        </div>
        <div className="box" id={props.data.id} popover="">
            <button className="back" popovertarget={props.data.id}>
                <i class="fa-solid fa-backward"></i>
            </button>
            <div className="imgs">{
                props.data.imgs.map((img, i) => <div className="img" key={i}>
                    <img src={img} alt="image" key={i} />
                </div>)
            }</div>
            <div className="content">
                <h2>{props.data.name}</h2>
                <p className="disc">{props.data.disc}</p>
                <p className="price">{props.data.price} <sub>EGP</sub></p>
            </div>
            <form>
                <div className="size">
                    {props.data.sizes.map((size, i) => <React.Fragment key={i}>
                        <label htmlFor={i + "s" + props.data.id}>{size.size}</label>
                        <input disabled={size.colors.length - 1 < required.color} onClick={() => update("size", i)} type="radio" name="size" id={i + "s" + props.data.id} hidden />
                    </React.Fragment>)}
                </div>
                <div className="color">
                    {props.data.sizes[required.size].colors.map((color, i) => <React.Fragment key={i}>
                        <label style={{ background: "#" + color.color }} htmlFor={i + "c" + props.data.id}></label>
                        <input onClick={() => update("color", i)} type="radio" name="color" id={i + "c" + props.data.id} hidden />
                    </React.Fragment>)}
                </div>
                <div className="btns">
                    <button className="btn"
                        disabled={required.num <= 0 ? true : false}
                        onClick={() => update("num", required.num - 1)}
                        type="button">-</button>
                    <button className="btn"
                        disabled={(required.num <= 0 || required.num > props.data.sizes[required.size].colors[required.color].num) ? true : false}
                        onClick={() => { props.onData({ id: props.data.id, ...required }); update("num", 0); }}
                        type="button">Add {required.num} items to cart</button>
                    <button className="btn"
                        disabled={required.num >= props.data.sizes[required.size].colors[required.color].num ? true : false}
                        onClick={() => update("num", required.num + 1)}
                        type="button">+</button>
                </div>
            </form>
        </div>
    </>;
}

export default Product;