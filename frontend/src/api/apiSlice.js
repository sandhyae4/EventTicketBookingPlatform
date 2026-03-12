import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    }
  }),
  tagTypes: ['Event', 'Booking', 'User'],
  endpoints: (builder) => ({
    getEvents: builder.query({
      query: (params) => ({
        url: '/events',
        params
      }),
      providesTags: ['Event']
    }),
    getEvent: builder.query({
      query: (id) => `/events/${id}`,
      providesTags: ['Event']
    }),
    createEvent: builder.mutation({
      query: (formData) => ({
        url: '/events',
        method: 'POST',
        body: formData
      }),
      invalidatesTags: ['Event']
    }),
    createBooking: builder.mutation({
      query: (data) => ({
        url: '/bookings',
        method: 'POST',
        body: data
      }),
      invalidatesTags: ['Booking', 'Event']
    }),
    getMyBookings: builder.query({
      query: () => '/bookings/my-bookings',
      providesTags: ['Booking']
    }),
    getMyEvents: builder.query({
      query: () => '/events/my-events',
      providesTags: ['Event']
    }),
    cancelBooking: builder.mutation({
      query: (id) => ({
        url: `/bookings/${id}/cancel`,
        method: 'POST'
      }),
      invalidatesTags: ['Booking', 'Event']
    }),
    deleteEvent: builder.mutation({
      query: (id) => ({
        url: `/events/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Event']
    })
  })
});

export const {
  useGetEventsQuery,
  useGetEventQuery,
  useCreateEventMutation,
  useCreateBookingMutation,
  useGetMyBookingsQuery,
  useGetMyEventsQuery,
  useCancelBookingMutation,
  useDeleteEventMutation
} = apiSlice;
