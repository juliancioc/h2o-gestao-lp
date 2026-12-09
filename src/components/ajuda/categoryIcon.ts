import {
  BookOpen,
  Calculator,
  Droplets,
  MessageCircle,
  Package,
  Rocket,
  ShoppingCart,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";

/** Ícone de cada categoria da central de ajuda (slug do ajuda.json). */
const icons: Record<string, LucideIcon> = {
  "primeiros-passos": Rocket,
  vendas: ShoppingCart,
  clientes: Users,
  entregas: Truck,
  vasilhames: Droplets,
  estoque: Package,
  financeiro: Calculator,
  whatsapp: MessageCircle,
};

export const helpCategoryIcon = (slug?: string): LucideIcon =>
  (slug && icons[slug]) || BookOpen;
