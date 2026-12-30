import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  CalendarCheck,
  Camera,
  Clock,
  Cpu,
  Laptop,
  Printer,
  RefreshCw,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { api, ApiError, type ServiceCategory } from "@/lib/api";

const ICON_MAP: Record<string, typeof Camera> = {
  Camera,
  Laptop,
  Printer,
  Cpu,
};

export function ServicesPage() {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadServices = () => {
    setLoading(true);
    setError(null);
    api
      .getServices()
      .then((data) => setCategories(data))
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : "Could not load services catalog.")
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadServices();
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl bg-[#081A34] px-6 py-10 text-white sm:px-10">
        <Badge tone="gold">Workshop &amp; Onsite Technical Support</Badge>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Professional Technical Services
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
          Choose a service below to check live appointment slots in Penamaluru, Vijayawada and
          receive an instant booking reference.
        </p>
      </div>

      {loading && (
        <div className="mt-10 space-y-6">
          {[1, 2].map((n) => (
            <div key={n} className="h-52 animate-pulse rounded-2xl bg-slate-200/70" />
          ))}
        </div>
      )}

      {error && !loading && (
        <Card className="mt-10 border-red-200 bg-red-50 p-6 text-red-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-red-600" aria-hidden="true" />
              <p className="text-sm font-medium">{error}</p>
            </div>
            <Button variant="outline" onClick={loadServices}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Retry
            </Button>
          </div>
        </Card>
      )}

      {!loading && !error && (
        <div className="mt-10 space-y-12">
          {categories.map((cat) => {
            const Icon = ICON_MAP[cat.icon_name] || Wrench;
            return (
              <section key={cat.id} aria-labelledby={`cat-${cat.slug}`}>
                <div className="flex items-start gap-3 border-b border-slate-200 pb-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0875C9]/10 text-[#0875C9]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 id={`cat-${cat.slug}`} className="text-2xl font-extrabold text-[#081A34]">
                      {cat.name}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">{cat.description}</p>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {cat.services.map((srv) => (
                    <Card key={srv.id} className="flex flex-col justify-between">
                      <CardContent className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge tone="blue">{srv.service_mode}</Badge>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {srv.estimated_duration}
                          </span>
                        </div>
                        <h3 className="mt-3 text-lg font-bold text-[#081A34]">{srv.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {srv.short_description}
                        </p>
                      </CardContent>
                      <div className="flex items-center justify-end gap-3 border-t border-slate-100 px-6 py-4">
                        <Link
                          to={`/book-service?serviceId=${srv.id}`}
                          className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[#FFC738] px-4 py-2 text-sm font-bold text-[#081A34] transition-colors hover:bg-[#E0A81E]"
                        >
                          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                          Book Service
                        </Link>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
