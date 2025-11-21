import base_url from "./base_url";
import commonApi from "./commonApi";


// service
export const addServiceApi = async (data) => {
   return await commonApi(`${base_url}/addservice`,"POST",data)

}
export const getServiceApi = async () => {
   return await commonApi(`${base_url}/getservice`,"GET")

}
export const deleteServiceApi = async (id) => {
   return await commonApi(`${base_url}/deleteservice/${id}`,"DELETE")

}

// project

export const addprojectApi = async (data) => {
   return await commonApi(`${base_url}/addproject`,"POST",data)

}
export const getprojectApi = async () => {
   return await commonApi(`${base_url}/getproject`,"GET")

}
export const deleteprojectApi = async (id) => {
   return await commonApi(`${base_url}/deleteproject/${id}`,"DELETE")

}

// career

export const addCareerApi = async (data) => {
   return await commonApi(`${base_url}/addcareer`,"POST",data)

}
export const getCareerApi = async () => {
   return await commonApi(`${base_url}/getcareer`,"GET")

}
export const deleteCareerApi = async (id) => {
   return await commonApi(`${base_url}/deletecareer/${id}`,"DELETE")

}



// contact

export const addContactApi = async (data) => {
   return await commonApi(`${base_url}/addcontact`,"POST",data)

}
export const getContactApi = async () => {
   return await commonApi(`${base_url}/getcontact`,"GET")

}

// applying

export const addapplyApi = async (data) => {
   return await commonApi(`${base_url}/addapplicant`,"POST",data)

}
export const getapplyApi = async () => {
   return await commonApi(`${base_url}/getapplication`,"GET")

}




