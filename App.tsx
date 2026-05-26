import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Programs from "../components/Programs";
import Trainers from "../components/Trainers";
import Pricing from "../components/Pricing";
import Location from "../components/Location";
import Footer from "../components/Footer";
import MembershipModal from "../components/MembershipModal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const openModal = (planName?: string) => {
    setSelectedPlan(planName || null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPlan(null);
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navbar onJoinNow={() => openModal()} />
      <Hero onJoinNow={() => openModal()} />
      <Programs />
      <Trainers />
      <Pricing onSelectPlan={openModal} />
      <Location />
      <Footer />
      
      {isModalOpen && (
        <MembershipModal 
          isOpen={isModalOpen} 
          onClose={closeModal}
          selectedPlan={selectedPlan}
        />
      )}
    </div>
  );
}

export default App;