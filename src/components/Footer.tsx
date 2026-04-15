import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="border-t bg-secondary/30">
    <div className="container mx-auto grid gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <h3 className="flex items-center gap-2 text-lg font-bold">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-sm font-black text-primary-foreground">S</span>
          ShopModerne
        </h3>
        <p className="mt-3 text-sm text-muted-foreground">
          Votre destination shopping pour des produits premium, livrés avec style.
        </p>
      </div>
      <div>
        <h4 className="font-semibold">Liens utiles</h4>
        <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
          <li><a href="#" className="hover:text-foreground">À propos</a></li>
          <li><a href="#" className="hover:text-foreground">Livraison</a></li>
          <li><a href="#" className="hover:text-foreground">Retours</a></li>
          <li><a href="#" className="hover:text-foreground">FAQ</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold">Catégories</h4>
        <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
          <li><a href="#" className="hover:text-foreground">Électronique</a></li>
          <li><a href="#" className="hover:text-foreground">Mode</a></li>
          <li><a href="#" className="hover:text-foreground">Maison</a></li>
          <li><a href="#" className="hover:text-foreground">Sport</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold">Contact</h4>
        <ul className="mt-3 flex flex-col gap-3 text-sm text-muted-foreground">
          <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> contact@shopmoderne.fr</li>
          <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +33 1 23 45 67 89</li>
          <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Paris, France</li>
        </ul>
      </div>
    </div>
    <div className="border-t py-4 text-center text-xs text-muted-foreground">
      © 2026 ShopModerne. Tous droits réservés.
    </div>
  </footer>
);

export default Footer;
