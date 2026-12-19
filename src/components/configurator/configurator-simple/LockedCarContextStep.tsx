"use client"

import { useEffect, useMemo, useRef } from "react"
import { buildVehicleDisplayLabels, formatBrandDisplayName } from "@/shared/vehicle/displayLabels"
import { Button } from "@/components/ui/button"
import { DarkSelect } from "@/components/configurator/configurator-v2/ui/DarkSelect"
import type { ConfiguratorState } from "@/features/car-configurator/utils/configuratorState"
import type { ProductEntryLock } from "@/features/car-configurator/utils/productEntryContext"
import {
  bodyTypeMatchesParam,
  brandParamToCatalogKey,
  catalogQueryBrandKey,
  resolveModelFamiliesFromParam,
} from "@/features/vehicle-catalog/domain/catalogKeys"
import { useVehicleCatalog } from "@/features/vehicle-catalog/hooks/useVehicleCatalog"
import {
  computeLockedCarAvailableYears,
  isCatalogResolving,
  resolveLockedCarGeneration,
} from "@/features/car-configurator/utils/lockedCarContextLogic"
import { useConfiguratorV2InitialVehicleScroll } from "@/components/configurator/configurator-v2/hooks/useConfiguratorV2InitialVehicleScroll"
import { resolveConfiguratorV2VehicleScrollTarget } from "@/components/configurator/configurator-v2/utils/resolveConfiguratorV2VehicleScrollTarget"
import {
  GEARBOX_OPTIONS,
  isGearbox,
} from "@/features/car-configurator/domain/gearbox"

type LockedCarContextStepProps = {
  config: Pick<
    ConfiguratorState,
    | "brand"
    | "brandKey"
    | "model"
    | "modelFamilyKey"
    | "modelKey"
    | "generation"
    | "year"
    | "gearbox"
    | "bodyType"
    | "bodyTypeKey"
    | "recordKey"
    | "templateId"
    | "pricingCategoryKey"
  >
  productEntry: ProductEntryLock
  onUpdate: (updates: Partial<ConfiguratorState>) => void
  onNext: () => void
  hideNextButton?: boolean
  surface?: "dark" | "light"
}

const normalizeToken = (value: string): string =>
  value.toLowerCase().replace(/[\s_-]+/g, "")

