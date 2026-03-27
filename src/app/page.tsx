"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="mediumSizeLargeTitles"
        background="noise"
        cardStyle="glass-depth"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Shop",
          id: "/shop",
        },
        {
          name: "About Us",
          id: "/about",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Sweet Temptation"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="Unleash Your Confidence"
      description="Luxury lingerie designed to make you feel irresistible."
      buttons={[
        {
          text: "Shop Now",
          href: "/shop",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/a-stunning-high-fashion-portrait-of-a-mo-1774629440149-6c7c8a76.png?_wi=1"
      showDimOverlay={true}
    />
  </div>

  <div id="featured-products" data-section="featured-products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="one-large-left-three-stacked-right"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Lace Dream Set",
          price: "$89",
          variant: "Black",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/front-view-of-an-intricate-red-lace-ling-1774629382969-627ed8ba.png?_wi=1",
        },
        {
          id: "p2",
          name: "Silk Embrace Bodysuit",
          price: "$110",
          variant: "Blush",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/back-view-of-a-detailed-lace-bodysuit-hi-1774629384746-8ed1cb88.png?_wi=1",
        },
        {
          id: "p3",
          name: "Everyday Comfort Bra",
          price: "$65",
          variant: "Nude",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/close-up-of-premium-soft-stretchy-lace-f-1774629383235-dcbdec49.png",
        },
      ]}
      title="Our Signature Collections"
      description="Discover pieces designed for comfort and allure."
    />
  </div>

  <div id="about-us" data-section="about-us">
      <MediaAbout
      useInvertedBackground={false}
      title="Confidence in Every Stitch"
      description="At Sweet Temptation, we believe lingerie is more than apparel—it's a celebration of you. Designed to empower and inspire self-love, our collections reflect the beauty that lies within every woman."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/a-soft-focus-intimate-aesthetic-shot-sym-1774629384405-017dc822.png?_wi=1"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "@sarahj",
          testimonial: "The fit is absolutely perfect, I feel so empowered!",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/close-up-detail-of-luxury-lace-lingerie--1774629384594-1ec4a327.png?_wi=1",
        },
        {
          id: "2",
          name: "Elena R.",
          handle: "@elena",
          testimonial: "Finally found lingerie that is both sexy and comfortable.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/close-up-detail-of-luxury-lace-lingerie--1774629384594-1ec4a327.png?_wi=2",
        },
        {
          id: "3",
          name: "Mia L.",
          handle: "@mial",
          testimonial: "The quality is unmatched. Truly luxury at its best.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/close-up-detail-of-luxury-lace-lingerie--1774629384594-1ec4a327.png?_wi=3",
        },
        {
          id: "4",
          name: "Chloe T.",
          handle: "@chloet",
          testimonial: "My new favorite brand. Self-love starts here.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/close-up-detail-of-luxury-lace-lingerie--1774629384594-1ec4a327.png?_wi=4",
        },
        {
          id: "5",
          name: "Sophie K.",
          handle: "@sophiek",
          testimonial: "Absolutely divine craftsmanship, felt beautiful wearing it.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/close-up-detail-of-luxury-lace-lingerie--1774629384594-1ec4a327.png?_wi=5",
        },
      ]}
      title="Loved by You"
      description="Hear what our empowered community says about their Sweet Temptation favorites."
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Editorial & Insights"
      description="Read more about our design philosophy and self-love journey."
      blogs={[
        {
          id: "b1",
          category: "Lifestyle",
          title: "The Art of Elegance",
          excerpt: "How to choose pieces that reflect your inner confidence.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/front-view-of-an-intricate-red-lace-ling-1774629382969-627ed8ba.png?_wi=2",
          authorName: "Sweet Temptation Team",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/portrait-of-a-woman-wearing-a-robe-smili-1774629434394-0b6e9c7a.png",
          date: "March 2025",
        },
        {
          id: "b2",
          category: "Guide",
          title: "Choosing Your Fit",
          excerpt: "A professional guide to finding your perfect lace set.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/back-view-of-a-detailed-lace-bodysuit-hi-1774629384746-8ed1cb88.png?_wi=2",
          authorName: "Sweet Temptation Team",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/portrait-of-a-woman-wearing-a-robe-smili-1774629434394-0b6e9c7a.png",
          date: "March 2025",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/a-stunning-high-fashion-portrait-of-a-mo-1774629440149-6c7c8a76.png?_wi=2"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "Bras",
              href: "/shop",
            },
            {
              label: "Sets",
              href: "/shop",
            },
          ],
        },
        {
          title: "Help",
          items: [
            {
              label: "FAQ",
              href: "/faq",
            },
            {
              label: "Contact",
              href: "/contact",
            },
          ],
        },
      ]}
      logoText="Sweet Temptation"
      copyrightText="© 2025 Sweet Temptation Intimates"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
