import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "./Footer.jsx";
import Nav from "./Nav.jsx";

export default function Layout({ title, description, sub = false, hero = null, children }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = title;
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", description);
    }
  }, [title, description]);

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
          <img src="/images/Menu/hero-menu/hero-burger.jpeg" alt="" />
        </div>
        <Nav />
        {hero}
      </div>
      {children}
      <Footer />
    </>
  );
}