export const LockedCarContextStep = ({
  config,
  productEntry,
  onUpdate,
  onNext,
  hideNextButton = false,
  surface = "dark",
}: LockedCarContextStepProps) => {
  const light = surface === "light"
  const brandDirectory = useVehicleCatalog("", "", "")
  const brandKey = useMemo(
    () =>
      catalogQueryBrandKey(
        brandDirectory.brands,
        productEntry.brandParam,
        config.brandKey,
      ),
    [brandDirectory.brands, config.brandKey, productEntry.brandParam],
  )
  const queryBrandKey =
    brandKey ||
    (brandDirectory.error
      ? config.brandKey || brandParamToCatalogKey(productEntry.brandParam ?? "")
      : "")
  const { models, isLoading: isModelsQueryLoading } = useVehicleCatalog(
    queryBrandKey,
    "",
    "",
    productEntry.modelParam ?? "",
  )
  const catalogBrands = brandDirectory.brands
  const brandsPending = catalogBrands.length === 0 && brandDirectory.isLoading

  const modelResolution = useMemo(() => {
    if (!productEntry.modelParam || models.length === 0) {
      return { mode: "none" as const }
    }
    return resolveModelFamiliesFromParam(productEntry.modelParam, models)
  }, [productEntry.modelParam, models])

  const templateModelFamilyKey =
    modelResolution.mode === "single" ? modelResolution.family.key : ""
  const templateModelFamilyPrefix =
    modelResolution.mode === "prefix" ? modelResolution.prefix : ""

  const { templates, isLoading: isTemplatesQueryLoading } = useVehicleCatalog(
    queryBrandKey,
    templateModelFamilyKey,
    templateModelFamilyPrefix,
  )
  const isLoading = isCatalogResolving({
    isModelsQueryLoading: brandsPending || isModelsQueryLoading,
    modelsCount: models.length,
    isTemplatesQueryLoading,
    templatesCount: templates.length,
    hasTemplateQuery: Boolean(templateModelFamilyKey || templateModelFamilyPrefix),
  })
  const isModelCatalogResolved = modelResolution.mode !== "none"

  const onUpdateRef = useRef(onUpdate)
  onUpdateRef.current = onUpdate

  useEffect(() => {
    if (!brandKey || config.brandKey === brandKey) return
    const brand = catalogBrands.find((item) => item.key === brandKey)
    onUpdateRef.current({
      brandKey,
      ...(brand ? { brand: brand.name } : {}),
    })
  }, [brandKey, catalogBrands, config.brandKey])

  useEffect(() => {
    if (modelResolution.mode === "single") {
      if (
        config.modelFamilyKey === modelResolution.family.key &&
        config.model === modelResolution.displayName
      ) {
        return
      }
      onUpdateRef.current({
        model: modelResolution.displayName,
        modelFamilyKey: modelResolution.family.key,
      })
      return
    }

    if (modelResolution.mode === "prefix" && config.model !== modelResolution.displayName) {
      onUpdateRef.current({ model: modelResolution.displayName })
    }
  }, [modelResolution, config.modelFamilyKey, config.model])

  const generations = useMemo(() => {
    const items = templates.map((template) => ({
      value: `${template.modelKey}|${template.generation}`,
      modelKey: template.modelKey,
      generation: template.generation,
      yearFrom: template.yearFrom,
      yearTo: template.yearTo,
    }))

    if (productEntry.generationParam) {
      const generationToken = normalizeToken(productEntry.generationParam)
      return items.filter(
        (item) =>
          normalizeToken(item.generation).includes(generationToken) ||
          generationToken.includes(normalizeToken(item.generation)),
      )
    }

    return [...new Map(items.map((item) => [item.value, item])).values()].sort(
      (left, right) => (right.yearFrom ?? 0) - (left.yearFrom ?? 0),
    )
  }, [templates, productEntry.generationParam])

  const selectedGeneration = generations.find(
    (item) =>
      item.modelKey === config.modelKey &&
      item.generation === config.generation,
  )

  const resolvedGeneration = useMemo(
    () =>
      resolveLockedCarGeneration({
        generations,
        selectedGeneration,
        modelResolution,
        modelParam: productEntry.modelParam,
        generationParam: productEntry.generationParam,
      }),
    [
      generations,
      selectedGeneration,
      modelResolution,
      productEntry.modelParam,
      productEntry.generationParam,
    ],
  )

  const availableYears = useMemo(
    () =>
      computeLockedCarAvailableYears({
        yearParam: productEntry.yearParam,
        generationParam: productEntry.generationParam,
        resolvedGeneration,
        templates,
      }),
    [
      resolvedGeneration,
      productEntry.yearParam,
      productEntry.generationParam,
      templates,
    ],
  )

  const matchingTemplates = templates.filter((template) => {
    if (!config.year) return false
    const year = Number(config.year)
    if (productEntry.generationParam && config.modelKey) {
      if (template.modelKey !== config.modelKey) return false
    }
    return (
      (template.yearFrom == null || year >= template.yearFrom) &&
      (template.yearTo == null || year <= template.yearTo)
    )
  })

  const bodyOptions = matchingTemplates.flatMap((template) =>
    template.bodyTypes.map((bodyType) => ({
      value: `${template.recordKey}::${bodyType.key}`,
      template,
      bodyType,
    })),
  )

  const activeTemplate = useMemo(
    () => templates.find((template) => template.recordKey === config.recordKey) ?? null,
    [templates, config.recordKey],
  )

  const vehicleDisplay = useMemo(() => {
    if (!activeTemplate) {
      return buildVehicleDisplayLabels({
        brandName: config.brand,
        modelFamilyName: config.model,
        modelFamilyKey: config.modelFamilyKey,
        modelKey: config.modelKey || config.model,
        generation: config.generation,
        yearFrom: resolvedGeneration?.yearFrom,
        yearTo: resolvedGeneration?.yearTo,
        bodyType: config.bodyType,
      })
    }

    return buildVehicleDisplayLabels({
      brandName: config.brand,
      modelFamilyName: config.model,
      modelFamilyKey: config.modelFamilyKey,
      modelKey: activeTemplate.modelKey,
      generation: activeTemplate.generation,
      yearFrom: activeTemplate.yearFrom,
      yearTo: activeTemplate.yearTo,
      isOpenEnded: activeTemplate.isOpenEnded,
      bodyType:
        activeTemplate.bodyTypes.find((item) => item.key === config.bodyTypeKey)?.label
        ?? config.bodyType,
    })
  }, [
    activeTemplate,
    config.brand,
    config.bodyType,
    config.bodyTypeKey,
    config.generation,
    config.model,
    config.modelFamilyKey,
    config.modelKey,
    resolvedGeneration?.yearFrom,
    resolvedGeneration?.yearTo,
  ])

  useEffect(() => {
    if (isLoading || !resolvedGeneration || config.modelKey) return
    onUpdateRef.current({
      modelKey: resolvedGeneration.modelKey,
      generation: resolvedGeneration.generation,
    })
  }, [isLoading, resolvedGeneration, config.modelKey])

  useEffect(() => {
    if (isLoading || generations.length !== 1 || config.modelKey) return
    const generation = generations[0]
    onUpdateRef.current({
      modelKey: generation.modelKey,
      generation: generation.generation,
    })
  }, [isLoading, generations, config.modelKey])

  useEffect(() => {
    if (config.year || isLoading || availableYears.length === 0) return
    if (!productEntry.yearParam) return

    const year = Number(productEntry.yearParam)
    if (!Number.isNaN(year) && availableYears.includes(year)) {
      onUpdateRef.current({ year: String(year) })
    }
  }, [productEntry.yearParam, config.year, availableYears, isLoading])

  useEffect(() => {
    if (!config.year || availableYears.length === 0) return
    const year = Number(config.year)
    if (availableYears.includes(year)) return

    onUpdateRef.current({
      year: "",
      bodyType: "",
      bodyTypeKey: "",
      recordKey: "",
      templateId: "",
      pricingCategoryKey: "",
    })
  }, [config.year, availableYears])

  useEffect(() => {
    if (!config.year || config.bodyTypeKey || bodyOptions.length === 0) return

    let resolved = bodyOptions.find(
      (option) =>
        productEntry.bodyTypeParam &&
        bodyTypeMatchesParam(option.bodyType, productEntry.bodyTypeParam),
    )

    if (!resolved && productEntry.bodyTypeParam) {
      resolved = bodyOptions.find(
        (option) =>
          option.bodyType.label.toLowerCase() ===
          productEntry.bodyTypeParam?.toLowerCase(),
      )
    }

    if (!resolved && bodyOptions.length === 1) {
      resolved = bodyOptions[0]
    }

    if (resolved) {
      onUpdateRef.current({
        bodyType: resolved.bodyType.displayLabel ?? resolved.bodyType.label,
        bodyTypeKey: resolved.bodyType.key,
        recordKey: resolved.template.recordKey,
        templateId: resolved.template.id,
        pricingCategoryKey: resolved.template.pricingCategoryKey,
      })
    }
  }, [
    bodyOptions,
    config.year,
    config.bodyTypeKey,
    productEntry.bodyTypeParam,
  ])

  const showYearSelect = !isLoading && availableYears.length > 0
  const needsManualBodyType =
    !isLoading && !!config.year && !config.bodyTypeKey && bodyOptions.length > 0

  const initialScrollTargetId = useMemo(
    () =>
      resolveConfiguratorV2VehicleScrollTarget({
        isLocked: true,
        brandSelected: Boolean(config.brand),
        modelSelected: Boolean(config.model),
        year: config.year,
        gearbox: config.gearbox,
        bodyTypeKey: config.bodyTypeKey,
        modelKey: config.modelKey,
        isLoading,
        bodyOptionsCount: config.year ? bodyOptions.length : 0,
        yearOptionsCount: availableYears.length,
      }),
    [
      availableYears.length,
      bodyOptions.length,
      config.brand,
      config.bodyTypeKey,
      config.model,
      config.modelKey,
      config.year,
      config.gearbox,
      isLoading,
    ],
  )

  useConfiguratorV2InitialVehicleScroll({
    scrollTargetId: initialScrollTargetId,
    isReady: !isLoading,
  })

  const isStepComplete = Boolean(
    config.brand &&
      config.model &&
      config.year &&
      config.gearbox &&
      config.bodyTypeKey &&
      config.recordKey,
  )

  const handleYearChange = (year: string) => {
    onUpdate({
      year,
      bodyType: "",
      bodyTypeKey: "",
      recordKey: "",
      templateId: "",
      pricingCategoryKey: "",
    })
  }

  const handleBodyTypeChange = (value: string) => {
    const option = bodyOptions.find((item) => item.value === value)
    if (!option) return
    onUpdate({
      bodyType: option.bodyType.displayLabel ?? option.bodyType.label,
      bodyTypeKey: option.bodyType.key,
      recordKey: option.template.recordKey,
      templateId: option.template.id,
      pricingCategoryKey: option.template.pricingCategoryKey,
    })
  }

  const bodyTypeParamMismatch =
    !!config.year &&
    !!productEntry.bodyTypeParam &&
    bodyOptions.length > 0 &&
    !bodyOptions.some((option) =>
      bodyTypeMatchesParam(option.bodyType, productEntry.bodyTypeParam!),
    )

  const hintMessage = (() => {
    if (isLoading) return null
    if (showYearSelect && !config.year) {
      return vehicleDisplay.yearRangeDisplay
        ? `Wybierz rok produkcji z zakresu ${vehicleDisplay.yearRangeDisplay}`
        : "Wybierz rok produkcji z listy dostępnych roczników"
    }
    if (config.year && !config.gearbox) {
      return "Wybierz skrzynię biegów"
    }
    if (bodyTypeParamMismatch) {
      return `Typ nadwozia „${productEntry.bodyTypeParam}” nie jest dostępny dla wybranego rocznika — wybierz z listy`
    }
    if (needsManualBodyType) return "Wybierz typ nadwozia, aby kontynuować"
    if (
      !isStepComplete &&
      !isModelCatalogResolved &&
      !isLoading &&
      models.length > 0
    ) {
      return "Nie znaleźliśmy tego modelu w katalogu — sprawdź parametry wejścia"
    }
    return null
  })()

  const fieldLabelClass = `mb-2 block text-[13px] font-medium ${
    light ? "text-neutral-700" : "text-white/55"
  }`
  const heroPanelClass = light
    ? "rounded-lg border border-neutral-200 bg-neutral-50 p-4"
    : "rounded-lg border border-white/10 bg-white/[0.04] p-4"
  const modelTitle = vehicleDisplay.modelDisplay || config.model
  const yearHighlight =
    config.year ||
    vehicleDisplay.yearRangeDisplay ||
    null

  return (
    <div className="space-y-5">
      <div className={heroPanelClass}>
        <div className="min-w-0">
          <p
            className={`text-[11px] font-medium uppercase tracking-wider ${
              light ? "text-neutral-500" : "text-white/40"
            }`}
          >
            {formatBrandDisplayName(config.brand)}
          </p>
          <p
            className={`mt-0.5 text-[17px] font-semibold leading-snug tracking-tight ${
              light ? "text-neutral-950" : "text-white"
            }`}
          >
            {modelTitle}
          </p>
          {vehicleDisplay.generationNumberDisplay &&
            !modelTitle
              .toLowerCase()
              .includes(vehicleDisplay.generationNumberDisplay.toLowerCase()) && (
              <p
                className={`mt-1 text-sm ${
                  light ? "text-neutral-600" : "text-white/55"
                }`}
              >
                {vehicleDisplay.generationNumberDisplay}
              </p>
            )}
          {yearHighlight ? (
            <div className="mt-3">
              <p
                className={`mb-1 text-[11px] font-medium uppercase tracking-wider ${
                  light ? "text-neutral-500" : "text-white/40"
                }`}
              >
                {config.year ? "Rok produkcji" : "Dostępne roczniki"}
              </p>
              <p
                className={`text-[15px] font-semibold tabular-nums leading-tight ${
                  light ? "text-neutral-950" : "text-white"
                }`}
                aria-live="polite"
              >
                {config.year ? config.year : vehicleDisplay.yearRangeDisplay}
              </p>
            </div>
          ) : null}
        </div>
        <p className={`mt-3 border-t pt-3 text-[13px] leading-snug ${
          light ? "border-neutral-200 text-neutral-600" : "border-white/10 text-gray-400"
        }`}>
          Uzupełnij rok produkcji i typ nadwozia, aby dopasować szablon dywaników.
        </p>
        {config.bodyTypeKey && !needsManualBodyType ? (
          <DetailRow
            label="Typ nadwozia"
            value={vehicleDisplay.bodyTypeDisplay || config.bodyType}
            light={light}
            className="mt-2 border-t pt-2"
          />
        ) : null}
      </div>

      {isLoading && (
        <p className={`text-center text-sm ${light ? "text-neutral-600" : "text-gray-400"}`}>
          Ładowanie katalogu pojazdów…
        </p>
      )}

      {showYearSelect && (
        <div id="locked-car-year" className="block scroll-mt-4">
          <label htmlFor="locked-car-year-select" className={fieldLabelClass}>
            Rok produkcji *
          </label>
          <DarkSelect
            id="locked-car-year-select"
            value={config.year}
            placeholder="Wybierz rok"
            ariaLabel="Rok produkcji"
            options={availableYears.map((year) => ({
              value: String(year),
              label: String(year),
            }))}
            onChange={handleYearChange}
            surface={surface}
          />
        </div>
      )}

      {config.year && (
        <div id="locked-car-gearbox" className="block scroll-mt-4">
          <label htmlFor="locked-car-gearbox-select" className={fieldLabelClass}>
            Skrzynia biegów *
          </label>
          <DarkSelect
            id="locked-car-gearbox-select"
            value={config.gearbox}
            placeholder="Wybierz skrzynię biegów"
            ariaLabel="Skrzynia biegów"
            options={GEARBOX_OPTIONS.map((option) => ({
              value: option.value,
              label: option.label,
            }))}
            onChange={(value) =>
              onUpdate({ gearbox: isGearbox(value) ? value : "" })
            }
            surface={surface}
          />
        </div>
      )}

      {needsManualBodyType && (
        <div id="locked-car-body-type" className="block scroll-mt-4">
          <label htmlFor="locked-car-body-type-select" className={fieldLabelClass}>
            Typ nadwozia *
          </label>
          <DarkSelect
            id="locked-car-body-type-select"
            value={
              config.recordKey && config.bodyTypeKey
                ? `${config.recordKey}::${config.bodyTypeKey}`
                : ""
            }
            placeholder="Wybierz typ nadwozia"
            ariaLabel="Typ nadwozia"
            options={bodyOptions.map((option) => ({
              value: option.value,
              label: option.bodyType.displayLabel ?? option.bodyType.label,
            }))}
            onChange={handleBodyTypeChange}
            surface={surface}
          />
        </div>
      )}

      {(hintMessage || !hideNextButton) && (
        <div className="flex flex-col items-stretch gap-2 sm:items-end">
          {hintMessage && (
            <p
              className={`text-[13px] sm:text-right ${
                light ? "text-neutral-600" : "text-gray-400"
              }`}
              role="status"
            >
              {hintMessage}
            </p>
          )}
          {!hideNextButton && (
            <Button
              type="button"
              onClick={onNext}
              disabled={!isStepComplete || isLoading}
              className="w-full bg-red-600 px-6 py-3 text-sm font-medium hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto min-h-[44px]"
            >
              Dalej
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

const DetailRow = ({
  label,
  value,
  light = false,
  className = "",
}: {
  label: string
  value: string
  light?: boolean
  className?: string
}) => (
  <div
    className={`flex items-center justify-between gap-3 border-t py-2 first:border-t-0 first:pt-0 ${
      light ? "border-neutral-200" : "border-white/10"
    } ${className}`}
  >
    <span className={light ? "text-xs text-neutral-500" : "text-xs text-white/45"}>{label}</span>
    <span className={light ? "text-right text-sm font-medium text-neutral-950" : "text-right text-sm font-medium text-white"}>
      {value}
    </span>
  </div>
)
