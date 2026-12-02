import type { Metadata } from "next";
import { PortfolioView } from "../components/PortfolioView";

export const metadata: Metadata = {
  title: "DIV — Portfólio",
  description:
    "Produtos desenhados e desenvolvidos pela DIV de ponta a ponta: DIV Deck, Revê, Zeloclub, Zeloclub Care e Casa Giardino.",
};

export default function Page() {
  return <PortfolioView />;
}
