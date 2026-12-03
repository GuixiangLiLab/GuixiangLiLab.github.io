"use client";

import Image from "next/image";
import Link from "next/link";
import useI18nLite from "@/components/useI18nLite";
import "../2026-09-05-wxb-am/news-detail.css";

const imageBase = "/img/News/20261125_lgx_pnas";
const keyBase = "page.news.20261125-lgx-pnas";
const paperUrl = "https://doi.org/10.1073/pnas.2622549123";
const figures = [
  { file: "figure-1.png", width: 990, height: 1111 },
  { file: "figure-2.jpg", width: 1158, height: 1635 },
  { file: "figure-3.jpg", width: 891, height: 1277 },
  { file: "figure-4.jpg", width: 928, height: 1248 },
  { file: "figure-5.jpg", width: 936, height: 889 },
];

export default function LgxPnas20261125Page() {
  const { t, L } = useI18nLite();

  return (
    <>
      <div className="container-fluid page-header py-5 mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center py-5 mt-4">
          <h1 className="display-2 text-white mb-3 animated slideInDown">
            {t("page.news.title")}
          </h1>
        </div>
      </div>

      <div className="container-fluid py-5 fsog-am">
        <div className="container pb-5">
          <article className="am-article">
            <header className="am-header">
              <div className="am-meta" aria-label={t(`${keyBase}.metaLabel`)}>
                <time dateTime="2026-11-25">2026.11.25</time>
                <span aria-hidden="true" className="am-meta-dot" />
                <span>{t(`${keyBase}.category`)}</span>
              </div>
              <h1>{t(`${keyBase}.title`)}</h1>
              <p className="am-lead">{t(`${keyBase}.lead`)}</p>
            </header>

            <p className="am-paragraph">{t(`${keyBase}.intro1`)}</p>
            <p className="am-paragraph">{t(`${keyBase}.intro2`)}</p>
            <p className="am-paragraph">{t(`${keyBase}.results`)}</p>

            <figure className="am-figure am-figure--paper">
              <a href={paperUrl} target="_blank" rel="noreferrer">
                <Image
                  src={`${imageBase}/paper-banner.png`}
                  alt={t(`${keyBase}.paperImageAlt`)}
                  width={1784}
                  height={1019}
                />
              </a>
            </figure>

            <p className="am-paragraph">{t(`${keyBase}.intro3`)}</p>

            <section className="am-section" aria-labelledby="overview-heading">
              <div className="am-section-heading">
                <span aria-hidden="true">01</span>
                <h2 id="overview-heading">{t(`${keyBase}.overviewTitle`)}</h2>
              </div>
              {figures.map(({ file, width, height }, index) => {
                const src = `${imageBase}/${file}`;
                const caption = t(`${keyBase}.figure${index + 1}Caption`);
                return (
                  <figure className="am-figure" key={file}>
                    <a href={src} target="_blank" rel="noreferrer">
                      <Image src={src} alt={caption} width={width} height={height} />
                    </a>
                    <figcaption>{caption}</figcaption>
                  </figure>
                );
              })}
            </section>

            <section className="am-section" aria-labelledby="paper-heading">
              <div className="am-section-heading">
                <span aria-hidden="true">02</span>
                <h2 id="paper-heading">{t(`${keyBase}.paperInfoTitle`)}</h2>
              </div>
              <dl className="am-paper-info">
                <div>
                  <dt>{t(`${keyBase}.paperTitleLabel`)}</dt>
                  <dd>Design of ionic self-assembled monolayers suppressing proton release to mitigate proton-based degradation of perovskite solar cells</dd>
                </div>
                <div>
                  <dt>{t(`${keyBase}.journalLabel`)}</dt>
                  <dd>Proceedings of the National Academy of Sciences (PNAS)</dd>
                </div>
                <div>
                  <dt>{t(`${keyBase}.firstAuthorsLabel`)}</dt>
                  <dd>{t(`${keyBase}.firstAuthors`)}</dd>
                </div>
                <div>
                  <dt>{t(`${keyBase}.authorsLabel`)}</dt>
                  <dd>{t(`${keyBase}.authors`)}</dd>
                </div>
                <div>
                  <dt>{t(`${keyBase}.publishedLabel`)}</dt>
                  <dd><time dateTime="2026-11-25">{t(`${keyBase}.published`)}</time></dd>
                </div>
                <div>
                  <dt>{t(`${keyBase}.paperLinkLabel`)}</dt>
                  <dd><a href={paperUrl} target="_blank" rel="noreferrer">{paperUrl}</a></dd>
                </div>
              </dl>
            </section>

            <footer className="am-footer">
              <div className="am-credits">
                <span>{t(`${keyBase}.figureCredit`)}</span>
                <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
                  CC BY 4.0
                </a>
              </div>
              <Link href={L("/news")} className="btn btn-outline-primary px-4">
                {t("page.news.back")}
              </Link>
            </footer>
          </article>
        </div>
      </div>
    </>
  );
}
