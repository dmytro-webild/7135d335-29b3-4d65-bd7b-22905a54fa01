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
import { AlertCircle, Award, BarChart3, CheckCircle, CreditCard, GitBranch, Lock, Mail, MessageSquare, Shield, Sparkles, Star, Users, Zap } from "lucide-react";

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
            { name: "Features", id: "features" },
            { name: "Pricing", id: "pricing" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Docs", id: "https://docs.example.com" },
          ]}
          brandName="DevFlow"
          button={{
            text: "Start Building",            href: "https://app.devflow.io/signup"
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCentered
          title="Build Faster with DevFlow"
          description="The collaborative SaaS platform designed for modern development teams. Deploy, monitor, and scale your applications with ease."
          background={{ variant: "sparkles-gradient" }}
          avatars={[
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/a-group-of-diverse-tech-professionals-an-1773068744377-4923fe54.png",              alt: "DevFlow users"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/professional-headshots-of-tech-industry--1773068744852-44a2d9b7.png",              alt: "Tech leaders"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/diverse-group-of-software-engineers-and--1773068746928-d4a4ed16.png",              alt: "Development team"
            },
          ]}
          avatarText="Trusted by 5000+ developers worldwide"
          buttons={[
            {
              text: "Start Free Trial",              href: "https://app.devflow.io/signup"
            },
            {
              text: "View Documentation",              href: "#features"
            },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureBento
          title="Powerful Features for Development Teams"
          description="Everything you need to build, deploy, and scale modern applications with confidence."
          tag="Features"
          tagIcon={Zap}
          features={[
            {
              title: "Real-time Analytics",              description:
                "Monitor application performance with comprehensive metrics and insights",              bentoComponent: "animated-bar-chart"
            },
            {
              title: "Global Deployment",              description: "Deploy to 50+ regions worldwide with zero downtime",              bentoComponent: "globe"
            },
            {
              title: "Team Collaboration",              description:
                "Work seamlessly with your team using integrated communication tools",              bentoComponent: "icon-info-cards",              items: [
                { icon: Users, label: "Team Members", value: "Unlimited" },
                { icon: MessageSquare, label: "Comments", value: "Real-time" },
                { icon: GitBranch, label: "Git Integration", value: "Native" },
              ],
            },
            {
              title: "API Performance",              description:
                "Lightning-fast API responses with intelligent caching",              bentoComponent: "line-chart"
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
        />
      </div>

      <div id="advanced-features" data-section="advanced-features">
        <FeatureBorderGlow
          title="Enterprise-Grade Security & Reliability"
          description="Trust your infrastructure with enterprise-level security, compliance, and uptime guarantees."
          tag="Security"
          tagIcon={Shield}
          features={[
            {
              icon: Lock,
              title: "End-to-End Encryption",              description:
                "Military-grade encryption for all data in transit and at rest"
            },
            {
              icon: CheckCircle,
              title: "99.99% Uptime SLA",              description: "Industry-leading uptime guarantee with automatic failover"
            },
            {
              icon: Award,
              title: "SOC 2 Certified",              description: "Complete compliance with SOC 2 Type II standards"
            },
            {
              icon: AlertCircle,
              title: "Real-time Monitoring",              description: "Continuous monitoring with instant alert notifications"
            },
            {
              icon: BarChart3,
              title: "Detailed Auditing",              description: "Complete audit logs for compliance and accountability"
            },
            {
              icon: Zap,
              title: "DDoS Protection",              description: "Advanced protection against distributed attacks"
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="DevFlow transformed how our team deploys and manages applications. The intuitive interface combined with powerful features has cut our deployment time by 60%. It's become an indispensable part of our development workflow."
          rating={5}
          author="Alex Chen, VP Engineering at TechCorp"
          avatars={[
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/a-professional-headshot-of-a-tech-savvy--1773068745156-c17f6593.png",              alt: "Alex Chen"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/a-professional-portrait-of-a-business-ex-1773068745225-d5cba50b.png",              alt: "Sarah Williams"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/a-diverse-professional-headshot-suitable-1773068745269-4ca2b054.png",              alt: "Michael Rodriguez"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiCJeN1jB7BPr6paJpl7rL6JWW/a-professional-product-manager-or-tech-s-1773068745178-30e8930d.png",              alt: "Emma Johnson"
            },
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardEight
          title="Transparent, Scalable Pricing"
          description="Choose the perfect plan for your team. All plans include 14-day free trial, no credit card required."
          tag="Pricing"
          tagIcon={CreditCard}
          plans={[
            {
              id: "starter",              badge: "Popular",              badgeIcon: Sparkles,
              price: "$99/mo",              subtitle: "Perfect for small teams",              buttons: [
                {
                  text: "Start Free Trial",                  href: "https://app.devflow.io/signup?plan=starter"
                },
              ],
              features: [
                "Up to 5 team members",                "50GB storage",                "Basic analytics",                "Email support",                "Git integration",                "5 deployments per day"
              ],
            },
            {
              id: "professional",              badge: "Most Popular",              badgeIcon: Star,
              price: "$299/mo",              subtitle: "Best for growing teams",              buttons: [
                {
                  text: "Start Free Trial",                  href: "https://app.devflow.io/signup?plan=professional"
                },
                {
                  text: "Contact Sales",                  href: "mailto:sales@devflow.io"
                },
              ],
              features: [
                "Up to 25 team members",                "500GB storage",                "Advanced analytics",                "Priority support",                "Git integration",                "Unlimited deployments",                "Custom domains",                "API access"
              ],
            },
            {
              id: "enterprise",              badge: "Enterprise",              badgeIcon: Zap,
              price: "Custom",              subtitle: "For large organizations",              buttons: [
                {
                  text: "Contact Sales",                  href: "mailto:enterprise@devflow.io"
                },
              ],
              features: [
                "Unlimited team members",                "Unlimited storage",                "Custom analytics",                "24/7 phone support",                "Dedicated account manager",                "SSO & SAML",                "On-premise option",                "SLA guarantee"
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
          tag="Newsletter"
          title="Stay Updated with Latest Features"
          description="Get weekly updates on new features, performance improvements, and best practices for modern development."
          tagIcon={Mail}
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="We respect your privacy. Unsubscribe at any time from our newsletter."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Product",              items: [
                { label: "Features", href: "#features" },
                { label: "Pricing", href: "#pricing" },
                { label: "Security", href: "#advanced-features" },
                { label: "Roadmap", href: "https://roadmap.devflow.io" },
              ],
            },
            {
              title: "Resources",              items: [
                { label: "Documentation", href: "https://docs.devflow.io" },
                { label: "API Reference", href: "https://api.devflow.io" },
                { label: "Blog", href: "https://blog.devflow.io" },
                { label: "Status", href: "https://status.devflow.io" },
              ],
            },
            {
              title: "Company",              items: [
                { label: "About", href: "https://devflow.io/about" },
                { label: "Contact", href: "mailto:hello@devflow.io" },
                { label: "Privacy Policy", href: "https://devflow.io/privacy" },
                {
                  label: "Terms of Service",                  href: "https://devflow.io/terms"
                },
              ],
            },
          ]}
          copyrightText="© 2024 DevFlow. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}
