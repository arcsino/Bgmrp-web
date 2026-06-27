import Dexie, { type Table } from "dexie";
import type { Project } from "@/types/project";
import { DEFAULT_VERSION, DEFAULT_VOLUME } from "@/lib/constants";

class BgmrpDatabase extends Dexie {
  projects!: Table<Project>;

  constructor() {
    super("bgmrp");
    this.version(1).stores({
      projects: "id, name, updatedAt",
    });
  }
}

export const db = new BgmrpDatabase();

export async function getAllProjects(): Promise<Project[]> {
  return db.projects.orderBy("updatedAt").reverse().toArray();
}

export async function getProject(id: string): Promise<Project | undefined> {
  return db.projects.get(id);
}

export async function saveProject(project: Project): Promise<void> {
  await db.projects.put(project);
}

export async function deleteProject(id: string): Promise<void> {
  await db.projects.delete(id);
}

export function createProject(name: string): Project {
  return {
    id: crypto.randomUUID(),
    name,
    description: "",
    iconData: null,
    iconFileName: "",
    sounds: [],
    volume: DEFAULT_VOLUME,
    version: DEFAULT_VERSION,
    updatedAt: new Date(),
  };
}
