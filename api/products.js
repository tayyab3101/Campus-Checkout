import products from '../products.js'
export default function list(req, res) {
  res.json(products)
}
