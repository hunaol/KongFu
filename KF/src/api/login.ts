import request from '@/utils/request'
const loginApi = (data: { username: string, password: string }) => {
  return request.post('/login', data)
}
export default loginApi
