declare module '#auth-utils' {
  interface User {
    id: string
    name: string
    avatar?: string
    email: string
    createdAt: string
    updatedAt: string
    isProfileComplete: boolean
  }
}

export {}