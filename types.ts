
export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  previewImage: string;
  projects: Project[];
}
