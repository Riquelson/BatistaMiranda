export interface NavItem {
  label: string;
  href: string;
}

export const navPrincipal: NavItem[] = [
  { label: "Atuação", href: "/atuacao" },
  { label: "Sobre", href: "/sobre" },
  { label: "Conteúdo Jurídico", href: "/blog" },
  { label: "Contato", href: "/contato" },
];

export const navCtaPrincipal: NavItem = { label: "Fale com o escritório", href: "/contato" };
