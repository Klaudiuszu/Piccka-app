import emailjs from '@emailjs/browser';
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { ContactFormData, ContactStatus } from '../../types';

interface ContactState {
  fields: ContactFormData;
  status: ContactStatus;
  errorMessage: string | null;
}

const initialState: ContactState = {
  fields: {
    name: '',
    email: '',
    location: '',
    guestCount: '',
    eventType: '',
    message: '',
  },
  status: 'idle',
  errorMessage: null,
};

export const submitContact = createAsyncThunk(
  'contact/submit',
  async (data: ContactFormData) => {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name:   data.name.trim(),
        from_email:  data.email.trim(),
        location:    data.location.trim(),
        guest_count: data.guestCount,
        event_type:  data.eventType,
        message:     data.message.trim(),
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    );
    return true;
  },
  {
    // A second submit while the first is still in flight would send the email twice
    condition: (_, { getState }) =>
      (getState() as { contact: ContactState }).contact.status !== 'loading',
  },
);

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    updateField(
      state,
      action: PayloadAction<{ field: keyof ContactFormData; value: string }>
    ) {
      state.fields[action.payload.field] = action.payload.value;
    },
    resetForm(state) {
      state.fields = initialState.fields;
      state.status = 'idle';
      state.errorMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContact.pending, (state) => {
        state.status = 'loading';
        state.errorMessage = null;
      })
      .addCase(submitContact.fulfilled, (state) => {
        state.status = 'success';
        state.fields = initialState.fields;
      })
      .addCase(submitContact.rejected, (state) => {
        state.status = 'error';
        state.errorMessage = 'Coś poszło nie tak. Spróbuj ponownie.';
      });
  },
});

export const { updateField, resetForm } = contactSlice.actions;
export default contactSlice.reducer;