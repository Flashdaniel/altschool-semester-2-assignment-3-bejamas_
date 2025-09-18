function ProductsList({ products = [], addToCart }) {
  return (
    <ul className="products_list gridbox" role="list">
      {products.map((product) => {
        return (
          product.id !== 1 && (
            <figure className="card" key={product.id}>
              <div className="card_img-container gridbox">
                <img
                  className="card_img"
                  src={product.image}
                  alt={product.name}
                  width="382"
                  height="502"
                  loading="lazy"
                />
                {product.bestSeller && (
                  <span className="card_img-caption align-start">
                    Best Seller
                  </span>
                )}
              </div>
              <button
                className="btn card_btn"
                id={product.id}
                onClick={() => addToCart(product.id)}
              >
                ADD TO CART
              </button>
              <figcaption className="card_content">
                <article>
                  <hgroup>
                    <h3 className="card_title font-size-22">
                      {product.category}
                    </h3>
                    <h4 className="card_title font-size-34">{product.name}</h4>
                  </hgroup>
                  <p className="card_text font-size-29">${product.price}</p>
                </article>
              </figcaption>
            </figure>
          )
        );
      })}
    </ul>
  );
}

export default ProductsList;
