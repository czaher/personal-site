'use client'

import dynamic from 'next/dynamic'
import type { ContentData } from '@/lib/defaultContent'

const MLPipelineCanvas = dynamic(
  () => import('@/components/MLPipelineCanvas'),
  { ssr: false }
)

// The pipeline comes from content/content.json at build time, passed in by
// the page, so the static site needs no API call.
export default function MLPipelineCanvasLoader({
  pipeline,
}: {
  pipeline?: ContentData['pipeline']
}) {
  return (
    <MLPipelineCanvas
      initialTrainingNodes={pipeline?.training.nodes}
      initialTrainingEdges={pipeline?.training.edges}
      initialRLNodes={pipeline?.reinforcement.nodes}
      initialRLEdges={pipeline?.reinforcement.edges}
    />
  )
}
