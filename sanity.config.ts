import { defineConfig, type Tool } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { DashboardIcon } from '@sanity/icons';
import { schemaTypes } from './sanity/schemas';
import { Overview } from './sanity/dashboard/Overview';
import { contentStructure } from './sanity/dashboard/structure';

const overviewTool: Tool = {
  name: 'overview',
  title: 'Ringkasan',
  icon: DashboardIcon,
  component: Overview,
};

export default defineConfig({
  name: 'default',
  title: 'Farhan Aqiqah Studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'nr91ekf5',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  basePath: '/studio',
  plugins: [
    structureTool({ title: 'Konten', structure: contentStructure }),
    visionTool(),
  ],
  tools: (previous) => [overviewTool, ...previous],
  schema: { types: schemaTypes },
});
