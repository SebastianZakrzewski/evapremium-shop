"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ChevronDown, Loader2 } from "lucide-react";
import { useBrands } from "@/features/brands/hooks/useBrands";
import { buildConfiguratorEntryUrl } from "@/features/car-configurator/utils/buildConfiguratorEntryUrl";
import { useQuickSearchCatalog } from "@/features/vehicle-catalog/hooks/useQuickSearchCatalog";
import { enrichCarContextFromTemplates } from "@/features/vehicle-catalog/utils/enrichCarContextFromTemplates";
import { formatBrandDisplayName } from "@/shared/vehicle/displayLabels";
import ShopSectionHeading from "@/components/ui/shop-section-heading";
import { FormOverlineLabel } from "@/components/ui/form-overline-label";

export default function QuickSearchBar() {
  const router = useRouter();
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [selectedModelFamilyKey, setSelectedModelFamilyKey] = useState<string>("");

  const { brands, isLoading: brandsLoading } = useBrands();

  const selectedBrandKey = useMemo(() => {
    if (!selectedBrand) return "";
    return brands.find((brand) => brand.name === selectedBrand)?.key ?? "";
  }, [brands, selectedBrand]);

  const { models, templates, isLoading: modelsLoading } = useQuickSearchCatalog(
    selectedBrandKey,
    selectedModelFamilyKey,
  );

  const selectedModelCatalogName = useMemo(
    () => models.find((model) => model.key === selectedModelFamilyKey)?.name
      ?? selectedModelFamilyKey,
    [models, selectedModelFamilyKey],
  );

  useEffect(() => {
    if (selectedBrand) {
      setSelectedModelFamilyKey("");
    }
  }, [selectedBrand]);

  const handleSearch = () => {
    if (!selectedBrand) return;

    if (!selectedModelFamilyKey) {
      router.push(buildConfiguratorEntryUrl({ brand: selectedBrand }));
      return;
    }

    const enrichment = enrichCarContextFromTemplates(templates);

    router.push(
      buildConfiguratorEntryUrl({
        brand: selectedBrand,
        model: selectedModelCatalogName,
        generation: enrichment.generation,
        bodyType: enrichment.bodyType,
      }),
    );
  };

  const handleClearFilters = () => {
    setSelectedBrand("");
    setSelectedModelFamilyKey("");
  };

  const hasFilters = selectedBrand || selectedModelFamilyKey;

  return (
    <section
      id="quick-search"
      className="relative w-full bg-shop pt-7 pb-14 md:pt-9 md:pb-16"
      role="region"
      aria-label="Wyszukiwarka dywaników - wybierz markę i model samochodu"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <ShopSectionHeading
          className="mb-4 md:mb-5"
          kicker="Dobór"
          title="Dobierz dywaniki w 15 sekund"
          description="Wybierz markę i model, a my dopasujemy idealne dywaniki."
        />

        <div className="relative">
          <div className="quick-search-glow pointer-events-none absolute" aria-hidden="true" />
          <div className="relative z-10 rounded-2xl border border-shop-line bg-shop-muted p-3 shadow-sm md:rounded-3xl md:p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-2">
            <label className="group flex-1">
              <FormOverlineLabel emphasis>Marka</FormOverlineLabel>
              <span className="relative block">
                <select
                  id="quick-search-brand"
                  value={selectedBrand}
                  onChange={(event) => setSelectedBrand(event.target.value)}
                  aria-label="Wybierz markę samochodu"
                  className="w-full appearance-none rounded-xl border border-shop-line bg-shop-surface py-3.5 pl-4 pr-10 text-sm font-medium text-neutral-950 transition-all duration-300 hover:border-neutral-400 hover:bg-shop-muted focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500/50 disabled:cursor-not-allowed disabled:opacity-60 md:py-4 md:text-base"
                  disabled={brandsLoading}
                >
                  <option value="" className="text-neutral-500">
                    Wybierz...
                  </option>
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.name}>
                      {formatBrandDisplayName(brand.name)}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center md:right-4">
                  {brandsLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin text-red-600 md:h-5 md:w-5" />
                  ) : (
                    <ChevronDown
                      className="h-4 w-4 text-neutral-600 transition-colors group-hover:text-neutral-900 md:h-5 md:w-5"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </span>
            </label>

            <label className="group flex-1">
              <FormOverlineLabel emphasis>Model</FormOverlineLabel>
              <span className="relative block">
                <select
                  id="quick-search-model"
                  value={selectedModelFamilyKey}
                  onChange={(event) => setSelectedModelFamilyKey(event.target.value)}
                  disabled={!selectedBrand || modelsLoading}
                  aria-label="Wybierz model samochodu"
                  className="w-full appearance-none rounded-xl border border-shop-line bg-shop-surface py-3.5 pl-4 pr-10 text-sm font-medium text-neutral-950 transition-all duration-300 hover:border-neutral-400 hover:bg-shop-muted focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500/50 disabled:cursor-not-allowed disabled:bg-shop-muted disabled:text-neutral-500 md:py-4 md:text-base"
                >
                  <option value="" className="text-neutral-500">
                    {!selectedBrand
                      ? "Wybierz markę..."
                      : modelsLoading
                        ? "Ładowanie..."
                        : "Wybierz model..."}
                  </option>
                  {models.map((model) => (
                    <option key={model.key} value={model.key}>
                      {model.displayName ?? model.name}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center md:right-4">
                  {modelsLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin text-red-600 md:h-5 md:w-5" />
                  ) : (
                    <ChevronDown
                      className="h-4 w-4 text-neutral-600 transition-colors group-hover:text-neutral-900 md:h-5 md:w-5"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </span>
            </label>

            <button
              type="button"
              onClick={handleSearch}
              disabled={!selectedBrand}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold uppercase tracking-wide px-6 md:px-8 py-3.5 md:py-4 rounded-full shadow-md shadow-red-950/40 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 text-sm md:text-base w-full md:w-auto md:min-w-[160px] min-h-[44px]"
              aria-label="Szukaj dywaników dla wybranego samochodu"
            >
              <Search className="w-4 h-4 md:w-5 md:h-5" />
              <span>Szukaj</span>
            </button>
          </div>
          </div>
        </div>

        {hasFilters && (
          <div className="mt-4 text-center animate-fade-in">
            <button
              type="button"
              onClick={handleClearFilters}
              className="mx-auto flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg py-3 px-4 text-sm font-semibold uppercase tracking-wide text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
              aria-label="Wyczyść wybrane filtry marki i modelu"
            >
              <X className="w-4 h-4" />
              Wyczyść filtry
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
