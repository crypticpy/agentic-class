import resourcesData from "@data/resources.json";
import recipesData from "@data/recipes.json";
import learningPathsData from "@data/learning-paths.json";
import practiceFilesData from "@data/practice-files.json";
import { loadAllExamples } from "@/lib/examples";
import { loadAllSkills } from "@/lib/skills";
import type {
  LearningPath,
  PracticeFile,
  RecipeItem,
  ResourceItem,
  ResourceTrack,
} from "@/lib/types";
import { PortalShell } from "@/components/PortalShell";

export default function HomePage() {
  const skills = loadAllSkills();
  const paths = learningPathsData.paths as LearningPath[];
  const tracks = resourcesData.tracks as ResourceTrack[];
  const resources = resourcesData.resources as ResourceItem[];
  const recipes = recipesData.recipes as RecipeItem[];
  const practiceFiles = practiceFilesData.files as PracticeFile[];
  const examples = loadAllExamples();

  return (
    <PortalShell
      skills={skills}
      paths={paths}
      tracks={tracks}
      resources={resources}
      recipes={recipes}
      practiceFiles={practiceFiles}
      examples={examples}
    />
  );
}
