import {
  DescriptionSection,
  FeaturesSection,
  HeroSection,
  HowItWorksSection,
  LandingHeader,
  RedirectIfAuthenticated,
  StartTodaySection,
  VisitorExperienceSection,
} from "@/components";

const Home = () => {
  return (
    <>
      <RedirectIfAuthenticated />
      <LandingHeader />
      <HeroSection />
      <DescriptionSection />
      <FeaturesSection />
      <HowItWorksSection />
      <VisitorExperienceSection />
      <StartTodaySection />
    </>
  );
};

export default Home;
