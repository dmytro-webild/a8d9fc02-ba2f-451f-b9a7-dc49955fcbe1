import HeroGlassCube from "@/components/sections/hero/HeroGlassCube";
import AboutGlowStatement from "@/components/sections/about/AboutGlowStatement";
import GalleryGlassRail from "@/components/sections/gallery/GalleryGlassRail";
import TestimonialGlassQuotes from "@/components/sections/testimonial/TestimonialGlassQuotes";
import FaqCrossAccordion from "@/components/sections/faq/FaqCrossAccordion";
import ContactGlassForm from "@/components/sections/contact/ContactGlassForm";
import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import LoaderGlowRise from "@/components/loaders/LoaderGlowRise";

export default function HomePage() {
  return (
    <>
      <FacetGlowBackdrop

      />

      <LoaderGlowRise
        wordmark={[
          "ARC & INT Studio"
        ]}
        introDelay={1.3}
      />

      <div id="home" data-webild-section="HeroGlassCube" data-webild-section-id="HeroGlassCube-1" data-section="home">
        <HeroGlassCube
          titleLines={[
            {
              text: "Built for"
            },
            {
              text: "permanence,"
            },
            {
              text: "shaped by light"
            }
          ]}
          primaryButton={{
            text: "Explore projects",
            href: "#shop"
          }}
          tag="Bespoke spaces"
          statement="Serene architecture and interior design."
          label="Architecture studio"
          description="ARC & INT Studio designs bespoke residential and commercial spaces of timeless calm."
          shape="cube"
          introDelay={1.3}
        />
      </div>

      <div id="about" data-webild-section="AboutGlowStatement" data-webild-section-id="AboutGlowStatement-1" data-section="about">
        <AboutGlowStatement
          tag="Philosophy"
          title="Design is the bridge between human emotion and structural permanence. Led by Principal Architect Caleb Hayes, our studio crafts bespoke residential and commercial spaces that breathe and endure."
          items={[
            {
              title: "150+ Built Projects",
              description: "Crafting landmark residential residences and commercial spaces with timeless minimalist precision."
            },
            {
              title: "Founding Leadership",
              description: "Principal Architect Caleb Hayes brings evocative craftsmanship to every architectural structure."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/small-juvenile-bedroom-arrangement_23-2151113806.jpg"
          imageAlt="Small and juvenile bedroom arrangement"
          primaryButton={{
            text: "Initiate Consultation",
            href: "#contact"
          }}
        />
      </div>

      <div id="shop" data-webild-section="GalleryGlassRail" data-webild-section-id="GalleryGlassRail-1" data-section="shop">
        <GalleryGlassRail
          tag="Portfolio"
          title="Selected works"
          description="A curated collection of bespoke residential residences, commercial spaces, and architectural interior transformations."
          items={[
            {
              title: "Modern Haven",
              meta: "Residential, 2025",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-kitchen-unit-builtin-appliances-matte-blue-cabinets_169016-69289.jpg",
              imageAlt: "Modern kitchen unit builtin appliances matte blue cabinets",
              href: "#contact"
            },
            {
              title: "Quietude Suite",
              meta: "Residential, 2025",
              imageSrc: "https://img.b2bpic.net/free-photo/bedroom-interior-design-zoom-calls_23-2149684488.jpg",
              imageAlt: "Bedroom interior design for zoom calls",
              href: "#contact"
            },
            {
              title: "Urban Flow Hub",
              meta: "Commercial, 2024",
              imageSrc: "https://img.b2bpic.net/free-vector/realistic-loft-interior_1284-19022.jpg",
              imageAlt: "Realistic Loft Interior",
              href: "#contact"
            },
            {
              title: "Stone & Light Suite",
              meta: "Interior, 2024",
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-minimal-interior-design_23-2151913233.jpg",
              imageAlt: "Elegant minimal interior design",
              href: "#contact"
            },
            {
              title: "The Atrium Entryway",
              meta: "Interior, 2024",
              imageSrc: "https://img.b2bpic.net/free-photo/decorative-design-gardening-natural-plant-tree_53876-14209.jpg",
              imageAlt: "Decorative Design Gardening Natural Plant Tree",
              href: "#contact"
            },
            {
              title: "Creative Core Office",
              meta: "Commercial, 2023",
              imageSrc: "https://img.b2bpic.net/free-photo/part-interior-kitchen-black-modern-minimalism_169016-20012.jpg",
              imageAlt: "kitchen faucet with herbs",
              href: "#contact"
            },
            {
              title: "Spa Bath Retreat",
              meta: "Interior, 2023",
              imageSrc: "https://img.b2bpic.net/free-photo/aesthetic-bathroom-home-decor_53876-133292.jpg",
              imageAlt: "Aesthetic bathroom home decor",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassQuotes" data-webild-section-id="TestimonialGlassQuotes-1" data-section="testimonial">
        <TestimonialGlassQuotes
          tag="Client Voices"
          title="Enduring spaces tailored to visionary lives"
          items={[
            {
              quote: "The team understood our aesthetic from the first consultation. Truly transformative work that redefined our daily living experience.",
              name: "Rachel Sullivan",
              role: "Tribeca Penthouse Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-businesswoman-working-city-use-notebook_1157-26451.jpg",
              imageAlt: "Elegant businesswoman working in a city and use the notebook"
            },
            {
              quote: "ARC & INT turned our historic brownstone into a warm, light-filled haven. Every material detail feels deliberate and serene.",
              name: "Ethan Reid",
              role: "Brooklyn Heights Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-man-with-check-list-items-hands-goes-holiday-with-his-dog-packs-suitcase_1258-314027.jpg",
              imageAlt: "Portrait of young man with check list of items in hands goes on holiday with his dog packs suitcase"
            },
            {
              quote: "Their mastery over natural light and organic textures converted our office space into an inspiring refuge for our team.",
              name: "Priya Shaw",
              role: "Commercial Client",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-businesswoman-with-notebook_23-2148692534.jpg",
              imageAlt: "Front view of businesswoman with notebook"
            },
            {
              quote: "From spatial proportions to custom joinery, their architectural vision surpassed every expectation we held for our coastal estate.",
              name: "James Ramirez",
              role: "Private Homeowner",
              imageSrc: "https://img.b2bpic.net/free-photo/thoughtful-businessman-with-crossed-arms-looking-away_23-2148112952.jpg",
              imageAlt: "Thoughtful businessman with crossed arms looking away"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCrossAccordion" data-webild-section-id="FaqCrossAccordion-1" data-section="faq">
        <FaqCrossAccordion
          tag="Questions"
          title="Design process"
          description="What to expect when working with ARC & INT Studio."
          items={[
            {
              title: "What is the typical project timeline?",
              description: "Architectural and interior design projects typically range from 6 to 18 months, depending on building scale, custom interior details, and municipal permit approvals."
            },
            {
              title: "Do you provide complete turnkey design services?",
              description: "Yes, we manage every phase from initial spatial planning and visualization to furniture procurement, custom millwork fabrication, and site administration."
            },
            {
              title: "How do we initiate a new design project?",
              description: "Begin by scheduling an initial consultation through our contact form. We will review your site requirements, architectural vision, and project goals."
            },
            {
              title: "Can you collaborate with external contractors?",
              description: "We regularly coordinate with structural engineers, general contractors, and specialized artisans to ensure precise execution of every architectural drawing."
            },
            {
              title: "Do you handle residential and commercial spaces?",
              description: "We specialize in bespoke luxury private residences, boutique commercial spaces, refined hospitality interiors, and full-scale architectural renovations."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactGlassForm" data-webild-section-id="ContactGlassForm-1" data-section="contact">
        <ContactGlassForm
          title="Start Your Project"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              placeholder: "Enter your full name"
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "hello@arcint.studio"
            },
            {
              name: "phone",
              label: "Phone Number",
              type: "tel",
              placeholder: "Your phone number"
            },
            {
              name: "message",
              label: "Project Details",
              type: "textarea",
              placeholder: "Describe your vision and timeline"
            }
          ]}
          buttonText="Book Consultation"
          successText="Thank you. Our team will contact you within two business days."
          imageSrc="https://img.b2bpic.net/free-photo/warm-light-sun-grungy-room_53876-129932.jpg"
          imageAlt="Warm light of the sun in a grungy room"
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
