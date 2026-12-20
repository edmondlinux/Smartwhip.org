import { ElementType, ReactElement } from 'react'

declare global {
  interface IService {
    id: number
    title: string
    slug: string
    description: string
    icon?: ReactElement
    image?: string
    /** SVGR-imported icon component, rendered via MUI's `component` prop. */
    svgIcon?: ElementType
  }
}

export {}
