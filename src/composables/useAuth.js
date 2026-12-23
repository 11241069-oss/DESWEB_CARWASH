import { ref } from 'vue'

const currentUser = ref(JSON.parse(localStorage.getItem('aquaspark_user') || 'null'))

const defaultUsers = [
  {
    id: 1,
    name: 'Pelanggan AquaSpark',
    email: 'user@aquaspark.id',
    phone: '0812-3456-7890',
    password: 'user123',
    role: 'customer'
  },
  {
    id: 2,
    name: 'Admin Workshop',
    email: 'admin@aquaspark.id',
    phone: '0811-5555-8888',
    password: 'admin123',
    role: 'admin'
  }
]

export function useAuth() {
  const getUsers = () => {
    const stored = JSON.parse(localStorage.getItem('aquaspark_users') || '[]')
    return [...defaultUsers, ...stored]
  }

  const login = (email, password) => {
    const users = getUsers()
    const found = users.find((u) => u.email === email && u.password === password)
    if (found) {
      const userData = { id: found.id, name: found.name, email: found.email, phone: found.phone, role: found.role }
      currentUser.value = userData
      localStorage.setItem('aquaspark_user', JSON.stringify(userData))
      return { success: true }
    }
    return { success: false, message: 'Email atau kata sandi salah.' }
  }

  const register = ({ name, email, phone, password }) => {
    const users = getUsers()
    if (users.some((u) => u.email === email)) {
      return { success: false, message: 'Email sudah terdaftar.' }
    }
    const stored = JSON.parse(localStorage.getItem('aquaspark_users') || '[]')
    const newUser = {
      id: Date.now(),
      name,
      email,
      phone,
      password,
      role: 'customer'
    }
    stored.push(newUser)
    localStorage.setItem('aquaspark_users', JSON.stringify(stored))

    const userData = { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone, role: newUser.role }
    currentUser.value = userData
    localStorage.setItem('aquaspark_user', JSON.stringify(userData))
    return { success: true }
  }

  const logout = () => {
    currentUser.value = null
    localStorage.removeItem('aquaspark_user')
  }

  return {
    currentUser,
    login,
    register,
    logout
  }
}