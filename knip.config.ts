import type { KnipConfig } from 'knip'

const config: KnipConfig = {
  ignoreDependencies: ['@radix-ui/react-tabs'],
  ignore: [
    'src/components/ui/**',
    'src/components/layout/app-title.tsx',
    'src/tanstack-table.d.ts',
  ],
}

export default config