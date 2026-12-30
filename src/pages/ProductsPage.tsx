import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Check, MessageSquarePlus, Phone, Search } from "lucide-react";
import { ProductEnquiryDialog } from "@/components/ProductEnquiryDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BUSINESS } from "@/data/business";
import { PRODUCTS, type ProductItem } from "@/data/products";

const CATEGORIES = [
  "All",
  "CCTV & Security",
  "Laptops & Computers",
  "Printers & Scanners",
  "Accessories & Storage",
] as const;

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const [selectedCategory, setSelectedCategory] = useState<string>(
    CATEGORIES.includes(initialCategory as (typeof CATEGORIES)[number]) ? initialCategory : "All"
  );
  const [query, setQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catOk = selectedCategory === "All" || p.category === selectedCategory;
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q));
      return catOk && searchOk;
    });
  }, [selectedCategory, query]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl bg-[#081A34] px-6 py-10 text-white sm:px-10">
        <Badge tone="gold">Sales &amp; Custom Configurations</Badge>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Products &amp; Hardware Solutions
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
          Browse our CCTV kits, business laptops, custom desktop builds, printers, and genuine
          upgrade parts. Request an instant quote with zero checkout friction.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Product categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              aria-pressed={selectedCategory === cat}
              className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#0875C9] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-[#081A34] hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <search className="relative w-full lg:w-80">
          <label htmlFor="product-search" className="visually-hidden">
            Search products
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <Input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search CCTV, SSD, laser printer..."
            className="pl-10"
          />
        </search>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <Card className="mt-10 p-10 text-center">
          <p className="text-base font-bold text-[#081A34]">No matching products found</p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search or call us directly at {BUSINESS.primaryPhone} for custom
            hardware sourcing.
          </p>
          <div className="mt-4">
            <Button variant="outline" onClick={() => { setQuery(""); handleCategoryChange("All"); }}>
              Reset Filters
            </Button>
          </div>
        </Card>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10] bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#081A34]/90 px-3 py-1 text-xs font-semibold text-[#FFC738]">
                  {product.badge}
                </span>
              </div>
              <CardContent className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#0875C9]">
                    {product.category}
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-[#081A34]">{product.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.summary}</p>
                  <ul className="mt-4 space-y-1.5">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="text-xs font-bold text-[#081A34]">{product.priceHint}</span>
                  <Button size="sm" onClick={() => setActiveProduct(product)}>
                    <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                    Enquire Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Direct Call Strip */}
      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#0875C9]/20 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-[#081A34]">
            Looking for bulk office systems or multi-camera site quotes?
          </h2>
          <p className="text-sm text-slate-600">
            Speak directly with {BUSINESS.proprietor} for tailored pricing and installation plans.
          </p>
        </div>
        <a
          href={`tel:+91${BUSINESS.primaryPhone}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FFC738] px-5 py-2.5 text-sm font-bold text-[#081A34] hover:bg-[#E0A81E]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {BUSINESS.primaryPhone}
        </a>
      </div>

      <ProductEnquiryDialog product={activeProduct} onClose={() => setActiveProduct(null)} />
    </div>
  );
}
