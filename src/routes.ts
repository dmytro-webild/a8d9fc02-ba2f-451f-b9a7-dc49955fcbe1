export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/projects', label: 'Projects', pageFile: 'ProjectsPage' },
  { path: '/projects/:id', label: 'Project Detail', pageFile: 'ProjectDetailPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
];
