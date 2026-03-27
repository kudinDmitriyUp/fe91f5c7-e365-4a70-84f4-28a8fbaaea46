"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterMedia from '@/components/sections/footer/FooterMedia';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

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
      button={{
        text: "Contact Us",
        href: "/contact",
      }}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Our Heritage"
      description="Born from a passion for beauty and self-expression, we strive to bring luxury to every day."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/a-soft-focus-intimate-aesthetic-shot-sym-1774629384405-017dc822.png?_wi=2"
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Community Voices"
      description="Stories from women who embody elegance."
      showRating={true}
      testimonials={[
        {
          id: "t1",
          name: "Anna S.",
          handle: "@anna",
          testimonial: "Absolutely stunning pieces, very comfortable.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/portrait-of-a-woman-wearing-a-robe-smili-1774629434394-0b6e9c7a.png?_wi=1",
        },
        {
          id: "t2",
          name: "Beth R.",
          handle: "@beth",
          testimonial: "The quality is simply superior.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/portrait-of-a-woman-wearing-a-robe-smili-1774629434394-0b6e9c7a.png?_wi=2",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/a-stunning-high-fashion-portrait-of-a-mo-1774629440149-6c7c8a76.png?_wi=5"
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
