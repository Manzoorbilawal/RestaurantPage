import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CartIcon from "../components/CartIcon.jsx";
import Layout from "../components/Layout.jsx";
import { site } from "../site.js";

const slides = [
  {
    title: "Shawarma, pizza og grill i Vejle",
    text: "Hos Retro House får du lækker shawarma, sprøde pizzaer og velsmagende grillmad – tilberedt med fokus på gode råvarer og masser af smag.",
  },
  {
    title: "Shawarma, pizza og grill",
    text: "Spis hos os på Vestergade i Vejle, tag maden med, eller bestil online til takeaway og levering.",
  },
  {
    title: "Bestil, når sulten melder sig",
    text: "Se menuen og bestil hos Retro House. Vi laver maden, når du er klar til at hente den eller få den leveret.",
  },
];

const menu = [
  { id: "pepperoni", filter: "pizza", image: "/images/Menu/hero-menu/pepperoni.jpeg", title: "Pepperoni", text: "Tomatsovs, ost og pepperoni.", alt: "Pepperonipizza med tomatsovs, ost og pepperoni" },
  { id: "retro-pizza", filter: "pizza", image: "/images/Menu/hero-menu/retro.jpeg", title: "Retro pizza", text: "Tomatsovs, ost, kebab, salat og dressing.", alt: "Retro pizza med tomatsovs, ost, kebab, salat og dressing" },
  { id: "byg-selv", filter: "pizza", image: "/images/Menu/hero-menu/byg-selv-pizza.jpeg", title: "Byg selv pizza", text: "Tomatsovs, ost og op til 4 valgfri pizza toppings.", alt: "Byg selv pizza med skåle med valgfri toppings" },
  { id: "smash", filter: "burger", image: "/images/Menu/hero-menu/smash.jpeg", title: "Retro Smash Burger", text: "Brioche bolle m. 150g bøf, syltede agurker, løg og hjemmelavet burger dressing.", alt: "Retro Smash Burger med ost, syltede agurker og dressing" },
  { id: "kylling", filter: "burger", image: "/images/Menu/hero-menu/kylling.jpeg", title: "Halv Grill Kylling", text: "Halv Grill Kylling med pomfritter, salat, tomat, agurk og 2 valgfri dyppelse.", alt: "Halv grillkylling med pomfritter, tomat, agurk og salat" },
  { id: "snackmix", filter: "burger", image: "/images/Menu/hero-menu/snackmix.jpeg", title: "Snack Mix", text: "3 stk. chili cheese tops og 3 stk. mozzarella sticks.", alt: "Snack mix med chili cheese tops og mozzarella sticks" },
  { id: "pomfritter", filter: "burger", image: "/images/Menu/hero-menu/pomfritter.jpeg", title: "Pomfritter", text: "Lækre sprøde pomfritter med 2 valgfri dyppelse.", alt: "Sprøde pomfritter i en bakke" },
  { id: "shawarma", filter: "shawarma", image: "/images/Menu/hero-menu/shawarma.jpeg", title: "Classic Shawarma", text: "Shawarma kød, salat, tomat, agurk og dressing.", alt: "Classic shawarma på fladbrød med kød, salat, agurk og dressing" },
  { id: "pita", filter: "shawarma", image: "/images/Menu/hero-menu/pita.jpeg", title: "Pitabrød Shawarma", text: "Friskbagt pitabrød, shawarma kød, salat, tomat, agurk og dressing.", alt: "Pitabrød med shawarma kød, salat, tomat og løg" },
  { id: "box", filter: "shawarma", image: "/images/Menu/hero-menu/box.jpeg", title: "Shawarma Box", text: "Shawarma kød, pomfritter, salat, tomat, agurk og dressing.", alt: "Shawarma box med kød, pomfritter, grønt og dressing" },
  { id: "soda", filter: "drikke", image: "/images/Menu/hero-menu/soda.jpeg", title: "Sodavand 0,33 l", text: "Sluk tørsten med et udvalg af kolde sodavand.", alt: "Coca-Cola, Fanta og Faxe Kondi på dåse" },
  { id: "mango", filter: "drikke", image: "/images/Menu/drik/mango.jpeg", title: "Mango 0,33 l", text: "Kold mango-drik på dåse.", alt: "Tamek mango-drik på dåse" },
];

const filters = [
  ["*", "Alle"],
  ["pizza", "Pizza"],
  ["burger", "Burger og grill"],
  ["shawarma", "Shawarma"],
  ["drikke", "Drikke"],
];

const reviews = [
  {
    name: "Isabella P",
    text: "Opdagede lige at der var kommet ny burgerbar i Vejle, og det måtte selvfølgelig testes. Jeg blev meget positivt overrasket. Virkelig gode burgere, saftig bøf og sindssygt lækker dressing. Helt klart en af Vejles bedste burgere, og absolut ikke sidste gang jeg bestiller derfra!",
  },
  {
    name: "Michael Slet",
    text: "Klart den bedste burger i byen. Virkelig god kvalitet af råvarer, fantastisk sammensætning af burgeren. 10/10 service.",
  },
  {
    name: "Daniel Panduro",
    text: "God boller, lækker bøf og fyld. Dejligt med en burger der er brugt lidt tid på at lægge sammen.",
  },
];

