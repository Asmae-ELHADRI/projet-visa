"use client";

import { ExpandableTabs } from "@/components/ui/expandable-tabs";
import { Home, User, Settings } from "lucide-react";
import styled from './Home.module.css';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import NavBar from "@/components/ui/NavBar";
import HeroAnimatedDemo from "@/components/ui/hero";
import StepSection from "@/components/steps-section";

function HomePage() {

    const tabs = [
        { title: "Home",  url: "/profile", icon: Home },
        // { type: "separator" },
        { title: "Profile", url: "/profile", icon: User },
        { title: "Settings",  url: "/profile", icon: Settings },
    ];

    const handleTabChange = (index: number | null) => {
        console.log("Selected tab index:", index);
        const navigate = (url: string) => {
          window.location.href = url;
        };
        if (index !== null) {
          navigate(tabs[index].url);
        }        
    };

    const items=[
      { name: "Home", url: "/home", icon: Home },
      { name: "Profile", url: "/profile", icon: User },
      { name: "Settings", url: "/settings", icon: Settings },
    ];

  return (
    <div>
      <div>
        <HeroAnimatedDemo />
      </div>
      <div>
        <div className={styled['navbar-container']}>
            <div className={styled.containerr}>
              <ExpandableTabs tabs={tabs} onChange={handleTabChange} />
              <LanguageSwitcher />
          </div>
        </div>
        <div className={styled.navbar}>
            <NavBar items={items}/>
            <div className={styled.langes}>
              <LanguageSwitcher />
            </div>
        </div>
      </div>
      <div>
        <StepSection />
      </div>
    </div>
  );
}
export default HomePage;