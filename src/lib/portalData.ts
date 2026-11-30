import resourcesData from "@data/resources.json";
import recipesData from "@data/recipes.json";
import learningPathsData from "@data/learning-paths.json";
import practiceFilesData from "@data/practice-files.json";
import { loadAllExamples } from "./examples";
import { loadAllSkills } from "./skills";
import type {
  LearningPath,
  PracticeFile,
  RecipeItem,
  ResourceItem,
  ResourceTrack,
  SkillAsset,
  WorkedExample,
} from "./types";

export interface PortalData {
  skills: SkillAsset[];
  paths: LearningPath[];
  tracks: ResourceTrack[];
  resources: ResourceItem[];
  recipes: RecipeItem[];
  practiceFiles: PracticeFile[];
  examples: WorkedExample[];
}

export function loadPortalData(): PortalData {
  return {
    skills: loadAllSkills(),
    paths: learningPathsData.paths as LearningPath[],
    tracks: resourcesData.tracks as ResourceTrack[],
    resources: resourcesData.resources as ResourceItem[],
    recipes: recipesData.recipes as RecipeItem[],
    practiceFiles: practiceFilesData.files as PracticeFile[],
    examples: loadAllExamples(),
  };
}
