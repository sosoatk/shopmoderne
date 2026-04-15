import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, ShoppingCart, Truck, Shield, RotateCcw } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { useState } from "react";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-lg font-semibold">Produit introuvable</p>
        <Link to="/" className="text-primary hover:underline">Retour à l'accueil</Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <CartDrawer />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <Link to="/" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Retour aux produits
          </Link>
          <div className="grid gap-8 md:grid-cols-2">
            {/* Image */}
            <div className="overflow-hidden rounded-2xl bg-secondary/30">
              <img src={product.image} alt={product.name} className="aspect-square w-full object-cover" />
            </div>
            {/* Info */}
            <div className="flex flex-col justify-center">
              <p className="text-sm font-medium text-primary">{product.category}</p>
              <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating) ? "fill-primary text-primary" : "text-border"}`} />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">{product.rating} ({product.reviews} avis)</span>
              </div>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-bold">{product.price.toFixed(2)} €</span>
                {product.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">{product.originalPrice.toFixed(2)} €</span>
                )}
              </div>
              <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>
              <button
                onClick={() => addToCart(product)}
                className="mt-6 flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]"
              >
                <ShoppingCart className="h-4 w-4" /> Ajouter au panier
              </button>
              {/* Features */}
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { icon: Truck, label: "Livraison gratuite" },
                  { icon: Shield, label: "Garantie 2 ans" },
                  { icon: RotateCcw, label: "Retour 30 jours" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center">
                    <Icon className="h-5 w-5 text-primary" />
                    <span className="text-xs font-medium text-muted-foreground">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
