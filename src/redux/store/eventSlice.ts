import { EventItem } from "@/src/utils/interfaces/event.interface";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";



const initialState : EventItem = {
    suggestions : []
}

const eventSlice = createSlice({
    name : 'event',
    initialState,
    reducers : {
        setSuggestions : (state, action : PayloadAction<Event[]>) => {
             state.suggestions = action.payload;
        }
    }
})

export const { setSuggestions } = eventSlice.actions;
export default eventSlice.reducer;

