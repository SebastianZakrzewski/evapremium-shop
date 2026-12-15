import { describe, expect, it } from "vitest"
import {
  resolvePinnedPreviewImageClassName,
  resolvePinnedPreviewWellBackground,
} from "./resolvePinnedPreviewPresentation"

describe("resolvePinnedPreviewPresentation", () => {
  it("uses the configurator surface token for the preview well", () => {
    expect(resolvePinnedPreviewWellBackground()).toBe("var(--preview-well)")
  })

  it("keeps object-contain for every slide and theme", () => {
    expect(resolvePinnedPreviewImageClassName()).toBe(
      "pointer-events-none object-contain",
    )
  })
})