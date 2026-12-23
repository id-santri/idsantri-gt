import Api from './Api'

class List extends Api {
  #endPoint = 'list'

  async tatibGt() {
    return this._performFetch(`${this.#endPoint}/tatib-gt`, {
      method: 'GET',
    })
  }

  async tatibPjt() {
    return this._performFetch(`${this.#endPoint}/tatib-pjgt`, {
      method: 'GET',
    })
  }

  async bulanHijri() {
    return this._performFetch(`${this.#endPoint}/tatib-pjgt`, {
      method: 'GET',
    })
  }
}

export default new List()
