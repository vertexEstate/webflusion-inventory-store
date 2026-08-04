import React from "react";
import { motion } from "framer-motion";
import { BriefcaseIcon, ShoppingBagIcon, BuildingIcon, HeartPulseIcon, GraduationCapIcon, UtensilsIcon, HardHatIcon, PlaneIcon, UserIcon, BrainCircuitIcon, BoxIcon } from "lucide-react";
import { categories } from "../data/inventory";
import { SectionHeading } from "./SectionHeading";
const iconMap: Record<string, BoxIcon> = {
  Business: BriefcaseIcon,
  Ecommerce: ShoppingBagIcon,
  'Real Estate': BuildingIcon,
  Healthcare: HeartPulseIcon,
  Education: GraduationCapIcon,
  Restaurant: UtensilsIcon,
  Construction: HardHatIcon,
  Travel: PlaneIcon,
  Portfolio: UserIcon,
  'AI SaaS': BrainCircuitIcon
};
export function Categories() {
  return <section id="categories" className="relative py-24">
      <div className="relative mx-auto max-w-wf px-6">
        <SectionHeading eyebrow="Explore by Category" title="Solutions for every industry" subtitle="From storefronts to SaaS — browse curated inventory tailored to your market." />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat, i) => {
          const Icon = iconMap[cat] ?? BriefcaseIcon;
          return <motion.button key={cat} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.4,
            delay: i * 0.04
          }} whileHover={{
            y: -4
          }} className="group flex flex-col items-start gap-4 rounded-2xl wf-glass p-5 text-left transition-all duration-300 hover:bg-white/[0.04] hover:shadow-[0_16px_50px_-20px_rgba(59,130,246,0.5)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-wfblue transition-colors group-hover:bg-wfblue/15 group-hover:text-wfcyan">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium text-white">{cat}</span>
              </motion.button>;
        })}
        </div>
      </div>
    </section>;
}