// TabsBlock.tsx (Server Component)
import React from 'react'
import { TabsBlock as TabsBlockProps } from '@/payload-types'
import { RenderBlocks } from '../RenderBlocks'
import { TabSwitcher } from '@/components/TabSwitcher'

export const TabsBlock: React.FC<TabsBlockProps & { id?: string }> = (props) => {
  const { id, tabs } = props
  if (!tabs || tabs.length === 0) return null

  const tabLabels = tabs.map((tab) => tab.label)
  
  // Create an array of arrays for sub-nav labels: [[Tab1Sec1, Tab1Sec2], [Tab2Sec1]]
  const subNavLabels = tabs.map(tab => 
    tab.sections?.map(section => section.navLabel) || []
  )

  return (
    <section className="container my-16 px-4 md:px-10" id={`block-${id}`}>
      {/* Pass subNavLabels to the switcher */}
      <TabSwitcher labels={tabLabels} subNavLabels={subNavLabels}>
        {tabs.map((tab, tabIndex) => (
          <div key={tabIndex}>
            {tab.sections?.map((section, secIndex) => (
              <div key={secIndex} className="tab-section-wrapper">
                 <RenderBlocks blocks={section.blocks as any} />
              </div>
            ))}
          </div>
        ))}
      </TabSwitcher>
    </section>
  )
}