function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="slider_section">
      <div id="customCarousel1" className="carousel slide">
        <div className="carousel-inner">
          {slides.map((slide, slideIndex) => (
            <div className={slideIndex === index ? "carousel-item active" : "carousel-item"} key={slide.title}>
              <div className="container">
                <div className="row">
                  <div className="col-md-7 col-lg-6">
                    <div className="detail-box">
                      {slideIndex === 0 ? <h1>{slide.title}</h1> : <p className="slide-title">{slide.title}</p>}
                      <p>{slide.text}</p>
                      <div className="btn-box">
                        <a href={site.orderUrl} className="btn1">Bestil nu</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="container">
          <ol className="carousel-indicators">
            {slides.map((slide, slideIndex) => (
              <li key={slide.title}>
                <button
                  type="button"
                  className={slideIndex === index ? "active" : undefined}
                  aria-label={`Vis slide ${slideIndex + 1}`}
                  onClick={() => setIndex(slideIndex)}
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [filter, setFilter] = useState("*");
  const visible = menu.filter((item) => filter === "*" || item.filter === filter);

  return (
    <Layout
      title="Shawarma, pizza og grill i Vejle | Retro House"
      description="Retro House på Vestergade 33C i Vejle serverer shawarma, pizza og grill. Spis her, tag med, eller bestil takeaway og levering."
      hero={<HeroSlider />}
    >
      <main id="indhold">
      <section className="offer_section layout_padding-bottom">
        <div className="offer_container">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="box">
                  <div className="img-box">
                    <img src="/images/Menu/hero-menu/smash.jpeg" alt="Retro Smash Burger med ost, syltede agurker og dressing" loading="lazy" decoding="async" />
                  </div>
                  <div className="detail-box">
                    <h5>Burger</h5>
                    <h6>10% rabat med kode "RETRO10"</h6>
                    <a href={site.orderUrl}>
                      Bestil nu <CartIcon />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="box">
                  <div className="img-box">
                    <img src="/images/Menu/hero-menu/pizza-med-groent.jpeg" alt="Pizza med ost, champignon, løg og peberfrugt" loading="lazy" decoding="async" />
                  </div>
                  <div className="detail-box">
                    <h5>Pizza</h5>
                    <h6>10% rabat med kode "RETRO10"</h6>
                    <a href={site.orderUrl}>
                      Bestil nu <CartIcon />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <p className="offer-note">Gælder kun ved online bestilling på retrohouse.dk. Kan ikke kombineres med andre tilbud eller rabatter.</p>
          </div>
        </div>
      </section>

      <section className="food_section layout_padding-bottom" id="menu">
        <div className="container">
          <div className="heading_container heading_center">
            <h2>Menu hos Retro House i Vejle</h2>
            <p className="menu-note">Her er et udpluk af vores menu. Vil du se den fulde menu, skal du gå videre til bestillingssiden på MyMenu.</p>
          </div>
          <ul className="filters_menu">
            {filters.map(([value, label]) => (
              <li key={value} className={filter === value ? "active" : undefined}>
                <button type="button" onClick={() => setFilter(value)}>{label}</button>
              </li>
            ))}
          </ul>
          <div className="filters-content">
            <div className="row grid">
              {visible.map((item) => (
                <div className="col-sm-6 col-lg-4 all" key={item.id}>
                  <div className="box">
                    <div>
                      <div className="img-box">
                        <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                      </div>
                      <div className="detail-box">
                        <h5>{item.title}</h5>
                        <p>{item.text}</p>
                        <div className="options">
                          <a href={site.orderUrl} className="menu-order">Se menuen</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="btn-box">
            <a href={site.orderUrl}>Se hele menuen</a>
          </div>
        </div>
      </section>

      <section className="about_section layout_padding" id="om-os">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="img-box">
                <img src="/images/about-img.png" alt="Illustration af en burger med salat, tomat, agurk og løg" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="col-md-6">
              <div className="detail-box">
                <div className="heading_container">
                  <h2>Vi er Retro House</h2>
                </div>
                <p>Velkommen til Retro House på Vestergade i Vejle. Vi laver shawarma, pizza og grillmad med gode råvarer og fokus på smag.</p>
                <p>Spis hos os, tag maden med hjem, eller bestil til en særlig anledning.</p>
                <a href={site.orderUrl}>Bestil nu</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="book_section layout_padding" id="arrangement">
        <div className="container">
          <div className="heading_container">
            <h2>Arrangement</h2>
          </div>
          <div className="row">
            <div className="col-md-6">
              <div className="form_container arrangement-cta">
                <p>Fest, firmaaften eller en anden anledning? Udfyld formularen, så kontakter vi jer snart for at høre mere om tidspunkt, antal og hvad I gerne vil bestille.</p>
                <div className="btn_box">
                  <Link to="/arrangement">Send en forespørgsel</Link>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="map_container">
                <iframe title={`Kort over ${site.name}, Vestergade 33C, 7100 Vejle`} src={site.mapEmbed} loading="lazy"></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {site.reviews && (
        <section className="client_section layout_padding-bottom" id="anmeldelser">
          <div className="container">
            <div className="heading_container heading_center psudo_white_primary mb_45">
              <h2>Det siger gæsterne</h2>
            </div>
            <div className="row">
              {reviews.map((review) => (
                <div className="col-md-6" key={review.name}>
                  <div className="box">
                    <div className="detail-box">
                      <p>{review.text}</p>
                      <h6>{review.name}</h6>
                      <p>Google</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="reviews-more">
              <a href={site.mapsUrl} target="_blank" rel="noopener">Se alle på Google</a>
            </p>
          </div>
        </section>
      )}
      </main>
    </Layout>
  );
}
