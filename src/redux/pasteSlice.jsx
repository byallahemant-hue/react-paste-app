
import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'

const initialState = {
  pastes: localStorage.getItem("pastes")
    ? JSON.parse(localStorage.getItem("pastes"))
    : []
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,

  reducers: {

    // Add Paste
    addToPastes: (state, action) => {
      const paste = action.payload

      state.pastes.push(paste)

      localStorage.setItem("pastes", JSON.stringify(state.pastes))

      toast.success("Paste Created Successfully")
    },

    // Update Paste
    updateToPastes: (state, action) => {
      const paste = action.payload

      const index = state.pastes.findIndex(
        (p) => p._id === paste._id
      )

      if (index !== -1) {
        state.pastes[index] = paste
      }

      localStorage.setItem("pastes", JSON.stringify(state.pastes))

      toast.success("Paste Updated Successfully")
    },

    // Reset All Pastes
    resetAllPastes: (state) => {
      state.pastes = []

      localStorage.removeItem("pastes")

      toast.success("All Pastes Deleted")
    },

    // Remove Paste
    removeFromPastes: (state, action) => {
      const id = action.payload

      state.pastes = state.pastes.filter(
        (paste) => paste._id !== id
      )

      localStorage.setItem("pastes", JSON.stringify(state.pastes))

      toast.success("Paste Deleted Successfully")
    },
  },
})

// Export Actions
export const {
  addToPastes,
  updateToPastes,
  resetAllPastes,
  removeFromPastes
} = pasteSlice.actions

// Export Reducer
export default pasteSlice.reducer
