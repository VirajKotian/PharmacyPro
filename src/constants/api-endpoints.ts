import dotenv from "dotenv";
dotenv.config();

export const APiEndpoints = {
  BASE_URL: process.env.BASE_URL,
  LOGIN:"/service/public/v0/login",
  MEDICINE_SEARCH: "/service/protected/v0/medicine/search/v1",
  GET_DISTRIBUTOR: "/service/protected/v0/distributor/search",
  ADD_DISTRIBUTOR: "/service/private/v0/distributor/save",
  PURCHASE_MEDICINE: "/service/private/v0/inventory/save",
  BATCH_SEARCH: "/service/protected/v0/batch/view/id",
};
