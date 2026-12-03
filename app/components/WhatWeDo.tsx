import Image from "next/image";
import { Check } from "lucide-react";
import SectorCards from "./SectorCards";
import { services } from "../lib/services";

export default function WhatWeDo() {
  return (
    <>
      <section id="what-we-do" className="section section--lead">
        <div className="container">
          <div className="service-list">
            {services.map((service, index) => (
              <article key={service.title} className="service">
                <div className="media-frame service__media" data-reveal>
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 720px) 100vw, 50vw"
                  />
                </div>
                <div data-reveal>
                  <span className="service__num">0{index + 1}</span>
                  <h2 className="service__title">{service.title}</h2>
                  <p className="service__desc">{service.desc}</p>
                  <ul className="check-list">
                    {service.points.map((pt) => (
                      <li key={pt}>
                        <Check size={16} strokeWidth={2} aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sectors" className="section section--sand">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Sectors</p>
            <h2 className="h2">
              Supporting the Water & Wastewater, Power & Renewable Energy, and
              Mining sectors
            </h2>
          </div>
          <SectorCards variant="art" />
        </div>
      </section>
    </>
  );
}
