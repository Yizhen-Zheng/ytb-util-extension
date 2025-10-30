type RoadItem = {
  id: string;
  title: string;
  done: boolean;
  collapse: boolean;
  children: RoadItem[];
}; // the roadmap node to display on sidebar

export type { RoadItem };
