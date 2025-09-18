function PeopleAlsoBuy({ productImgs }) {
  return (
    <aside className="people-also-buy">
      <h2 className="card_title font-size-22">People also buy</h2>
      <section className="people-also-buy_img-container flexbox">
        {productImgs.map((productImg) => {
          return (
            <div key={productImg.alt} className="img-container">
              <img
                className="people-also-buy_img"
                src={`/assets/images/${productImg.img}`}
                alt={productImg.alt}
                width="97.57"
                height="122.58"
                role="img"
                loading="lazy"
              />
            </div>
          );
        })}
      </section>
      <section className="card_product-details">
        <h2 className="card_title font-size-22 pb-20">Details</h2>
        <p className="card_text font-size-23 no-text-wrap">
          Size: 1020 x 1020 pixel
        </p>
        <p className="card_text font-size-22">Size: 15 mb</p>
      </section>
    </aside>
  );
}

export default PeopleAlsoBuy;
