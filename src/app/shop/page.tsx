"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';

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

  <div id="product" data-section="product">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      title="Our Full Collection"
      description="Exquisite pieces tailored for every silhouette."
      products={[
        {
          id: "shop1",
          brand: "Sweet Temptation",
          name: "Midnight Lace Bra",
          price: "$89",
          rating: 5,
          reviewCount: "12",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/front-view-of-an-intricate-red-lace-ling-1774629382969-627ed8ba.png?_wi=3",
        },
        {
          id: "shop2",
          brand: "Sweet Temptation",
          name: "Blush Silk Panty",
          price: "$45",
          rating: 5,
          reviewCount: "8",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/back-view-of-a-detailed-lace-bodysuit-hi-1774629384746-8ed1cb88.png?_wi=3",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Assistance"
      title="Need Help Finding Your Size?"
      description="Our experts are here to help you select the perfect piece."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/a-stunning-high-fashion-portrait-of-a-mo-1774629440149-6c7c8a76.png?_wi=3"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AJb0zJP2EWyuYlH5wmRP5jjTA5/a-stunning-high-fashion-portrait-of-a-mo-1774629440149-6c7c8a76.png?_wi=4"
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
