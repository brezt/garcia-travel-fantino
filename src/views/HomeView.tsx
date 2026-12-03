import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import BookingBar from "@/components/sections/BookingBar";
import FeaturedPromotion from "@/components/sections/FeaturedPromotion";
import Benefits from "@/components/sections/Benefits";
import Destinations from "@/components/sections/Destinations";
import Packages from "@/components/sections/Packages";
import Experience from "@/components/sections/Experience";
import MissionVisionValues from "@/components/sections/MissionVisionValues";
import Testimonials from "@/components/sections/Testimonials";
import ContactForm from "@/components/sections/ContactForm";
import CTA from "@/components/sections/CTA";
import PromotionsGrid from "@/components/sections/PromotionsGrid";
import LatestPosts from "@/components/sections/LatestPosts";
import { getActivePackages, getDestinations, getPosts, getTestimonials } from "@/lib/cms";
import { getHomeJsonLd } from "@/lib/structured-data";
import { getGoogleReviews } from "@/lib/google-reviews";
import type { Locale } from "@/i18n/config";

/** Portada (/ y /en). */
export default async function HomeView({ locale }: { locale: Locale }) {
  const [activePackages, destinations, testimonials, posts, googleReviews] = await Promise.all([
    getActivePackages(locale),
    getDestinations(locale),
    getTestimonials(locale),
    getPosts(3, locale),
    getGoogleReviews(locale),
  ]);
  const featured = activePackages.find((travelPackage) => travelPackage.featured);
  const otherPromotions = activePackages.filter((travelPackage) => travelPackage !== featured);

  return (
    <main className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getHomeJsonLd([...activePackages, ...destinations], locale)),
        }}
      />
      <Header locale={locale} />
      <Hero locale={locale} />
      <BookingBar locale={locale} />
      {featured ? <FeaturedPromotion promo={featured} locale={locale} /> : null}
      <PromotionsGrid promotions={otherPromotions} locale={locale} />
      <Benefits locale={locale} />
      <Destinations locale={locale} />
      <Experience locale={locale} />
      <MissionVisionValues locale={locale} />
      <Packages locale={locale} />
      <Testimonials testimonials={testimonials} google={googleReviews} locale={locale} />
      <CTA locale={locale} />
      <LatestPosts posts={posts} locale={locale} />
      <ContactForm locale={locale} />
      <Footer locale={locale} />
    </main>
  );
}
