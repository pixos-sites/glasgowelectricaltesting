import type { BusinessPreset } from "../template.types";
import { annieslandbuildersgroupPreset } from "./annieslandbuildersgroup";
import { sclbuildersltdPreset } from "./sclbuildersltd";
import { precisionheatplumbingPreset } from "./precisionheatplumbing";
import { glasgowelectricaltestingPreset } from "./glasgowelectricaltesting";

export const presets: Record<string, BusinessPreset> = {
  annieslandbuildersgroup: annieslandbuildersgroupPreset,
  sclbuildersltd: sclbuildersltdPreset,
  precisionheatplumbing: precisionheatplumbingPreset,
  glasgowelectricaltesting: glasgowelectricaltestingPreset,
};

export const defaultPreset = precisionheatplumbingPreset;
