import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Testimonials() {
  return (
    <section className="page-px py-20">
      <SectionHeading label="Trusted" title="What Our Customers Say" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <p key={testimonial.id}>{testimonial.quote}</p>
        ))}
      </div>
    </section>
  );
}
