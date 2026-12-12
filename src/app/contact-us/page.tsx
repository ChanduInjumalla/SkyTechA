"use client";

import React, { useState } from "react";
import { BUSINESS_INFO, CONTACT_LINKS } from "@/content/business";
import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowUpRight } from "lucide-react";

export default function ContactUsPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [locality, setLocality] = useState("");
  const [requirement, setRequirement] = useState("Aluminium & Domal Windows");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const msg = `Hello SkyTech Aluminium, I would like to schedule a site measurement.\nName: ${name}\nPhone: ${phone}\nLocality: ${locality}\nRequirement: ${requirement}${
      notes ? `\nNotes: ${notes}` : ""
    }`;
    window.open(
      `https://wa.me/91${BUSINESS_INFO.mobile}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="w-full bg-white min-h-screen text-[#111317]">
      {/* Clean Editorial Header */}
      <section className="bg-[#F6F5F2] border-b border-[#E5E4DF] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl space-y-2.5">
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#111317] tracking-[-0.025em]">
              Contact SkyTech Aluminium
            </h1>
            <p className="text-sm sm:text-base text-[#434750] leading-relaxed">
              Schedule a complimentary laser site measurement in Hyderabad or speak directly with our fabrication and engineering team.
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column MNC Layout */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Clean Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#E5E4DF] bg-[#FAF9F7] p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display font-bold text-xl text-[#111317]">
                  Direct Consultation
                </h2>
                <p className="text-xs text-[#6B7280] mt-1">
                  Hayathnagar Fabrication Facility &amp; Site Survey Desk
                </p>
              </div>

              <div className="space-y-5 divide-y divide-[#E5E4DF]">
                <div className="flex items-start gap-3.5 pt-1">
                  <Phone className="w-4 h-4 text-[#C82333] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#6B7280]">Phone</p>
                    <a
                      href={CONTACT_LINKS.phoneOwner}
                      className="text-sm font-bold text-[#111317] hover:text-[#C82333] transition-colors block"
                    >
                      Office Direct: +91 {BUSINESS_INFO.businessPhone}
                    </a>
                    <a
                      href={CONTACT_LINKS.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#434750] hover:text-[#111317] transition-colors"
                    >
                      WhatsApp &amp; Calling: +91 {BUSINESS_INFO.businessPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#6B7280]">WhatsApp</p>
                    <a
                      href={CONTACT_LINKS.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#111317] hover:text-[#C82333] transition-colors inline-flex items-center gap-1"
                    >
                      <span>Chat on WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <Mail className="w-4 h-4 text-[#C82333] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#6B7280]">Email</p>
                    <a
                      href={CONTACT_LINKS.email}
                      className="text-sm font-semibold text-[#111317] hover:text-[#C82333] transition-colors"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <MapPin className="w-4 h-4 text-[#111317] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#6B7280]">Workshop Address</p>
                    <p className="text-xs sm:text-sm text-[#111317] leading-relaxed mt-0.5">
                      {BUSINESS_INFO.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <Clock className="w-4 h-4 text-[#111317] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#6B7280]">Hours</p>
                    <p className="text-xs sm:text-sm text-[#111317] mt-0.5">
                      {BUSINESS_INFO.workingHours}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={CONTACT_LINKS.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-lg bg-[#111317] hover:bg-black text-white text-xs font-semibold text-center inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Clean Minimalist Request Form */}
          <div className="lg:col-span-7 rounded-xl border border-[#E5E4DF] bg-white p-6 sm:p-10">
            <div className="pb-6 mb-6 border-b border-[#E5E4DF]">
              <h2 className="font-display font-bold text-2xl text-[#111317]">
                Schedule a Site Measurement
              </h2>
              <p className="text-xs sm:text-sm text-[#434750] mt-1">
                Share your project details below for a complimentary laser survey and itemized estimate.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-[#111317] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8D6CF] bg-white text-[#111317] text-sm focus:outline-none focus:border-[#111317]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#111317] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#D8D6CF] bg-white text-[#111317] text-sm focus:outline-none focus:border-[#111317]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111317] mb-1.5">
                    Hyderabad Locality
                  </label>
                  <input
                    type="text"
                    required
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    placeholder="e.g. Kokapet / Jubilee Hills"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#D8D6CF] bg-white text-[#111317] text-sm focus:outline-none focus:border-[#111317]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111317] mb-1.5">
                  Product or Service Requirement
                </label>
                <select
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8D6CF] bg-white text-[#111317] text-sm focus:outline-none focus:border-[#111317]"
                >
                  <option>Aluminium &amp; Domal Windows</option>
                  <option>Ventilators (Oxygen Series)</option>
                  <option>Architectural Aluminium Doors</option>
                  <option>12mm Glass Partitions &amp; Railings</option>
                  <option>Modular Kitchen &amp; Wardrobes</option>
                  <option>Complete Full Home Turnkey Interiors</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111317] mb-1.5">
                  Project Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Dimensions, preferred finish, or timeline..."
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8D6CF] bg-white text-[#111317] text-sm focus:outline-none focus:border-[#111317]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-lg bg-[#C82333] hover:bg-[#A71D2A] text-white font-semibold text-xs sm:text-sm tracking-wide transition-colors"
              >
                Request Free Site Measurement
              </button>

              {submitted && (
                <p className="text-xs font-medium text-emerald-700">
                  Opening WhatsApp with your site measurement request.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
