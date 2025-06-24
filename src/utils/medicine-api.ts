import { APIRequestContext } from 'playwright'
import { APiEndpoints } from '../constants/api-endpoints'
import { faker } from '@faker-js/faker'
import { purchaseMedicineRequestBody } from '../request-body/purchase-medicine'
import { salesDoctorRequestBody } from '../request-body/sales-doctor'
import { createStageOrder, doctorDetails, patientDetails, salesBillRequestBody } from './user-data'
import { addServiceRequestBody } from '../request-body/service-item'

export const headers = {
  terminal: `SERVER`, // it can be any string, but it should not be null or undefined
  Origin: process.env.PORTAL_URL!
}

export const getRandomAvailableMedicine = async (
  request: APIRequestContext,
  token: string,
  barcodeSearch?: boolean,
  medicineId?: string
) => {
  const getResponse = await request.get(
    `${APiEndpoints.BASE_URL}${APiEndpoints.MEDICINE_SEARCH}`,
    {
      params: {
        searchByGeneric: true,
        limit: 80,
      },
      headers: {
        ...headers,
        token: `${token}`
      }
    }
  )
  const responseJson = await getResponse.json()

  if (responseJson.status === 'success' && responseJson.result.length > 0) {
    const validMedicines = responseJson.result.filter(
      (medicine: any) =>
        medicine.medicineNameDetailed &&
        !medicine.medicineNameDetailed.includes('%')
    )
    const randomIndex = Math.floor(Math.random() * validMedicines.length)
    const randomMedicine = validMedicines[randomIndex]
    return randomMedicine
  }
}

export const getDistributorDetails = async (
  request: APIRequestContext,
  token: string,
  randomDistributor: boolean = false
) => {
  const getResponse = await request.get(
    `${APiEndpoints.BASE_URL}${APiEndpoints.GET_DISTRIBUTOR}`,
    {
      headers: {
        ...headers,
        token: `${token}`
      }
    }
  )
  const responseJson = await getResponse.json()

  if (
    responseJson.result.count === 0 ||
    responseJson.result.rows.length === 0
  ) {
    const getResponse = await request.post(
      `${APiEndpoints.BASE_URL}${APiEndpoints.ADD_DISTRIBUTOR}`,
      {
        data: { distributorName: faker.person.firstName() },
        headers: {
          ...headers,
          token: `${token}`
        }
      }
    )
    const responseJson = await getResponse.json()
    return responseJson.result
  } else {
    if (randomDistributor) {
      const totalRows = responseJson.result.rows.length;
      const randomIndex = Math.floor(Math.random() * totalRows);
      return responseJson.result.rows[randomIndex];
    } else {
      return responseJson.result.rows[0];
    }
  }
}

export const purchaseMedicine = async (
  request: APIRequestContext,
  token: string,
  medicineId: string,
  distributorId: string
) => {
  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.PURCHASE_MEDICINE}`,
    {
      data: purchaseMedicineRequestBody(medicineId, distributorId),
      headers: {
        ...headers,
        token: `${token}`
      }
    }
  )
  const purchaseMedicineResponse = await getResponse.json()
  return purchaseMedicineResponse.result
}

export const getBatchDetails = async (
  request: APIRequestContext,
  token: string,
  batchId: string
) => {
  const getResponse = await request.get(
    `${APiEndpoints.BASE_URL}${APiEndpoints.BATCH_SEARCH}?id=${batchId}`,
    {
      headers: {
        ...headers,
        token: `${token}`
      }
    }
  )
  const batchDetailsResponse = await getResponse.json()
  return batchDetailsResponse.result
}

export const saveDoctor = async (request: APIRequestContext, token: string) => {
  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.SAVE_DOCTOR}`,
    {
      data: doctorDetails,
      headers: {
        ...headers,
        token: `${token}`
      }
    }
  )
  const responseJson = await getResponse.json()
  return responseJson.result
}
export const getDoctorDetails = async (
  request: APIRequestContext,
  token: string
) => {
  const getResponse = await request.get(
    `${APiEndpoints.BASE_URL}${APiEndpoints.GET_DOCTOR}`,
    {
      headers: {
        ...headers,
        token: `${token}`
      }
    }
  )
  const responseJson = await getResponse.json()

  if (
    responseJson.result.count === 0 ||
    responseJson.result.rows.length === 0
  ) {
    const getResponse = await request.post(
      `${APiEndpoints.BASE_URL}${APiEndpoints.SAVE_DOCTOR}`,
      {
        data: salesDoctorRequestBody(),
        headers: {
          ...headers,
          token: `${token}`
        }
      }
    )
    const responseJson = await getResponse.json()
    return responseJson.result
  } else {
    return responseJson.result.rows[0]
  }
}

