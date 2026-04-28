import request from '@/utils/request'

const registerApi = (data: { username: string, password: string }) => {
  return request({
    url: '/register',
    method: 'POST',
    data
  })
}

export default registerApi
