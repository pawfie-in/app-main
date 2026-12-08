// waitlistService.js — Supabase waitlist submission service for Pawfie.in.

import { supabase } from '../lib/supabase'

export const WAITLIST_ROLES = [
  { id: 'pet-parent', label: 'Pet Parent / Caregiver' },
  { id: 'veterinarian', label: 'Veterinarian / Vet Clinic' },
  { id: 'volunteer-ngo', label: 'Rescue Volunteer / NGO' },
  { id: 'supporter', label: 'Animal Welfare Supporter' },
]

export function isWaitlistBackendConfigured() {
  return Boolean(
    supabase &&
      import.meta.env.VITE_SUPABASE_URL &&
      (import.meta.env.VITE_SUPABASE_ANON_KEY ||
        import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY)
  )
}

export function validateWaitlistEntry(entry) {
  const errors = {}
  const name = (entry.name || '').trim()
  const email = (entry.email || '').trim()

  if (!name) {
    errors.name = 'Please enter your name.'
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!entry.role) {
    errors.role = 'Please select how you would like to be part of Pawfie.in.'
  }

  if (!entry.consent) {
    errors.consent = 'Please confirm you would like launch updates from Pawfie.in.'
  }

  return errors
}

export async function submitWaitlistEntry(entry) {
  if (!isWaitlistBackendConfigured()) {
    throw new Error('Waitlist service is currently unavailable. Please try again later.')
  }

  const row = {
    name: entry.name.trim(),
    email: entry.email.trim().toLowerCase(),
    city: entry.city ? entry.city.trim() || null : null,
    role: entry.role,
    consent: Boolean(entry.consent),
    source: 'pawfie.in',
  }

  const { error } = await supabase.from('waitlist').insert([row])

  if (error) {
    const msg = (error.message || '').toLowerCase()
    if (error.code === '23505' || msg.includes('duplicate key') || msg.includes('unique')) {
      throw new Error('This email address is already registered on the Pawfie.in waitlist.')
    }
    if (error.code === '42501') {
      throw new Error('Unable to save your signup right now due to database permissions. Please try again later.')
    }
    throw new Error(error.message || 'Unable to submit your waitlist entry. Please try again.')
  }

  return {
    mode: 'live',
    stored: true,
    payload: row,
    message: 'You are on the Pawfie.in waitlist. We will notify you as verified features launch.',
  }
}