export const searchInvoice = async (
  request: APIRequestContext,
  token: string,
  invoiceNumber: string
) => {
  const getResponse = await request.get(
    `${APiEndpoints.BASE_URL}${APiEndpoints.SEARCH_INVOICE(invoiceNumber)}`,
    {
      headers: {
        ...headers,
        token: `${token}`,
      },
    }
  );
  const responseJson = await getResponse.json();
  return responseJson;
};
export const stageOrder = async (request: APIRequestContext, token: string, medicineResponse: any, patientId: string) => {
  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.STAGE_ORDER}`,
    {
      data: createStageOrder(medicineResponse, patientId),
      headers: {
        ...headers,
        token: `${token}`,
      },
    }
  );
  const responseJson = await getResponse.json();
  return responseJson.result;
};

export const saveSalesBill = async (request: APIRequestContext, token: string, stageOrderResponse: any, patientResponse: any, doctorResponse: any) => {
  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.SAVE_SALES_BILL}`,
    {
      data: salesBillRequestBody(stageOrderResponse, patientResponse, doctorResponse),
      headers: {
        ...headers,
        token: `${token}`,
      },
    }
  );
  const responseJson = await getResponse.json();

  if (
    responseJson.result.count === 0 ||
    responseJson.result.rows.length === 0
  ) {
    const getResponse = await request.post(
      `${APiEndpoints.BASE_URL}${APiEndpoints.SAVE_DOCTOR}`,
      {
        data: salesDoctorRequestBody(),
        headers: {
          ...headers,
          token: `${token}`,
        },
      }
    );
    const responseJson = await getResponse.json();
    return responseJson.result;
  } else {
    return responseJson.result.rows[0];
  }
};

export const addServiceitem = async (
  request: APIRequestContext,
  token: string,
) => {
  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.ADD_SERVICE_ITEM}`,
    {
      data: addServiceRequestBody,
      headers: {
        ...headers,
        token: `${token}`,
      },
    }
  );
  const addServiceItemResponse = await getResponse.json();
  return addServiceItemResponse.result;
};

export const savePatient = async (request: APIRequestContext, token: string) => {
  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.SAVE_PATIENT}`,
    {
      data: patientDetails,
      headers: {
        ...headers,
        token: `${token}`,
      },
    }
  );
  const addServiceItemResponse = await getResponse.json();
  return addServiceItemResponse.result;
};

export const getMedicineDetails = async (
  request: APIRequestContext,
  token: string,
  medicineId: string
) => {
  const getResponse = await request.get(
    `${APiEndpoints.BASE_URL}${APiEndpoints.MEDICINE_DETAILS}?id=${medicineId}`,
    {
      headers: {
        ...headers,
        token: `${token}`,
      },
    }
  );
  const medicineDetailsResponse = await getResponse.json();
  return medicineDetailsResponse.result;
};

export const getMedicineDetailsById = async (
  request: APIRequestContext,
  token: string,
  medicineId: string
) => {
  const getResponse = await request.get(
    `${APiEndpoints.BASE_URL}${APiEndpoints.MEDICINE_DETAILS_BY_ID}=${medicineId}`,
    {
      headers: {
        ...headers,
        token: `${token}`,
      },
    }
  );
  const medicineDetailsResponse = await getResponse.json();
  return medicineDetailsResponse.result;
};