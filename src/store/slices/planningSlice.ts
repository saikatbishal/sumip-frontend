import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface Guest {
  id: string
  name: string
  email?: string
  addedAt: string
}

export interface ItineraryItem {
  id: string
  timeSlot: string
  activity: string
  icon?: string
}

interface PlanningState {
  // Party details
  partyTitle: string
  vibe: string
  dressCode: boolean
  decorations: boolean
  colorPalette: string[]

  // Guests
  guests: Guest[]

  // Music
  playlist: { id: string; name: string; likes: number }[]

  // Food & Drinks
  budgetMin: number
  budgetMax: number
  catering: boolean
  byob: boolean

  // Itinerary
  itinerary: ItineraryItem[]
  eventDate: string | null
  eventDateEnd: string | null
}

const initialState: PlanningState = {
  partyTitle: '',
  vibe: '',
  dressCode: true,
  decorations: false,
  colorPalette: ['cyan'],

  guests: [],

  playlist: [
    { id: '1', name: 'Summer Vibes Mix', likes: 24 },
    { id: '2', name: 'Pool Party Hits', likes: 18 },
  ],

  budgetMin: 500,
  budgetMax: 2500,
  catering: true,
  byob: false,

  itinerary: [],
  eventDate: null,
  eventDateEnd: null,
}

const planningSlice = createSlice({
  name: 'planning',
  initialState,
  reducers: {
    setPartyTitle: (state, action: PayloadAction<string>) => {
      state.partyTitle = action.payload
    },
    setVibe: (state, action: PayloadAction<string>) => {
      state.vibe = action.payload
    },
    setDressCode: (state, action: PayloadAction<boolean>) => {
      state.dressCode = action.payload
    },
    setDecorations: (state, action: PayloadAction<boolean>) => {
      state.decorations = action.payload
    },
    setColorPalette: (state, action: PayloadAction<string[]>) => {
      state.colorPalette = action.payload
    },

    // Guest management
    addGuest: (state, action: PayloadAction<{ name: string; email?: string }>) => {
      const newGuest: Guest = {
        id: crypto.randomUUID(),
        name: action.payload.name,
        email: action.payload.email,
        addedAt: new Date().toISOString(),
      }
      state.guests.push(newGuest)
    },
    removeGuest: (state, action: PayloadAction<string>) => {
      state.guests = state.guests.filter((guest) => guest.id !== action.payload)
    },
    clearGuests: (state) => {
      state.guests = []
    },

    // Budget
    setBudgetRange: (state, action: PayloadAction<{ min: number; max: number }>) => {
      state.budgetMin = action.payload.min
      state.budgetMax = action.payload.max
    },
    setCatering: (state, action: PayloadAction<boolean>) => {
      state.catering = action.payload
    },
    setByob: (state, action: PayloadAction<boolean>) => {
      state.byob = action.payload
    },

    // Itinerary
    addItineraryItem: (state, action: PayloadAction<{ timeSlot: string; activity: string; icon?: string }>) => {
      const newItem: ItineraryItem = {
        id: crypto.randomUUID(),
        timeSlot: action.payload.timeSlot,
        activity: action.payload.activity,
        icon: action.payload.icon,
      }
      state.itinerary.push(newItem)
    },
    removeItineraryItem: (state, action: PayloadAction<string>) => {
      state.itinerary = state.itinerary.filter((item) => item.id !== action.payload)
    },
    setEventDate: (state, action: PayloadAction<string | null>) => {
      state.eventDate = action.payload
    },
    setEventDateEnd: (state, action: PayloadAction<string | null>) => {
      state.eventDateEnd = action.payload
    },

    // Reset
    resetPlanning: () => initialState,
  },
})

export const {
  setPartyTitle,
  setVibe,
  setDressCode,
  setDecorations,
  setColorPalette,
  addGuest,
  removeGuest,
  clearGuests,
  setBudgetRange,
  setCatering,
  setByob,
  addItineraryItem,
  removeItineraryItem,
  setEventDate,
  setEventDateEnd,
  resetPlanning,
} = planningSlice.actions

export default planningSlice.reducer
