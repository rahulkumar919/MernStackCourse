import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useProgressStore = create(
  persist(
    (set) => ({
      completedTopics: [],
      bookmarks: [],
      notes: {},
      
      markComplete: (topicId) => set((state) => ({
        completedTopics: [...new Set([...state.completedTopics, topicId])]
      })),
      
      markIncomplete: (topicId) => set((state) => ({
        completedTopics: state.completedTopics.filter(id => id !== topicId)
      })),
      
      toggleBookmark: (topicId) => set((state) => ({
        bookmarks: state.bookmarks.includes(topicId)
          ? state.bookmarks.filter(id => id !== topicId)
          : [...state.bookmarks, topicId]
      })),
      
      saveNote: (topicId, note) => set((state) => ({
        notes: { ...state.notes, [topicId]: note }
      })),
      
      deleteNote: (topicId) => set((state) => {
        const { [topicId]: _, ...rest } = state.notes
        return { notes: rest }
      }),
      
      isComplete: (topicId) => (state) => state.completedTopics.includes(topicId),
      isBookmarked: (topicId) => (state) => state.bookmarks.includes(topicId),
      getNote: (topicId) => (state) => state.notes[topicId] || '',
    }),
    {
      name: 'progress-storage',
    }
  )
)
