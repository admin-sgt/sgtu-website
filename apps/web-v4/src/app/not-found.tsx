import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AiAssistant from "@/components/AiAssistant";
import { site } from "@/data/site";
import { cx } from "@/lib/cx";
import s from "./not-found.module.css";

const title = `Page not found | ${site.name}`;
export const metadata: Metadata = {
  title: { absolute: title },
  description: site.description,
  openGraph: { title, description: site.description, type: "website" },
};

/**
 * 404 page. A root not-found only gets the root layout, so it brings the
 * standard page chrome of app/(site)/layout.tsx with it.
 */
export default function NotFound() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section className={cx("band", s.missing)}>
          <div className="wrap">
            <p className="kicker">Error 404</p>
            <h1>This page has <em>moved</em> or does not exist.</h1>
            <p className="t-lead">Try the home page, or call the free helpline and we will point you in the right direction.</p>
            <p><a className="btn" href="/">Go to the home page</a></p>
          </div>
        </section>
      </main>
      <Footer />
      <AiAssistant />
    </>
  );
}
