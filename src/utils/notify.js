import { toast } from 'vue3-toastify'

const notifyError = (message) => {
  toast(message, {
    type: 'error',
    position: 'top-center',
    autoClose: 4000,
    dangerouslyHTMLString: true,
  })
}
const notifyInfo = (message) => {
  toast(message, {
    type: 'info',
    position: 'top-center',
    autoClose: 4000,
    dangerouslyHTMLString: true,
  })
}
export { notifyError, notifyInfo }
