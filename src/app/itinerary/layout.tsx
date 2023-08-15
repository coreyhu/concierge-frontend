'use client'

import {
  SetStateAction,
  Dispatch,
  createContext,
  useState,
  useContext,
} from 'react'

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
}

export type PlanContextType = {
  itineraryFields?: ItineraryFieldsType
  setItineraryFields?: Dispatch<SetStateAction<ItineraryFieldsType>>
  activities?: ActivityBlockType[]
  setActivities?: Dispatch<SetStateAction<ActivityBlockType[]>>
}
const PlannerContext = createContext<PlanContextType>({})

export default function PlanLayout(props: { children: React.ReactNode }) {
  const [activities, setActivities] = useState<ActivityBlockType[]>([])
  const [itineraryFields, setItineraryFields] = useState<ItineraryFieldsType>({
    query: '',
    location: '',
    startTime: new Date(),
    endTime: new Date(),
  })

  return (
    <PlannerContext.Provider
      value={{ activities, setActivities, itineraryFields, setItineraryFields }}
    >
      {props.children}
    </PlannerContext.Provider>
  )
}

export const usePlannerContext = () => useContext(PlannerContext)
