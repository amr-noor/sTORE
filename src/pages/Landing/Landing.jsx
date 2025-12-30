const Landing = () => <div className="page" id="landing">
    <section className="hero">
        <div className="content">
            <div className="logo">sTORE</div>
            <p>WHERE you can WEAR.</p>
        </div>
    </section>
    <section className="about">
        <h1>About</h1>
        <p>
            sTORE is an exciting Egyptian clothing brand that represents the fresh creative energy of local fashion.
        </p>
        <p>
            As a homegrown label, sTORE focuses on offering stylish,
            contemporary garments that reflect both international trends and Egyptian cultural influences.
        </p>
        <p>
            The brand aims to deliver high-quality pieces, from casual everyday wear to statement items,
            that resonate with fashion-forward customers seeking unique and expressive wardrobe choices.
        </p>
        <p>
            By prioritizing attention to detail and modern design,
            sTORE contributes to Egypt's growing scene of independent fashion brands and appeals especially to young urban shoppers who value originality and local identity in their clothing.
        </p>
    </section>
    <section className="best">
        <h1>Best Sellers</h1>
        <p>Good prices, high quality.
            <br />We have <a href="#products">more and more...</a></p>
        <div className="boxs">
            <div className="box">
                <div className="img">
                    <img src="https://img.freepik.com/free-photo/young-woman-stands-background-window-public-transport_1153-5928.jpg?semt=ais_hybrid&w=740&q=80" alt="bomb jacket" />
                </div>
                <div className="content">
                    <h2>sTORE Bomb Jacket</h2>
                    <p className="price">2500 <sub>EGP</sub></p>
                    <a href="#products" className="btn">Check out more</a>
                </div>
            </div>
            <div className="box">
                <div className="img">
                    <img src="https://mockupbee.com/wp-content/uploads/2025/02/Modern-T-Shirt-Mockup-D-1024x1024.jpg" alt="oversize t-shirt" />
                </div>
                <div className="content">
                    <h2>sTORE Oversize Shirt</h2>
                    <p className="price">800 <sub>EGP</sub></p>
                    <a href="#products" className="btn">Check out more</a>
                </div>
            </div>
            <div className="box">
                <div className="img">
                    <img src="https://img.freepik.com/free-photo/beige-loose-pants-white-tee-women-s-fashion-closeup_53876-102147.jpg?semt=ais_hybrid&w=740&q=80" alt="loose pants" />
                </div>
                <div className="content">
                    <h2>sTORE Loose Pants</h2>
                    <p className="price">1000 <sub>EGP</sub></p>
                    <a href="#products" className="btn">Check out more</a>
                </div>
            </div>
            <div className="box">
                <div className="img">
                    <img src="https://ls-graphics-directus-direct.b-cdn.net/assets/2f5a4cb2-fc4d-4e75-922c-608def358403?width=1700&format=webp&quality=90" alt="hoodie" />
                </div>
                <div className="content">
                    <h2>sTORE Hoodie</h2>
                    <p className="price">1200 <sub>EGP</sub></p>
                    <a href="#products" className="btn">Check out more</a>
                </div>
            </div>
        </div>
    </section>
    <section className="quality">
        <h1>Why sTORE</h1>
        <p>For the best material qualities.</p>
        <div className="mats">
            <img src="https://www.bangtextile.com/Content/upload/2019447945/201901291323147783337.jpg" alt="leather" />
            <img src="https://m.media-amazon.com/images/I/61cWFyhzNPL._AC_SL1500_.jpg" alt="cotton" />
            <img src="https://thefabriccounter.ie/cdn/shop/products/dutchess-satin-baby-pink-512287_800x.jpg?v=1638334861" alt="silk" />
            <img src="https://classicfabrics.nl/static/media//diagonal-twill-wool-bronze-1.jpg" alt="wool" />
        </div>
        <p>For the best prices.
            <br />For the free and fast delivery.
            <br />WE have more advantages!!
            <br />So what are you waiting for??</p>
        <a href="#products" className="btn">Start Shoping NOW!</a>
    </section>
    <section className="contact">
        <h1>Contact</h1>
        <div className="flexable">
            <div className="links">
                <h2>Find us on Social Media.</h2>
                <ul>
                    <li><i className="fa-brands fa-instagram fa-2x"></i></li>
                    <li><i className="fa-brands fa-facebook-f fa-2x"></i></li>
                    <li><i className="fa-brands fa-tiktok fa-2x"></i></li>
                </ul>
            </div>
            <div className="support">
                <h2>24/7 support.</h2>
                <ul>
                    <li><a href="mailto:">support@store.store</a></li>
                    <li><a href="tel:">1987</a></li>
                </ul>
            </div>
        </div>
        <div className="branches">
            <h2>WE have branches all over cairo and giza.</h2>
            <ul>
                <li><a href="#">30°0'17"N, 31°26'3"E</a></li>
                <li><a href="#">30°4'0"N, 31°13'0"E</a></li>
                <li><a href="#">29°58'3"N, 31°14'9"E</a></li>
                <li><a href="#">30°3'0"N, 31°0'0"E</a></li>
                <li><a href="#">29°59'0"N, 30°58'0"E</a></li>
            </ul>
        </div>
    </section>
</div>;

export default Landing;