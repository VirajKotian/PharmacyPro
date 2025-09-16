import { APIRequestContext } from 'playwright'
import { APiEndpoints } from '../constants/api-endpoints'
import { faker } from '@faker-js/faker'
import { purchaseMedicineRequestBody } from '../request-body/purchase-medicine'
import { purchaseReturnRequestBody } from '../request-body/purchase-return'
import { salesDoctorRequestBody } from '../request-body/sales-doctor'
import { createBankAccount } from './user-data'
import { salesReturnRequestBody } from '../request-body/sales-return'

import { createStageOrder, doctorDetails, gstSalesFilters, patientDetails, salesBillRequestBody } from './user-data'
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
  distributorId: string,
  isChallan?: boolean
) => {
  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.PURCHASE_MEDICINE}`,
    {
      data: purchaseMedicineRequestBody(medicineId, distributorId, isChallan),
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

export const getDistributorDetailsById = async (
  request: APIRequestContext,
  token: string,
  distributorId: string
) => {
  const getResponse = await request.get(
    `${APiEndpoints.BASE_URL}${APiEndpoints.SEARCH_DISTRIBUTOR_BY_ID}=${distributorId}`,
    {
      headers: {
        ...headers,
        token: `${token}`
      }
    }
  )
  const distributorDetailsResponse = await getResponse.json()
  return distributorDetailsResponse.result
}

export const getDistributorId = async (
  request: APIRequestContext,
  token: string,
  distributorName: string
) => {
  const getResponse = await request.get(
    `${APiEndpoints.BASE_URL}${APiEndpoints.GET_DISTRIBUTOR}?query=${distributorName}`,
    {
      headers: {
        ...headers,
        token: `${token}`
      }
    }
  )
  const searchDistributorResponse = await getResponse.json()
  return searchDistributorResponse.result
}

export const addBankAccount = async (
  request: APIRequestContext,
  token: string
) => {
  const response = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.ADD_BANK}`,
    {
      data: createBankAccount(),
      headers: {
        ...headers,
        token: token
      }
    }
  );
  if (!response.ok()) {
    throw new Error(`Failed to add bank account: ${response.status()} - ${response.statusText()}`);
  }
  const responseJson = await response.json();
  return responseJson.result;
};

export const getPurchaseReturnData = async (
  request: APIRequestContext,
  token: string,
) => {
  const getResponse = await request.get(
    `${APiEndpoints.BASE_URL}${APiEndpoints.PURCHASE_RETURN_SAVE}`,
    {
      headers: {
        ...headers,
        token: `${token}`
      }
    }
  )
  const purchaseReturnResponse = await getResponse.json()
  return purchaseReturnResponse.result
}

export const stageOrder = async (request: APIRequestContext, token: string, purchaseMedicineResponse: any, medicineResponse: any, patientId: string) => {
  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.STAGE_ORDER}`,
    {
      data: createStageOrder(purchaseMedicineResponse, medicineResponse, patientId),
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
  return responseJson.result;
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
export const getUsers = async (
  request: APIRequestContext,
  token: string,
) => {
  const getResponse = await request.get(
    `${APiEndpoints.BASE_URL}${APiEndpoints.GET_USERS}`,
    {
      headers: {
        ...headers,
        token: `${token}`,
      },
    }
  );
  const responseJson = await getResponse.json();
  return responseJson.result.rows;
}

export const salesReturnOrderList = async (
  request: APIRequestContext,
  token: string,
  limit?: number,
  filters?: {
    fieldName: string;
    fieldType: {
      type: string;
      operation: string;
    };
    fieldValue?: string;
  }[],
  startDate?: string,
  endDate?: string,
  orderBy: string = "desc"
) => {
  const payload = {
    identifier: "sales_return",
    orderBy: [
      {
        fieldName: "business_date",
        orderType: orderBy,
      },
    ],
    filters: [
      {
        fieldName: "business_date",
        fieldType: {
          type: "date",
          operation: "between",
        },
        start: startDate,
        end: endDate,
      },
      ...(filters || [])
    ],
    isFilterChanged: false,
    limit: limit,
  };

  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.SALES_RETURN_ORDER_LIST}`,
    {
      headers: {
        ...headers,
        token: `${token}`,
        'Content-Type': 'application/json',
      },
      data: JSON.stringify(payload),

    }
  );

  const responseJson = await getResponse.json();
  return responseJson;
};
export const salesReturnGstList = async (
  request: APIRequestContext,
  token: string,
  limit?: number,
  filters?: {
    fieldName: string;
    fieldType: {
      type: string;
      operation: string;
    };
    fieldValue?: string;
  }[],
  startDate?: string,
  endDate?: string,
) => {
  const payload = {
    identifier: "gst_sales_return",
    filters: [
      {
        fieldName: "business_date",
        fieldType: {
          type: "date",
          operation: "between",
        },
        start: startDate,
        end: endDate,
      },
      ...(filters || [])
    ],
    isFilterChanged: false,
    limit: limit,
  };

  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.SALES_RETURN_GST_LIST}`,
    {
      headers: {
        ...headers,
        token: `${token}`,
        'Content-Type': 'application/json',
      },
      data: JSON.stringify(payload),

    }
  );

  const responseJson = await getResponse.json();
  return responseJson;
};


export const saveSalesReturnBill = async (
  request: APIRequestContext,
  token: string,
  salesBillResponse: any,
) => {
  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.SAVE_SALES_RETURN}`,
    {
      data: salesReturnRequestBody(salesBillResponse),
      headers: {
        ...headers,
        token: `${token}`
      }
    }
  )
  const saveSalesReturnResponse = await getResponse.json()
  return saveSalesReturnResponse?.result
}



