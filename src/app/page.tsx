"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroCentered from "@/components/sections/hero/HeroCentered";
import FeatureBento from "@/components/sections/feature/FeatureBento";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import PricingCardEight from "@/components/sections/pricing/PricingCardEight";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Brush, CheckCircle, Code, Palette, Rocket, Sparkles, Star, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="none"
      cardStyle="gradient-bordered"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Services", id: "services" },
            { name: "Portfolio", id: "portfolio" },
            { name: "Pricing", id: "pricing" },
            { name: "Contact", id: "contact" },
          ]}
          brandName="Zorgen Digital"
          button={{
            text: "Get Started",            href: "https://calendly.com/zorgen-digital"
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCentered
          title="Custom Website Design for Your Business"
          description="Transform your online presence with beautifully crafted, high-converting websites tailored to your brand. Professional design that drives results."
          background={{ variant: "sparkles-gradient" }}
          avatars={[
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/a-group-of-diverse-tech-professionals-an-1773068744377-4923fe54.png",              alt: "Zorgen Digital clients"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/professional-headshots-of-tech-industry--1773068744852-44a2d9b7.png",              alt: "Business leaders"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/diverse-group-of-software-engineers-and--1773068746928-d4a4ed16.png",              alt: "Design team"
            },
          ]}
          avatarText="Trusted by 50+ businesses worldwide"
          buttons={[
            {
              text: "Schedule Consultation",              href: "https://calendly.com/zorgen-digital"
            },
            {
              text: "View Our Work",              href: "#portfolio"
            },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureBento
          title="Comprehensive Website Design Services"
          description="From concept to launch, we handle every aspect of your custom website. Fully responsive, SEO-optimized, and built for conversions."
          tag="Our Services"
          tagIcon={Zap}
          features={[
            {
              title: "Custom Design",              description:
                "Unique, brand-aligned designs that make your business stand out from the competition",              bentoComponent: "reveal-icon",              icon: Palette,
            },
            {
              title: "Responsive Development",              description: "Flawless performance on desktop, tablet, and mobile devices",              bentoComponent: "reveal-icon",              icon: Code,
            },
            {
              title: "SEO Optimization",              description:
                "Built-in SEO best practices to help your site rank higher and attract more customers",              bentoComponent: "reveal-icon",              icon: Rocket,
            },
            {
              title: "Conversion Focused",              description:
                "Strategic design elements that guide visitors toward taking action",              bentoComponent: "reveal-icon",              icon: CheckCircle,
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
        />
      </div>

      <div id="portfolio" data-section="portfolio">
        <FeatureBorderGlow
          title="Why Choose Zorgen Digital"
          description="We combine stunning design with technical expertise to create websites that deliver real business results."
          tag="Why Us"
          tagIcon={Sparkles}
          features={[
            {
              icon: Brush,
              title: "Expert Designers",              description:
                "Our team brings years of experience in creating beautiful, functional websites"
            },
            {
              icon: Code,
              title: "Clean Code",              description: "Well-structured, maintainable code that performs flawlessly"
            },
            {
              icon: Rocket,
              title: "Fast Loading",              description: "Optimized for speed to keep visitors engaged and reduce bounce rates"
            },
            {
              icon: CheckCircle,
              title: "Fully Responsive",              description: "Perfect display on every device and screen size"
            },
            {
              icon: Zap,
              title: "SEO Ready",              description: "Built with search engines in mind from day one"
            },
            {
              icon: Sparkles,
              title: "Ongoing Support",              description: "We're here to help you maintain and grow your website"
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="Zorgen Digital completely transformed our online presence. Their team understood our vision and delivered a website that not only looks stunning but has significantly increased our customer inquiries. Highly professional and responsive throughout the entire process."
          rating={5}
          author="Sarah Mitchell, Owner of Mitchell & Associates"
          avatars={[
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/a-professional-headshot-of-a-tech-savvy--1773068745156-c17f6593.png",              alt: "Sarah Mitchell"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/a-professional-portrait-of-a-business-ex-1773068745225-d5cba50b.png",              alt: "James Harrison"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/a-diverse-professional-headshot-suitable-1773068745269-4ca2b054.png",              alt: "Emma Rodriguez"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/a-professional-product-manager-or-tech-s-1773068745178-30e8930d.png",              alt: "David Chen"
            },
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardEight
          title="Simple, Transparent Pricing"
          description="All projects include unlimited revisions until you're completely satisfied."
          tag="Pricing"
          tagIcon={Star}
          plans={[
            {
              id: "starter",              badge: "Popular",              badgeIcon: Sparkles,
              price: "$1,299",              subtitle: "Perfect for small businesses",              buttons: [
                {
                  text: "Get Started",                  href: "https://calendly.com/zorgen-digital"
                },
              ],
              features: [
                "Custom website design",                "Fully responsive",                "Up to 5 pages",                "SEO optimization",                "Mobile-friendly",                "Fast loading speeds"
              ],
            },
            {
              id: "professional",              badge: "Most Popular",              badgeIcon: Star,
              price: "$1,899",              subtitle: "For growing businesses",              buttons: [
                {
                  text: "Get Started",                  href: "https://calendly.com/zorgen-digital"
                },
                {
                  text: "Contact for Quote",                  href: "mailto:hello@zorgen.digital"
                },
              ],
              features: [
                "Everything in Starter",                "Up to 10 pages",                "E-commerce integration",                "Blog setup",                "Contact forms & CMS",                "Social media integration",                "Analytics setup"
              ],
            },
            {
              id: "enterprise",              badge: "Enterprise",              badgeIcon: Zap,
              price: "Custom",              subtitle: "For complex projects",              buttons: [
                {
                  text: "Schedule Call",                  href: "https://calendly.com/zorgen-digital"
                },
              ],
              features: [
                "Everything in Professional",                "Unlimited pages",                "Advanced integrations",                "Custom functionality",                "Dedicated support",                "Performance optimization",                "Maintenance & updates"
              ],
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          carouselMode="buttons"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get in Touch"
          title="Ready to Launch Your Custom Website?"
          description="Let's work together to create a website that represents your brand and drives real business results. Schedule a free consultation today."
          tagIcon={Rocket}
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email"
          buttonText="Schedule Consultation"
          termsText="We respect your privacy. We'll only contact you about your project."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Services",              items: [
                { label: "Custom Design", href: "#services" },
                { label: "Web Development", href: "#services" },
                { label: "SEO Optimization", href: "#services" },
                { label: "E-commerce", href: "#services" },
              ],
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#hero" },
                { label: "Our Portfolio", href: "#portfolio" },
                { label: "Contact", href: "#contact" },
                { label: "Testimonials", href: "#testimonials" },
              ],
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "https://zorgen.digital/privacy" },
                { label: "Terms of Service", href: "https://zorgen.digital/terms" },
                { label: "Cookie Policy", href: "https://zorgen.digital/cookies" },
              ],
            },
          ]}
          copyrightText="© 2024 Zorgen Digital. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}