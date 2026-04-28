import request from '@/utils/request'
export const getQues = () => {
  return request.get('/ques')
}
