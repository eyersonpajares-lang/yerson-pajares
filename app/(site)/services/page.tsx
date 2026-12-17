import type { Metadata } from "next";
import { ServicesClient } from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Consulting in Project Controls, Planning & Scheduling (Primavera P6, recovery plans, progress control) and in implementing AI for project management.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
