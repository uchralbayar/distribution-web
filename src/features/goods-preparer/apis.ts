import { IGoodsPreparer } from "./types/goods-preparer"
import api from "@/lib/api"

const URL = "/goods-preparers"

const getGoodsPreparersForSelector = async () => {
  const { data } = await api.get(URL + "/selector")
  return data as IGoodsPreparer[]
}

export { getGoodsPreparersForSelector }
