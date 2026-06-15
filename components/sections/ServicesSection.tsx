"use client";

import Image from "next/image";
import { BUSINESS } from "@/lib/constants";
import { ArrowIcon } from "@/components/sections/services/Icons";

import "@/components/sections/services/services-v7.css";

// ─────────────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────────────

type SecondaryService = {
  id: string;
  title: string;
  desc: string;
  price: number;
  duration: number;
};

const SIGNATURE_SERVICE = {
  title: "Haircut & Beard",
  desc: "The complete Elite experience. Scissors-over-comb haircut, full beard sculpting, neck lineup, and hot towel finish. 45 minutes of precision work.",
  price: 50,
  duration: 45,
  image: "https://cdn.shopify.com/s/files/1/0624/6059/2222/files/3.jpg?v=1753454379",
};

const SECONDARY_SERVICES: SecondaryService[] = [
  {
    id: "adult",
    title: "Adult Haircut",
    desc: "Precision scissors-over-comb cut tailored to your hair type and face shape.",
    price: 40,
    duration: 30,
  },
  {
    id: "kids",
    title: "Kids Haircut",
    desc: "Patient, precise grooming for younger clients. Clean lines and professional finish.",
    price: 30,
    duration: 25,
  },
  {
    id: "beard-neck",
    title: "Beard & Neck",
    desc: "Complete beard shaping with precision neck cleanup and crisp temple lines.",
    price: 25,
    duration: 25,
  },
  {
    id: "neck",
    title: "Neck Lining",
    desc: "Quick refresh to maintain sharp neckline and temple definition.",
    price: 20,
    duration: 15,
  },
];

const STANDARDS = [
  {
    title: "Custom Blade Work",
    desc: "No generic cuts. Every service is personalized to your unique hair type and face shape.",
  },
  {
    title: "By Appointment",
    desc: "Quality control. Each client gets dedicated time and attention from start to finish.",
  },
  {
    title: "Premium Products",
    desc: "Only the finest products used. No shortcuts on ingredients or application.",
  },
];

// ─────────────────────────────────────────────────────────────────────
// Main section
// ─────────────────────────────────────────────────────────────────────

export function ServicesSection() {
  return (
    <section id="services" className="elite-services-root svc-section">
      {/* ── Hero Section ──────────────────────────────── */}
      <div className="svc-hero">
        <span className="svc-hero-eyebrow">Services</span>
        <h2 className="svc-hero-title">
          Precision grooming,
          <br />
          crafted with intention.
        </h2>
        <p className="svc-hero-copy">
          Every cut is personalized. Every detail matters. This is the Elite standard.
        </p>
      </div>

      {/* ── Signature Service ──────────────────────────── */}
      <div className="svc-signature">
        <div className="svc-signature-media">
          <Image
            src={SIGNATURE_SERVICE.image}
            alt={SIGNATURE_SERVICE.title}
            fill
            sizes="(max-width: 880px) 100vw, 45vw"
            className="svc-signature-img"
            priority={false}
          />
        </div>

        <div className="svc-signature-body">
          <span className="svc-signature-label">The Signature Experience</span>
          <h3 className="svc-signature-title">{SIGNATURE_SERVICE.title}</h3>
          <p className="svc-signature-desc">{SIGNATURE_SERVICE.desc}</p>

          <div className="svc-signature-meta">
            <div className="svc-signature-meta-item">
              <span className="svc-signature-meta-label">Duration</span>
              <span className="svc-signature-meta-value">{SIGNATURE_SERVICE.duration} min</span>
            </div>
            <div className="svc-signature-meta-item">
              <span className="svc-signature-meta-label">Investment</span>
              <span className="svc-signature-meta-value">
                <span className="svc-currency">$</span>
                {SIGNATURE_SERVICE.price}
              </span>
            </div>
          </div>

          <a
            href={BUSINESS.booking.url}
            target="_blank"
            rel="noopener noreferrer"
            className="svc-signature-cta"
          >
            <span>Reserve Now</span>
            <ArrowIcon />
          </a>
        </div>
      </div>

      {/* ── Secondary Services ────────────────────────── */}
      <span className="svc-secondary-label">Other Services</span>
      <ul className="svc-secondary-list">
        {SECONDARY_SERVICES.map((service) => (
          <li key={service.id} className="svc-secondary-item">
            <h4 className="svc-secondary-title">{service.title}</h4>
            <p style={{ margin: 0, fontSize: "14px", color: "var(--ink-dim)" }}>
              {service.desc}
            </p>

            <div className="svc-secondary-meta">
              <div className="svc-secondary-meta-item">
                <span className="svc-secondary-meta-label">Time</span>
                <span className="svc-secondary-meta-value">{service.duration} min</span>
              </div>
              <div className="svc-secondary-meta-item">
                <span className="svc-secondary-meta-label">Price</span>
                <span className="svc-secondary-meta-value">${service.price}</span>
              </div>
            </div>

            <a
              href={BUSINESS.booking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="svc-secondary-cta"
            >
              <span>Book</span>
              <ArrowIcon />
            </a>
          </li>
        ))}
      </ul>

      {/* ── Standards / Why Elite ──────────────────────── */}
      <div className="svc-standards">
        <span className="svc-standards-label">What Sets Us Apart</span>
        <h3 className="svc-standards-title">The Elite Standard</h3>

        <ul className="svc-standards-list">
          {STANDARDS.map((standard, i) => (
            <li key={i} className="svc-standards-item">
              <h4 className="svc-standards-item-title">{standard.title}</h4>
              <p className="svc-standards-item-desc">{standard.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
