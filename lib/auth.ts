import { redirect } from 'next/navigation'
import { getSession } from './session'

export async function requireAdmin() {
  const session = await getSession()
  if (!session.isAdmin) {
    redirect('/')
  }
  return session
}

export async function isAdmin(): Promise<boolean> {
  const session = await getSession()
  return !!session.isAdmin
}
