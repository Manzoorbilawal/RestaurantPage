import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applySeo } from "../seo.js";
import Footer from "./Footer.jsx";
import Nav from "./Nav.jsx";

export default function Layout({ title, description, robots = "index,follow", sub = false, hero = null, children }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    applySeo({ title, description, path: pathname, robots });
  }, [title, description, pathname, robots]);

  useEffect(() => {
    document.body.classList.toggle("sub_page", sub);
    return () => document.body.classList.remove("sub_page");
  }, [sub]);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#indhold">Spring til indhold</a>
      <div className="hero_area">
        <div className="bg-box">
          <img src="/images/Menu/hero-menu/hero-burger.jpeg" alt="Burger fra Retro House i Vejle" width="1920" height="1097" decoding="async" />
        </div>
        <Nav />
        {hero}
      </div>
      {children}
      <Footer />
    </>
  );
}
