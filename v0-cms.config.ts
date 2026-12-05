import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({ collections: {
  services: defineCollection({ label: 'Services', body: false, schema: z.object({ title: z.string(), description: fields.textarea(), image: fields.image(), order: z.number() }) }),
  projects: defineCollection({ label: 'Project gallery', body: false, schema: z.object({ title: z.string(), category: z.string(), image: fields.image(), order: z.number() }) }),
} })
