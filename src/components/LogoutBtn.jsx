import { useDispatch } from 'react-redux'
import authService from '../appwrite/authService'
import { logout } from '../redux/slices/authSlice'
import { Link } from 'react-router-dom'

export default function LogoutBtn() {

  const dispatch = useDispatch()

  const logoutHandler = () => {
    authService.logout().then(() => {
      dispatch(logout())
    })
  }

  return (
    <Link
      className='inline-bock px-6 py-2 duration-200 hover:bg-blue-500 hover:text-white rounded-full'
      onClick={logoutHandler}
    >
      Logout
    </Link>
  )
}