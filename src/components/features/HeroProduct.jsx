import { useState } from "react";
import PeopleAlsoBuy from "./PeopleAlsoBuy";

function HeroProduct({ addToCart }) {
  const [productImgs] = useState([
    { img: "istanbul-Turkey.svg", alt: "istanbul Turkey" },
    { img: "pexels-photo.svg", alt: "window width flowers" },
    { img: "funny-balloons.svg", alt: "funny balloons" },
  ]);

  return (
    <section
      className="Samurai-King-Resting mb-25"
      aria-labelledby="card_title"
    >
      <figure className="card">
        <div className="card_group-img-title-btn gridbox">
          <h1 id="card_title" className="card_title font-size-32">
            Samurai King Resting
          </h1>

          <div className="card_img-container gridbox">
            <img
              className="card_img hero-img align-start"
              src="/assets/images/hero-img.jpg"
              srcSet="
                  /assets/images/hero-img.jpg    382w,
                  /assets/images/hero-img=2.jpg 1290w
                "
              sizes="(min-width: 50em), 1290w, 100vw"
              alt="A cute dog"
              role="img"
            />
            <p className="card_img-caption flexbox align-end">
              Photo of the day
            </p>
          </div>

          <button
            id="1"
            className="btn card_btn mt-24"
            onClick={(e) => addToCart(parseInt(e.target.id))}
          >
            ADD TO CART
          </button>
        </div>

        <figcaption className="card_content">
          <article>
            <h2 className="card_title about-section font-size-22">
              About the Samurai King Resting Pets
            </h2>
            <p className="card_text font-size-18">
              So how did the classNameical Latin become so incoherent? According
              to McClintock, a 15th century typesetter likely scrambled part of
              Cicero's De Finibus in order to provide placeholder text to mockup
              various fonts for a type specimen book.So how did the
              classNameical Latin become so incoherent? According to McClintock,
              a 15th century typesetter likely scrambled part of Cicero's De
              Finibus in order to provide placeholder
            </p>
            <p className="card_text font-size-18 mt-24">
              text to mockup various fonts for a type specimen book.So how did
              the classNameical Latin become so incoherent? According to
              McClintock.
            </p>
          </article>
          <PeopleAlsoBuy productImgs={productImgs} />
        </figcaption>
      </figure>
    </section>
  );
}

export default HeroProduct;
