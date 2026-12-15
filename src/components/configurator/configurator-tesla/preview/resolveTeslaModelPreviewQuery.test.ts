import { describe, expect, it } from "vitest"
import { resolveTeslaModelPreviewQuery } from "./resolveTeslaModelPreviewQuery"

const lockedEntry = {
  isLocked: true,
  brandParam: "tesla",
  modelParam: "model-3",
  yearParam: null,
  bodyTypeParam: null,
  generationParam: null,
  previewImageParam: "/images/model-3.webp",
}

describe("resolveTeslaModelPreviewQuery", () => {
  it("starts the preview query from the URL before catalog keys hydrate", () => {
    expect(
      resolveTeslaModelPreviewQuery({
        productEntry: lockedEntry,
        config: {
          brandKey: "",
          modelKey: "",
          model: "Model 3",
          bodyTypeKey: "",
        },
        catalogBrands: [],
        previewModelKey: "",
      }),
    ).toEqual({
      brandKey: "tesla",
      modelKey: "model-3",
      bodyTypeKey: undefined,
      enabled: true,
      modelSelected: true,
      entryPreviewSrc: "/images/model-3.webp",
    })
  })

  it("prefers the resolved template model key when it is available", () => {
    expect(
      resolveTeslaModelPreviewQuery({
        productEntry: lockedEntry,
        config: {
          brandKey: "tesla",
          modelKey: "model3-highland",
          model: "Model 3",
          bodyTypeKey: "sedan",
        },
        catalogBrands: [{ key: "tesla", name: "Tesla" }],
        previewModelKey: "model3-highland",
      }).modelKey,
    ).toBe("model3-highland")
  })
})