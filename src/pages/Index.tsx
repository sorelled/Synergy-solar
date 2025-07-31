import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      {/* TODO: Add Products, Contact sections */}
    </div>
  );
};

export default Index;
