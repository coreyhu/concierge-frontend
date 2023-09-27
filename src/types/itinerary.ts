import { SetStateAction, Dispatch } from 'react'

export type ItineraryFieldsType = {
  query: string
  location: string
  startTime: Date
  endTime: Date
}

export type ActivityBlockType = {
  name: string
  startTime: Date
  endTime: Date
  reasoning: string
  searchQuery: string
}

export type PlanContextType = {
  itineraryFields?: ItineraryFieldsType
  setItineraryFields?: Dispatch<SetStateAction<ItineraryFieldsType>>
  activities?: ActivityBlockType[]
  setActivities?: Dispatch<SetStateAction<ActivityBlockType[]>>
}
