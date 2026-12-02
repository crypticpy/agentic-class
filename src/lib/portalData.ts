import resourcesData from "@data/resources.json";
import recipesData from "@data/recipes.json";
import learningPathsData from "@data/learning-paths.json";
import practiceFilesData from "@data/practice-files.json";
import { loadAllExamples } from "./examples";
import { loadAllSkills } from "./skills";
import { loadAllTemplates } from "./templates";
import type {
  LearningPath,
  PracticeFile,
  RecipeItem,
  ResourceItem,
  ResourceTrack,
  SkillAsset,
  WorkedExample,
  WorkshopCategory,
} from "./types";

export interface PortalData {
  skills: SkillAsset[];
  paths: LearningPath[];
  tracks: ResourceTrack[];
  resources: ResourceItem[];
  workshopCategories: WorkshopCategory[];
  recipes: RecipeItem[];
  practiceFiles: PracticeFile[];
  examples: WorkedExample[];
  templates: Record<string, string>;
}

export function loadPortalData(): PortalData {
  const categories = [...(recipesData.categories as WorkshopCategory[])].sort(
    (a, b) => a.order - b.order
  );
  return {
    skills: loadAllSkills(),
    paths: learningPathsData.paths as LearningPath[],
    tracks: resourcesData.tracks as ResourceTrack[],
    resources: resourcesData.resources as ResourceItem[],
    workshopCategories: categories,
    recipes: recipesData.recipes as RecipeItem[],
    practiceFiles: practiceFilesData.files as PracticeFile[],
    examples: loadAllExamples(),
    templates: loadAllTemplates(),
  };
}
