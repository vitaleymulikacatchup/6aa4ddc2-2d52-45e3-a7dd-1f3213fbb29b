"use client";

import { Heart, Home, Mail, Star, PawPrint } from "lucide-react";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroBillboardRotatedCarousel from "@/components/sections/hero/HeroBillboardRotatedCarousel";
import TextAbout from "@/components/sections/about/TextAbout";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import FeatureCardThree from "@/components/sections/feature/featureCardThree/FeatureCardThree";
import TestimonialCardOne from "@/components/sections/testimonial/TestimonialCardOne";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="smallMedium"
      sizing="largeSmall"
      background="blurBottom"
      cardStyle="glass-depth"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="PawsHome"
          navItems={[
            { name: "About", id: "about" },
            { name: "Pets", id: "pets" },
            { name: "Services", id: "services" },
            { name: "Contact", id: "contact" },
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="Give a Pet a Loving Home"
          description="Discover your perfect companion at PawsHome. Browse our available animals and start your adoption journey today. Every pet deserves a family."
          tag="Find Your Friend"
          tagIcon={Heart}
          tagAnimation="slide-up"
          buttons={[
            { text: "Browse Pets", href: "#pets" },
            { text: "Learn More", href: "#about" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "plain" }}
          carouselItems={[
            {
              id: "1",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-shot-two-young-golden-retrievers_181624-27654.jpg",              imageAlt: "Golden Retriever"},
            {
              id: "2",              imageSrc: "http://img.b2bpic.net/free-photo/cheerful-pretty-girl-with-cat-ears-diamonds-head-posing-taking-selfie-showing-peace-enjoying-party-wearing-black-dress-has-beautiful-blue-eyes-long-wavy-hair_197531-2604.jpg",              imageAlt: "Black cat"},
            {
              id: "3",              imageSrc: "http://img.b2bpic.net/free-photo/woman-walking-autumn-park-happy_1303-2607.jpg",              imageAlt: "Beagle puppy"},
            {
              id: "4",              imageSrc: "http://img.b2bpic.net/free-vector/fox-leaves-wreath_1191-467.jpg",              imageAlt: "Orange tabby cat"},
            {
              id: "5",              imageSrc: "http://img.b2bpic.net/free-photo/shot-cute-brown-rabbit-sitting-grass-covered-field_181624-24121.jpg",              imageAlt: "Rabbit"},
            {
              id: "6",              imageSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-with-cute-chihuahua-dog_23-2150264970.jpg",              imageAlt: "Shelter dogs playing"},
          ]}
          autoPlay={true}
          autoPlayInterval={4000}
          ariaLabel="Hero section with featured pets carousel"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="Our Mission"
          tagIcon={Home}
          tagAnimation="slide-up"
          title="We believe every animal deserves a safe, loving home and a second chance at happiness"
          buttons={[
            { text: "Our Story", href: "#" },
            { text: "Adopt Now", href: "#pets" },
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
          ariaLabel="About PawsHome shelter"
        />
      </div>

      <div id="pets" data-section="pets">
        <ProductCardOne
          title="Available Pets"
          description="Meet the wonderful animals waiting for their forever homes. Each pet has a unique personality and lots of love to give."
          tag="Ready for Adoption"
          tagIcon={PawPrint}
          tagAnimation="slide-up"
          buttons={[{ text: "View All", href: "#" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
          products={[
            {
              id: "1",              name: "Max",              price: "Golden Retriever, 3 yrs",              imageSrc: "http://img.b2bpic.net/free-photo/cute-teenage-girl-with-dog-pet-girl-playing-with-her-pet-dog-home_169016-68086.jpg",              imageAlt: "Max the Golden Retriever"},
            {
              id: "2",              name: "Luna",              price: "Black Labrador, 2 yrs",              imageSrc: "http://img.b2bpic.net/free-photo/selective-focus-shot-black-puppy-staring_181624-45044.jpg",              imageAlt: "Luna the Labrador"},
            {
              id: "3",              name: "Whiskers",              price: "Tabby Cat, 1 yr",              imageSrc: "http://img.b2bpic.net/free-photo/italian-greyhound-sweater_23-2151995680.jpg",              imageAlt: "Whiskers the cat"},
          ]}
          gridVariant="three-columns-all-equal-width"
          carouselMode="buttons"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardThree
          title="Our Services & Support"
          description="We provide comprehensive care and support throughout your adoption journey and beyond."
          tag="What We Offer"
          tagIcon={Heart}
          tagAnimation="slide-up"
          buttons={[{ text: "Contact Us", href: "#contact" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          features={[
            {
              id: "01",              title: "Pet Adoption",              description: "Browse and adopt from our selection of loving animals. We help match you with your perfect companion.",              imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-cute-rescue-dog-shelter_23-2148682964.jpg",              imageAlt: "Adoption service"},
            {
              id: "02",              title: "Medical Care",              description: "Professional veterinary services ensuring all our animals are healthy and ready for adoption.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-doctor-checking-cute-dog_23-2149271862.jpg",              imageAlt: "Medical care service"},
            {
              id: "03",              title: "Training & Support",              description: "Expert guidance and training resources to help your new pet adjust to their forever home.",              imageSrc: "http://img.b2bpic.net/free-photo/young-smiling-girl-with-happy-happy-expression-plays-with-her-beloved-dog_146671-19636.jpg",              imageAlt: "Training service"},
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Happy Adoptions"
          description="Read stories from families who found their perfect companions at PawsHome"
          tag="Success Stories"
          tagIcon={Star}
          tagAnimation="slide-up"
          buttonAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
          gridVariant="uniform-all-items-equal"
          testimonials={[
            {
              id: "1",              name: "Sarah Miller",              role: "Pet Owner",              company: "Boston, MA",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/woman-with-bulldog-sitting-cafe_1303-13775.jpg",              imageAlt: "Sarah with her adopted dog"},
            {
              id: "2",              name: "James Chen",              role: "Cat Adopter",              company: "San Francisco, CA",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-blurry-woman-with-cat_23-2148949412.jpg",              imageAlt: "James with his adopted cat"},
            {
              id: "3",              name: "Emily Rodriguez",              role: "New Pet Parent",              company: "Austin, TX",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-blonde-girl-walking-playing-with-beagle-dog-park_176420-6461.jpg",              imageAlt: "Emily with her new puppy"},
            {
              id: "4",              name: "David Thompson",              role: "Volunteer",              company: "Seattle, WA",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/woman-playing-with-cure-rescue-dogs-shelter_23-2148682967.jpg",              imageAlt: "David at the shelter"},
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get Involved"
          tagIcon={Mail}
          tagAnimation="slide-up"
          title="Ready to Find Your Perfect Pet?"
          description="Contact PawsHome today to learn more about our animals, adoption process, or volunteer opportunities. We're here to help you make the perfect match."
          buttons={[
            { text: "Contact Us", href: "mailto:info@pawshome.org" },
            { text: "Schedule Visit", href: "#" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          ariaLabel="Contact section"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Explore",              items: [
                { label: "Available Pets", href: "#pets" },
                { label: "Services", href: "#services" },
                { label: "About Us", href: "#about" },
              ],
            },
            {
              title: "Get Involved",              items: [
                { label: "Adopt", href: "#" },
                { label: "Volunteer", href: "#" },
                { label: "Donate", href: "#" },
              ],
            },
            {
              title: "Support",              items: [
                { label: "FAQ", href: "#" },
                { label: "Contact", href: "#contact" },
                { label: "Help", href: "#" },
              ],
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Code of Conduct", href: "#" },
              ],
            },
          ]}
          bottomLeftText="© 2025 PawsHome Pet Shelter. All rights reserved."
          bottomRightText="Made with ❤️ for animals"
        />
      </div>
    </ThemeProvider>
  );
}
