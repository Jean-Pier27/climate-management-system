import type { ClimateRecord } from '../models/ClimateRecord'

const API_URL = 'http://localhost:3000/api/climate'

export async function getRecords(): Promise<ClimateRecord[]> {
  const response = await fetch(API_URL, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error('Error al obtener registros')
  }

  return response.json()
}

export async function createRecord(
  record: Omit<ClimateRecord, 'id'>
): Promise<ClimateRecord> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(record),
  })

  if (!response.ok) {
    throw new Error('Error al crear registro')
  }

  return response.json()
}

export async function updateRecord(
  id: number,
  record: Omit<ClimateRecord, 'id'>
): Promise<ClimateRecord> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(record),
  })

  if (!response.ok) {
    throw new Error('Error al actualizar registro')
  }

  return response.json()
}

export async function deleteRecord(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Error al eliminar registro')
  }
}