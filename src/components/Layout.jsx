import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "./Footer.jsx";
import Nav from "./Nav.jsx";

export default function Layout({ title, description, light = false, children }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = title;
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", description);
    }
  }, [title, description]);

  useEffect(() => {
    document.body.classList.toggle("page-light", light);
    return () => document.body.classList.remove("page-light");
  }, [light]);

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
      <Nav />
      {children}
      <Footer />
    </>
  );
}