export const getReportList = async (request: APIRequestContext, token: string, startDate: string, endDate: string,orderStatus?: string,savedBy?: string,patientName?: string,paymentMedium?: string,terminal?: string,limit?: number) => {
  try {
    const getResponse = await request.post(
      `${APiEndpoints.BASE_URL}${APiEndpoints.REPORT_LIST_ENDPOINT}`,
      {
        data: gstSalesFilters({startDate, endDate,orderStatus,savedBy,patientName,paymentMedium,terminal,limit}),
        headers: {
          ...headers,
          token: `${token}`,
        },
      }
    );

    if (getResponse.status() !== 200) {
      console.error("API returned non-200 status:", getResponse.status());
      const responseText = await getResponse.text();
      console.error("Response text:", responseText);
      throw new Error(`API request failed with status ${getResponse.status()}`);
    }
    const reportListResponse = await getResponse.json();
    return reportListResponse.result;
  } catch (error) {
    console.error("Error in getReportList:", error);
    throw error;
  }
};

export const getDashboardSalesSummary = async (
  request: APIRequestContext,
  token: string,
  //users: string,
  startDate: string,
  endDate: string
) => {
  try {
    const getResponse = await request.get(
      `${APiEndpoints.BASE_URL}${APiEndpoints.DASHBOARD_SALES_SUMMARY}`,
      {
        params: {
          //users: users,
          start: startDate,
          end: endDate
        },
        headers: {
          ...headers,
          token: `${token}`,
        },
      }
    );

    if (getResponse.status() !== 200) {
      console.error("Dashboard sales summary API returned non-200 status:", getResponse.status());
      const responseText = await getResponse.text();
      console.error("Response text:", responseText);
      throw new Error(`Dashboard sales summary API request failed with status ${getResponse.status()}`);
    }
    const salesSummaryResponse = await getResponse.json();
    return salesSummaryResponse.result;
  } catch (error) {
    console.error("Error in getDashboardSalesSummary:", error);
    throw error;
  }
};

export const savePurchaseReturn = async (
  request: APIRequestContext,
  token: string,
  purchaseMedicineResponse: any,
  medicineResponse: any,
  distributorId: string
) => {
  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.PURCHASE_RETURN_SAVE}`,
    {
      data: purchaseReturnRequestBody(purchaseMedicineResponse, medicineResponse, distributorId),
      headers: {
        ...headers,
        token: `${token}`
      }
    }
  )
  const purchaseReturnResponse = await getResponse.json()
  return purchaseReturnResponse.result
}

export const challanOrdersList = async (
  request: APIRequestContext,
  token: string,
  limit?: number,
  filters?: {
    fieldName: string;
    fieldType: {
      type: string;
      operation: string;
    };
    fieldValue?: string;
  }[],
  startDate?: string,
  endDate?: string,
  orderBy?: {
    fieldName: string;
    orderType: string;
  }[]
) => {
  const payload = {
    identifier: "challan",
    filters: [
      {
        fieldName: "business_date",
        fieldType: {
          type: "date",
          operation: "between",
        },
        start: startDate,
        end: endDate,
      },
      ...(filters || [])
    ],
    isFilterChanged: true,
    limit: limit || 100,
    orderBy: orderBy || [
      {
        fieldName: "business_date",
        orderType: "desc"
      }
    ]
  };

  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.FILTER_LIST}`,
    {
      headers: {
        ...headers,
        token: `${token}`,
        'Content-Type': 'application/json', 
      },
      data: JSON.stringify(payload),
    }
  );

  const responseJson = await getResponse.json();
  return responseJson;
};

export const purchaseReturnGstList = async (
  request: APIRequestContext,
  token: string,
  limit?: number,
  filters?: {
    fieldName: string;
    fieldType: {
      type: string;
      operation: string;
    };
    fieldValue?: string;
  }[],
  startDate?: string,
  endDate?: string,
) => {
   const payload = {
    identifier: "gst_purchase_return",
    filters: [
      {
        fieldName: "business_date",
        fieldType: {
          type: "date",
          operation: "between",
        },
        start: startDate,
        end: endDate,
      },
      ...(filters || [])
    ],
    isFilterChanged: false,
    limit: limit,
  };

  const getResponse = await request.post(
    `${APiEndpoints.BASE_URL}${APiEndpoints.FILTER_LIST}`,
    {
      headers: {
        ...headers,
        token: `${token}`,
        'Content-Type': 'application/json', 
      },
      data: JSON.stringify(payload),

    }
  );

  const responseJson = await getResponse.json();
  return responseJson;  
}