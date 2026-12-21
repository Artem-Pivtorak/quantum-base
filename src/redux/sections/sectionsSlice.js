// src/redux/sections/sectionsSlice.js
import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  items: [{
    id: 'js-section',
    title: 'JS',
    image: '📁',
  }],
};

const sectionsSlice = createSlice({
  name: 'sections',
  initialState,
  reducers: {
    replaceSections(state, action) {
      const sections = action.payload.map(({ title, image }) => ({
        id: nanoid(),
        title,
        image: image || '📁',
      }));

      if (!sections.some(section => section.title === 'JS')) {
        sections.push({
          id: 'js-section',
          title: 'JS',
          image: '📁',
        });
      }

      state.items = sections;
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