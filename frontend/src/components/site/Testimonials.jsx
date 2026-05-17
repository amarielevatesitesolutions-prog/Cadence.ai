import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const items = [
  {
    quote:
      "We replied to leads in 11 hours on average. Now it's under a minute. Trial bookings doubled in three weeks.",
    name: "Naomi Reyes",
    role: "Owner, Forge Strength Co.",
    img: "https://images.unsplash.com/photo-1623605931891-d5b95ee98459?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzV8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwwfHx8fDE3NzkwMjQ2NTB8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    quote:
      "The recovery agent caught a client trending into overtraining a week before I would have. Pulled volume, saved his season.",
    name: "Marcus Bell",
    role: "Head Coach, Velocity Performance",
    img: "https://images.unsplash.com/photo-1692197174597-1d85555c9b33?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzV8MHwxfHNlYXJjaHwyfHxhdGhsZXRpYyUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwwfHx8fDE3NzkwMjQ2NTB8MA&ixlib=rb-4.1.0&q=85",
  },
];

export default function Testimonials() {
  return (
    <section className="border-b border-[#E5E7EB]" data-testid="testimonials-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
          <div className="lg:col-span-7">
            <div className="overline mb-4">Operators talking</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.95] text-[#0A0A0A]">
              "It's the operations<br />partner we never hired."
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-[#E5E7EB]">
          {items.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
              className={`p-8 lg:p-12 bg-white ${i === 0 ? "md:border-r border-[#E5E7EB]" : ""}`}
              data-testid={`testimonial-${i}`}
            >
              <Quote className="h-6 w-6 text-[#0055FF]" />
              <blockquote className="mt-6 font-display text-2xl lg:text-3xl font-medium tracking-tight leading-snug text-[#0A0A0A]">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4 pt-6 border-t border-[#E5E7EB]">
                <img
                  src={t.img}
                  alt={t.name}
                  className="h-12 w-12 object-cover grayscale"
                  loading="lazy"
                />
                <div>
                  <div className="font-semibold text-[#0A0A0A]">{t.name}</div>
                  <div className="text-sm text-[#4B4B4B]">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
