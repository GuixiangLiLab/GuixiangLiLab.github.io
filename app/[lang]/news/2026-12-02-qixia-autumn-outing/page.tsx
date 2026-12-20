"use client";

import Image from "next/image";
import Link from "next/link";
import useI18nLite from "@/components/useI18nLite";
import "../2026-04-19-spring-team-building/news-detail.css";

const imageBase = "/img/News/20261202_qixia_autumn_outing";
const keyBase = "page.news.20261202-qixia-autumn-outing";

export default function QixiaAutumnOutingPage() {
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

      <div className="container-fluid container-team py-5 fsog-news">
        <div className="container pb-5">
          <div className="row g-5 align-items-center mb-5">
            <article className="col-md-6 wow fadeIn" data-wow-delay="0.5s">
              <h1 className="display-6 mb-3">{t(`${keyBase}.title`)}</h1>
              <p className="news-paragraph news-paragraph--dropcap">{t(`${keyBase}.p1`)}</p>
              <p className="news-paragraph">{t(`${keyBase}.p2`)}</p>

              <div className="row g-2 g-sm-3 mx-auto mb-4" style={{ maxWidth: 760 }}>
                {["maples", "coffee"].map((photo) => (
                  <div className="col-6" key={photo}>
                    <Image
                      className="m-0 p-1 p-sm-2"
                      src={`${imageBase}/${photo}.webp`}
                      alt={t(`${keyBase}.${photo}Alt`)}
                      width={960}
                      height={1280}
                      loading="eager"
                    />
                  </div>
                ))}
              </div>

              <p className="news-paragraph">{t(`${keyBase}.p3`)}</p>
              <Image
                src={`${imageBase}/cafe.webp`}
                alt={t(`${keyBase}.cafeAlt`)}
                width={1620}
                height={1080}
              />

              <h2 className="news-paragraph--highlight-brand">{t(`${keyBase}.highlight`)}</h2>
              <div className="row align-items-center mb-4">
                <div className="col-md-8">
                  <p className="news-paragraph">{t(`${keyBase}.p4`)}</p>
                  <p className="news-paragraph">{t(`${keyBase}.p5`)}</p>
                </div>
                <div className="col-9 col-md-4 mx-auto">
                  <Image
                    className="my-0 p-2"
                    src={`${imageBase}/barbecue.webp`}
                    alt={t(`${keyBase}.barbecueAlt`)}
                    width={960}
                    height={1280}
                  />
                </div>
              </div>

              <p className="news-paragraph">{t(`${keyBase}.p6`)}</p>
              <Image
                className="mb-4"
                src={`${imageBase}/group.webp`}
                alt={t(`${keyBase}.groupAlt`)}
                width={1800}
                height={1200}
              />
              <p className="news-paragraph news-paragraph--indent-with-line">{t(`${keyBase}.p7`)}</p>

              <div className="mt-4">
                <Link href={L("/news")} className="btn btn-outline-primary px-4">
                  {t("page.news.back")}
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </>
  );
}
