// src/redux/sections/sectionsSlice.js
import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  items: [], // порожньо, щоб завантажувати з JSON
};

const sectionsSlice = createSlice({
  name: 'sections',
  initialState,
  reducers: {
    replaceSections(state, action) {
      state.items = action.payload.map(({ title, image }) => ({
        id: nanoid(),
        title,
        image: image || '📁',
      }));
    },
    addSection: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare({ title, image }) {
        return {
          payload: {
            id: nanoid(),
            title,
            image: image || '📁',
          },
        };
      },
    },
  },
});

export const { addSection, replaceSections } = sectionsSlice.actions;
export const selectSections = (state) => state.sections.items;
export default sectionsSlice.reducer;