import Link from "next/link";
import { newsSignupUrl } from "@/lib/newsletter";

/** The Academy is not open yet: what it will be, and how to hear when it opens. */
export function AcademySoon() {
  const news = newsSignupUrl();
  return (
    <section data-clip="Intro" className="uc-hero ac-hero" aria-labelledby="ac-title">
      <div className="wrap">
        <p className="ac-soon">Coming soon</p>
        <h1 id="ac-title">takewon Academy</h1>
        <p className="uc-lede">Step-by-step lessons on using takewon, from your first upload to a team running automations for clients.</p>
        <div className="uc-ctas">
          {news && (
            <Link className="btn dark" href="#news-title">
              Get News When It Opens
            </Link>
          )}
          <Link className={news ? "btn" : "btn dark"} href="#early">
            Join the Beta
          </Link>
        </div>
      </div>
    </section>
  );
}
